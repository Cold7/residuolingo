import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { q, q1, TZ, TODAY } from '@/lib/db';
import { exerciseById, isUnlocked, lessonById } from '@/content';
import { getProgress } from '@/lib/data';

type Result = { exerciseId: string; correct: boolean };

export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const mode: 'lesson' | 'review' = body.mode === 'review' ? 'review' : 'lesson';
  const results: Result[] = Array.isArray(body.results) ? body.results : [];
  if (results.length === 0 || results.length > 60) return NextResponse.json({ error: 'resultados inválidos' }, { status: 400 });

  // Validar ejercicios
  for (const r of results) {
    const hit = exerciseById.get(String(r.exerciseId));
    if (!hit) return NextResponse.json({ error: `ejercicio desconocido ${r.exerciseId}` }, { status: 400 });
    if (mode === 'lesson' && hit.lesson.id !== body.lessonId)
      return NextResponse.json({ error: 'el ejercicio no pertenece a la lección' }, { status: 400 });
  }

  const correct = results.filter((r) => r.correct === true).length;
  const total = results.length;
  const score = correct / total;
  const perfect = correct === total;

  let xp = 0;
  let firstTime = false;
  if (mode === 'lesson') {
    const lesson = lessonById.get(String(body.lessonId));
    if (!lesson) return NextResponse.json({ error: 'lección desconocida' }, { status: 400 });
    const sent = new Set(results.map((r) => String(r.exerciseId)));
    if (sent.size !== results.length || lesson.exercises.some((e) => !sent.has(e.id)))
      return NextResponse.json({ error: 'faltan ejercicios de la lección' }, { status: 400 });
    const { completed, map } = await getProgress(s.id);
    if (s.role !== 'admin' && !isUnlocked(lesson.id, completed))
      return NextResponse.json({ error: 'lección bloqueada' }, { status: 403 });
    firstTime = !map.get(lesson.id)?.first_completed_at;
    xp = firstTime ? 15 + (perfect ? 5 : 0) : 8 + (perfect ? 2 : 0);
    await q(
      `INSERT INTO lesson_progress (user_id, lesson_id, attempts, best_score, last_score, first_completed_at, last_completed_at)
       VALUES ($1, $2, 1, $3, $3, now(), now())
       ON CONFLICT (user_id, lesson_id) DO UPDATE SET
         attempts = lesson_progress.attempts + 1,
         best_score = GREATEST(lesson_progress.best_score, EXCLUDED.best_score),
         last_score = EXCLUDED.last_score,
         first_completed_at = COALESCE(lesson_progress.first_completed_at, now()),
         last_completed_at = now()`,
      [s.id, lesson.id, score],
    );
  } else {
    xp = 10 + (perfect ? 2 : 0);
  }

  // Respuestas (primer intento)
  const ids = results.map((r) => String(r.exerciseId));
  const oks = results.map((r) => r.correct === true);
  const lids = ids.map((id) => exerciseById.get(id)!.lesson.id);
  await q(
    `INSERT INTO answers (user_id, exercise_id, lesson_id, correct, mode)
     SELECT $1, e, l, c, $5 FROM unnest($2::text[], $3::text[], $4::bool[]) AS t(e, l, c)`,
    [s.id, ids, lids, oks, mode],
  );

  // XP y racha (una sola sentencia: atómica)
  const streakCase = `CASE WHEN last_streak_date = ${TODAY(3)} THEN streak_current
                           WHEN last_streak_date = ${TODAY(3)} - 1 THEN streak_current + 1
                           ELSE 1 END`;
  const u = await q1<{ xp: number; streak_current: number; streak_best: number; extended: boolean }>(
    `WITH prev AS (SELECT streak_current AS prev_streak, last_streak_date AS prev_date FROM users WHERE id = $1)
     UPDATE users SET
        xp = xp + $2,
        streak_current = ${streakCase},
        streak_best = GREATEST(streak_best, ${streakCase}),
        last_streak_date = ${TODAY(3)}
      FROM prev
      WHERE id = $1
      RETURNING xp, streak_current, streak_best, (prev.prev_date IS DISTINCT FROM ${TODAY(3)}) AS extended`,
    [s.id, xp, TZ],
  );
  const day = await q1<{ xp: number }>(
    `INSERT INTO daily_activity (user_id, day, xp, lessons) VALUES ($1, ${TODAY(3)}, $2, 1)
     ON CONFLICT (user_id, day) DO UPDATE SET xp = daily_activity.xp + EXCLUDED.xp, lessons = daily_activity.lessons + 1
     RETURNING xp`,
    [s.id, xp, TZ],
  );
  const goal = await q1<{ daily_goal: number }>('SELECT daily_goal FROM users WHERE id = $1', [s.id]);

  return NextResponse.json({
    ok: true,
    xp,
    correct,
    total,
    firstTime,
    totalXp: u!.xp,
    streak: u!.streak_current,
    streakBest: u!.streak_best,
    streakExtended: u!.extended,
    todayXp: day!.xp,
    dailyGoal: goal!.daily_goal,
  });
}
