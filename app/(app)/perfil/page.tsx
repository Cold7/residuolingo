import { requireUser } from '@/lib/auth';
import { q1 } from '@/lib/db';
import { getDaily, getProgress, getSummary, getWeeklyLeague, todayStr } from '@/lib/data';
import { lessons } from '@/content';
import { Heatmap } from '@/components/Heatmap';
import GoalPicker from '@/components/GoalPicker';
import LogoutButton from '@/components/LogoutButton';
import PushToggle from '@/components/PushToggle';

export default async function PerfilPage() {
  const s = await requireUser();
  const [u, { completed }, daily, today, league, acc] = await Promise.all([
    getSummary(s.id),
    getProgress(s.id),
    getDaily(s.id, 84),
    todayStr(),
    getWeeklyLeague(),
    q1<{ ok: number; n: number }>('SELECT COUNT(*) FILTER (WHERE correct)::int AS ok, COUNT(*)::int AS n FROM answers WHERE user_id = $1', [s.id]),
  ]);
  const minutes7 = daily.filter((d) => d.day > new Date(Date.parse(today) - 7 * 864e5).toISOString().slice(0, 10)).reduce((a, d) => a + d.minutes, 0);
  const stats = [
    { l: 'Racha actual', v: `🔥 ${u!.streak}` },
    { l: 'Mejor racha', v: `🏆 ${u!.streak_best}` },
    { l: 'XP total', v: `⚡ ${u!.xp}` },
    { l: 'Lecciones', v: `${completed.size}/${lessons.length}` },
    { l: 'Precisión', v: acc && acc.n ? `${Math.round((100 * acc.ok) / acc.n)}%` : '—' },
    { l: 'Minutos (7 días)', v: `⏱️ ${minutes7}` },
  ];
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold">{u!.display_name}</h1>
        <p className="text-gris">@{u!.username}{u!.role === 'admin' ? ' · profe' : ''}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((x) => (
          <div key={x.l} className="card p-4">
            <p className="text-xl font-extrabold">{x.v}</p>
            <p className="text-sm text-gris">{x.l}</p>
          </div>
        ))}
      </div>
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Recordatorios</h2>
        <PushToggle publicKey={process.env.VAPID_PUBLIC_KEY || null} />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Actividad (12 semanas)</h2>
        <Heatmap today={today} data={daily} />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Meta diaria</h2>
        <GoalPicker current={u!.daily_goal} />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Liga semanal (XP de los últimos 7 días)</h2>
        <ol className="card divide-y-2 divide-borde">
          {league.map((r, i) => (
            <li key={r.id} className={`flex items-center gap-3 px-4 py-3 ${r.id === s.id ? 'bg-[#ddf4ff]' : ''}`}>
              <span className="w-6 font-extrabold text-gris">{i + 1}</span>
              <span className="flex-1 font-bold">{r.display_name}</span>
              <span className="font-extrabold text-[#ffc800]">{r.xp7} XP</span>
            </li>
          ))}
        </ol>
      </section>
      <LogoutButton />
    </div>
  );
}
