import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { q, TZ, TODAY } from '@/lib/db';
import { hace } from '@/lib/fmt';
import { lessons } from '@/content';

type Row = {
  id: number; username: string; display_name: string; role: string; xp: number; streak: number; streak_best: number;
  last_seen_at: string | null; online: boolean; devices: number; lessons: number; ok: number; n: number; min7: number; xp7: number; min_today: number;
};

export default async function ProfePage() {
  await requireAdmin();
  const rows = await q<Row>(
    `SELECT u.id, u.username, u.display_name, u.role, u.xp, u.streak_best, u.last_seen_at,
            CASE WHEN u.last_streak_date >= ${TODAY(1)} - 1 THEN u.streak_current ELSE 0 END AS streak,
            COALESCE(u.last_seen_at > now() - interval '2 minutes', false) AS online,
            (SELECT COUNT(*)::int FROM push_subscriptions p WHERE p.user_id = u.id) AS devices,
            (SELECT COUNT(*)::int FROM lesson_progress lp WHERE lp.user_id = u.id AND lp.first_completed_at IS NOT NULL) AS lessons,
            (SELECT COUNT(*) FILTER (WHERE correct)::int FROM answers a WHERE a.user_id = u.id) AS ok,
            (SELECT COUNT(*)::int FROM answers a WHERE a.user_id = u.id) AS n,
            (SELECT COALESCE(SUM(minutes), 0)::int FROM daily_activity d WHERE d.user_id = u.id AND d.day > ${TODAY(1)} - 7) AS min7,
            (SELECT COALESCE(SUM(xp), 0)::int FROM daily_activity d WHERE d.user_id = u.id AND d.day > ${TODAY(1)} - 7) AS xp7,
            (SELECT COALESCE(SUM(minutes), 0)::int FROM daily_activity d WHERE d.user_id = u.id AND d.day = ${TODAY(1)}) AS min_today
       FROM users u
      ORDER BY (u.role = 'admin'), u.display_name`,
    [TZ],
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Panel del profe</h1>
        <p className="text-gris">Toca un nombre para ver sesiones, lecciones y los ejercicios que más falla.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs uppercase text-gris">
            <tr>
              {['Usuario', 'Estado', 'Racha', 'Mejor', 'XP', 'Lecciones', 'Precisión', 'Min hoy', 'Min 7 d', 'XP 7 d'].map((h) => (
                <th key={h} className="px-3 py-2 font-extrabold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-borde">
            {rows.map((r) => (
              <tr key={r.id} className="font-semibold">
                <td className="px-3 py-3">
                  <Link href={`/profe/${r.id}`} className="font-extrabold text-azul hover:underline">{r.display_name}</Link>
                  <div className="text-xs text-gris">@{r.username}{r.role === 'admin' ? ' · profe' : ''}{r.devices > 0 ? ' · 🔔 recordatorios' : ''}</div>
                </td>
                <td className="px-3 py-3">{r.online ? <span className="text-verde">🟢 en línea</span> : <span className="text-gris">{hace(r.last_seen_at)}</span>}</td>
                <td className="px-3 py-3">🔥 {r.streak}</td>
                <td className="px-3 py-3">{r.streak_best}</td>
                <td className="px-3 py-3">{r.xp}</td>
                <td className="px-3 py-3">{r.lessons}/{lessons.length}</td>
                <td className="px-3 py-3">{r.n ? `${Math.round((100 * r.ok) / r.n)}%` : '—'}</td>
                <td className="px-3 py-3">{r.min_today}</td>
                <td className="px-3 py-3">{r.min7}</td>
                <td className="px-3 py-3">{r.xp7}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
