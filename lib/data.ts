import 'server-only';
import { q, q1, TZ, TODAY } from './db';

export type UserSummary = {
  id: number;
  username: string;
  display_name: string;
  role: string;
  xp: number;
  streak: number; // racha efectiva (0 si se cortó)
  streak_best: number;
  done_today: boolean;
  daily_goal: number;
  today_xp: number;
  today_minutes: number;
  last_seen_at: string | null;
};

export async function getSummary(userId: number): Promise<UserSummary | null> {
  return q1<UserSummary>(
    `SELECT u.id, u.username, u.display_name, u.role, u.xp, u.streak_best, u.daily_goal, u.last_seen_at,
            CASE WHEN u.last_streak_date >= ${TODAY(2)} - 1 THEN u.streak_current ELSE 0 END AS streak,
            COALESCE(u.last_streak_date = ${TODAY(2)}, false) AS done_today,
            COALESCE(d.xp, 0) AS today_xp, COALESCE(d.minutes, 0) AS today_minutes
       FROM users u
       LEFT JOIN daily_activity d ON d.user_id = u.id AND d.day = ${TODAY(2)}
      WHERE u.id = $1`,
    [userId, TZ],
  );
}

export type Progress = { lesson_id: string; attempts: number; best_score: number; first_completed_at: string | null };

export async function getProgress(userId: number) {
  const rows = await q<Progress>(
    'SELECT lesson_id, attempts, best_score, first_completed_at FROM lesson_progress WHERE user_id = $1',
    [userId],
  );
  const map = new Map(rows.map((r) => [r.lesson_id, r]));
  const completed = new Set(rows.filter((r) => r.first_completed_at).map((r) => r.lesson_id));
  return { map, completed };
}

/** Ejercicios cuya ÚLTIMA respuesta fue incorrecta. */
export async function getPendingMistakes(userId: number, limit = 10) {
  const rows = await q<{ exercise_id: string }>(
    `SELECT exercise_id FROM (
        SELECT DISTINCT ON (exercise_id) exercise_id, correct, created_at
          FROM answers WHERE user_id = $1
         ORDER BY exercise_id, created_at DESC) t
      WHERE NOT correct ORDER BY created_at DESC LIMIT $2`,
    [userId, limit],
  );
  return rows.map((r) => r.exercise_id);
}

export async function getDaily(userId: number, days = 84) {
  return q<{ day: string; minutes: number; xp: number; lessons: number }>(
    `SELECT day, minutes, xp, lessons FROM daily_activity
      WHERE user_id = $1 AND day > ${TODAY(3)} - $2::int ORDER BY day`,
    [userId, days, TZ],
  );
}

export async function todayStr() {
  const r = await q1<{ d: string }>(`SELECT ${TODAY(1)}::text AS d`, [TZ]);
  return r!.d;
}

export async function getWeeklyLeague() {
  return q<{ id: number; display_name: string; xp7: number }>(
    `SELECT u.id, u.display_name, COALESCE(SUM(d.xp), 0)::int AS xp7
       FROM users u
       LEFT JOIN daily_activity d ON d.user_id = u.id AND d.day > ${TODAY(1)} - 7
      GROUP BY u.id ORDER BY xp7 DESC, u.display_name LIMIT 20`,
    [TZ],
  );
}
