import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { q } from '@/lib/db';
import { getDaily, getProgress, getSummary, todayStr } from '@/lib/data';
import { fechaHora, hace } from '@/lib/fmt';
import { exerciseById, lessons, units } from '@/content';
import { correctAnswerText } from '@/content/answer';
import { Heatmap } from '@/components/Heatmap';

export default async function ProfeAlumnoPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const u = await getSummary(id);
  if (!u) notFound();

  const [{ map }, daily, today, sessions, logins, failed, byLesson] = await Promise.all([
    getProgress(id),
    getDaily(id, 84),
    todayStr(),
    q<{ started_at: string; last_ping_at: string; minutes: number }>(
      'SELECT started_at, last_ping_at, minutes FROM study_sessions WHERE user_id = $1 ORDER BY started_at DESC LIMIT 25',
      [id],
    ),
    q<{ created_at: string; kind: string }>(
      "SELECT created_at, kind FROM events WHERE user_id = $1 AND kind IN ('login','register') ORDER BY created_at DESC LIMIT 10",
      [id],
    ),
    q<{ exercise_id: string; wrong: number; total: number; last_ok: boolean }>(
      `SELECT exercise_id,
              COUNT(*) FILTER (WHERE NOT correct)::int AS wrong,
              COUNT(*)::int AS total,
              (ARRAY_AGG(correct ORDER BY created_at DESC))[1] AS last_ok
         FROM answers WHERE user_id = $1
        GROUP BY exercise_id HAVING COUNT(*) FILTER (WHERE NOT correct) > 0
        ORDER BY wrong DESC, total DESC LIMIT 20`,
      [id],
    ),
    q<{ lesson_id: string; ok: number; n: number }>(
      'SELECT lesson_id, COUNT(*) FILTER (WHERE correct)::int AS ok, COUNT(*)::int AS n FROM answers WHERE user_id = $1 GROUP BY lesson_id',
      [id],
    ),
  ]);
  const accByUnit = units.map((un) => {
    const ids = new Set(un.lessons.map((l) => l.id));
    const rows = byLesson.filter((r) => ids.has(r.lesson_id));
    const ok = rows.reduce((a, r) => a + r.ok, 0);
    const n = rows.reduce((a, r) => a + r.n, 0);
    return { un, ok, n };
  });
  const online = u.last_seen_at && Date.now() - new Date(u.last_seen_at).getTime() < 120_000;

  return (
    <div className="space-y-8">
      <Link href="/profe" className="text-sm font-bold text-azul">← Volver</Link>
      <div>
        <h1 className="text-2xl font-extrabold">{u.display_name}</h1>
        <p className="text-gris">
          @{u.username} · {online ? <span className="text-verde">🟢 en línea ahora</span> : `última conexión ${hace(u.last_seen_at)} (${fechaHora(u.last_seen_at)})`}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Racha', `🔥 ${u.streak}`],
          ['Mejor racha', `🏆 ${u.streak_best}`],
          ['XP', `⚡ ${u.xp}`],
          ['Hoy', `${u.today_xp} XP · ${u.today_minutes} min`],
        ].map(([l, v]) => (
          <div key={l} className="card p-4">
            <p className="text-lg font-extrabold">{v}</p>
            <p className="text-sm text-gris">{l}</p>
          </div>
        ))}
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Actividad (minutos por día)</h2>
        <Heatmap today={today} data={daily} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Precisión por unidad (primer intento)</h2>
        <div className="space-y-2">
          {accByUnit.map(({ un, ok, n }) => (
            <div key={un.n} className="flex items-center gap-3 text-sm">
              <span className="w-48 shrink-0 truncate font-bold">{un.n}. {un.title}</span>
              <span className="h-3 flex-1 overflow-hidden rounded-full bg-borde">
                <span className="block h-full rounded-full" style={{ width: n ? `${(100 * ok) / n}%` : 0, background: un.color }} />
              </span>
              <span className="w-20 text-right text-gris">{n ? `${Math.round((100 * ok) / n)}% (${n})` : '—'}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Ejercicios que más falla</h2>
        {failed.length === 0 ? (
          <p className="text-gris">Sin errores registrados todavía.</p>
        ) : (
          <ul className="space-y-2">
            {failed.map((f) => {
              const hit = exerciseById.get(f.exercise_id);
              return (
                <li key={f.exercise_id} className="card p-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="font-bold">{hit ? hit.ex.prompt : f.exercise_id}</span>
                    <span className="shrink-0 font-extrabold text-rojo">{f.wrong}/{f.total} mal</span>
                  </div>
                  {hit && (
                    <p className="mt-1 text-gris">
                      {hit.lesson.title} · correcta: <span className="font-semibold text-tinta">{correctAnswerText(hit.ex)}</span>
                      {f.last_ok ? ' · ✅ ya la corrigió' : ' · ❌ pendiente'}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Lecciones</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs uppercase text-gris">
              <tr><th className="px-2 py-2">Lección</th><th className="px-2 py-2">Intentos</th><th className="px-2 py-2">Mejor</th><th className="px-2 py-2">Completada</th></tr>
            </thead>
            <tbody className="divide-y-2 divide-borde">
              {lessons.map((l) => {
                const p = map.get(l.id);
                return (
                  <tr key={l.id} className={p ? '' : 'text-gris'}>
                    <td className="px-2 py-2 font-semibold">{l.unit}.{l.index + 1} {l.title}</td>
                    <td className="px-2 py-2">{p?.attempts ?? 0}</td>
                    <td className="px-2 py-2">{p ? `${Math.round(p.best_score * 100)}%` : '—'}</td>
                    <td className="px-2 py-2">{fechaHora(p?.first_completed_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold">Sesiones de conexión</h2>
          <ul className="card divide-y-2 divide-borde text-sm">
            {sessions.length === 0 && <li className="p-3 text-gris">Sin sesiones.</li>}
            {sessions.map((x, i) => (
              <li key={i} className="flex justify-between gap-2 p-3">
                <span>{fechaHora(x.started_at)}</span>
                <span className="text-gris">{x.minutes} min</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold">Inicios de sesión</h2>
          <ul className="card divide-y-2 divide-borde text-sm">
            {logins.length === 0 && <li className="p-3 text-gris">Sin registros.</li>}
            {logins.map((x, i) => (
              <li key={i} className="flex justify-between gap-2 p-3">
                <span>{fechaHora(x.created_at)}</span>
                <span className="text-gris">{x.kind === 'register' ? 'registro' : 'login'}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
