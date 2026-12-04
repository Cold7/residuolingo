'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const GOALS = [
  { v: 10, l: 'Relajada' },
  { v: 20, l: 'Normal' },
  { v: 30, l: 'Seria' },
  { v: 50, l: 'Intensa' },
  { v: 80, l: 'Modo tesis' },
];

export default function GoalPicker({ current }: { current: number }) {
  const router = useRouter();
  const [g, setG] = useState(current);
  return (
    <div className="flex flex-wrap gap-2">
      {GOALS.map((x) => (
        <button
          key={x.v}
          className={`chip ${g === x.v ? 'border-azul bg-[#ddf4ff] text-azul-osc' : ''}`}
          onClick={async () => {
            setG(x.v);
            await fetch('/api/settings/goal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ goal: x.v }) });
            router.refresh();
          }}
        >
          {x.l} · {x.v} XP
        </button>
      ))}
    </div>
  );
}
