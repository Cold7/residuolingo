'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLinks({ items, vertical = false }: { items: { href: string; icon: string; label: string }[]; vertical?: boolean }) {
  const path = usePathname();
  return (
    <div className={vertical ? 'flex flex-col gap-1' : 'flex justify-around py-2'}>
      {items.map((it) => {
        const active = path.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={
              vertical
                ? `flex items-center gap-3 rounded-xl border-2 px-3 py-2 font-extrabold uppercase tracking-wide text-sm ${active ? 'border-azul bg-[#ddf4ff] text-azul-osc' : 'border-transparent text-tinta hover:bg-[#f7f7f7]'}`
                : `flex flex-col items-center rounded-xl px-3 py-1 text-xs font-bold ${active ? 'text-azul-osc' : 'text-gris'}`
            }
          >
            <span className={vertical ? 'text-2xl' : 'text-2xl'}>{it.icon}</span>
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}
