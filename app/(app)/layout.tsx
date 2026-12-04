import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getSummary } from '@/lib/data';
import Heartbeat from '@/components/Heartbeat';
import NavLinks from '@/components/NavLinks';

export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const s = await requireUser();
  const u = await getSummary(s.id);
  if (!u) redirect('/');
  const goalPct = Math.min(100, Math.round((100 * u.today_xp) / u.daily_goal));
  const items = [
    { href: '/aprender', icon: '🏠', label: 'Aprender' },
    { href: '/repaso', icon: '🔁', label: 'Repaso' },
    { href: '/glosario', icon: '📖', label: 'Glosario' },
    { href: '/perfil', icon: '👤', label: 'Perfil' },
    ...(u.role === 'admin' ? [{ href: '/profe', icon: '🎓', label: 'Profe' }] : []),
  ];
  return (
    <div className="min-h-dvh md:flex">
      <Heartbeat />
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-2 border-r-2 border-borde px-4 py-6 md:flex">
        <Link href="/aprender" className="mb-6 px-3 text-3xl font-extrabold tracking-tight text-verde">residuolingo</Link>
        <NavLinks items={items} vertical />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b-2 border-borde bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
            <span className="text-xl font-extrabold text-verde md:hidden">residuolingo</span>
            <div className="ml-auto flex items-center gap-3 whitespace-nowrap font-extrabold sm:gap-5">
              <span title={u.done_today ? 'Racha al día' : 'Completa una lección hoy para mantener la racha'} className={u.done_today ? 'text-[#ff9600]' : 'text-gris'}>
                🔥 {u.streak}
              </span>
              <span title="XP total" className="text-[#ffc800]">⚡ {u.xp}</span>
              <span title="Meta diaria" className="flex items-center gap-2 text-sm text-gris">
                <span className="hidden sm:inline">Meta</span>
                <span className="inline-block h-3 w-10 overflow-hidden rounded-full bg-borde sm:w-16">
                  <span className="block h-full rounded-full bg-[#ffc800]" style={{ width: `${goalPct}%` }} />
                </span>
                {u.today_xp}/{u.daily_goal}
              </span>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-6 md:pb-10">{children}</main>
        <nav className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-borde bg-white md:hidden">
          <NavLinks items={items} />
        </nav>
      </div>
    </div>
  );
}
