'use client';
import { useState } from 'react';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export default function GlossaryList({ items }: { items: { term: string; def: string }[] }) {
  const [qq, setQ] = useState('');
  const f = items.filter((i) => norm(i.term + ' ' + i.def).includes(norm(qq)));
  return (
    <>
      <input
        className="w-full rounded-2xl border-2 border-borde bg-[#f7f7f7] px-4 py-3 font-semibold outline-none focus:border-azul"
        placeholder="Buscar (por ejemplo: puente, PBC, Leiden)…"
        value={qq}
        onChange={(e) => setQ(e.target.value)}
      />
      <dl className="space-y-3">
        {f.map((i) => (
          <div key={i.term} className="card p-4">
            <dt className="font-extrabold">{i.term}</dt>
            <dd className="text-tinta/80">{i.def}</dd>
          </div>
        ))}
        {f.length === 0 && <p className="text-gris">Nada por aquí.</p>}
      </dl>
    </>
  );
}
