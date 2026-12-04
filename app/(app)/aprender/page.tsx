import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { getProgress, getSummary } from '@/lib/data';
import { isUnlocked, lessons, units } from '@/content';
import { Argi } from '@/components/Argi';

const OFFSETS = [0, 44, 66, 44, 0, -44, -66, -44];

function stars(score: number) {
  return score >= 0.9 ? 3 : score >= 0.7 ? 2 : 1;
}

export default async function AprenderPage() {
  const s = await requireUser();
  const [{ map, completed }, u] = await Promise.all([getProgress(s.id), getSummary(s.id)]);
  const admin = s.role === 'admin';
  const current = lessons.find((l) => !completed.has(l.id) && isUnlocked(l.id, completed));
  const doneCount = completed.size;

  const saludo = !u?.done_today
    ? u && u.streak > 0
      ? `Tu racha de ${u.streak} ${u.streak === 1 ? 'día' : 'días'} está en riesgo. Una lección y la salvas.`
      : '¡Empecemos! Una lección al día y Argi se mantiene cargado.'
    : `¡Racha al día! Llevas ${u.today_xp} XP hoy.`;

  return (
    <div className="space-y-10">
      <div className="card flex items-center gap-4 p-4">
        <Argi size={70} mood={u?.done_today ? 'feliz' : 'wow'} />
        <div>
          <p className="font-extrabold">Hola, {u?.display_name}</p>
          <p className="text-sm text-gris">{saludo}</p>
          <p className="mt-1 text-xs font-bold text-gris">
            {doneCount}/{lessons.length} lecciones completadas{admin ? ' · modo profe: todo desbloqueado' : ''}
          </p>
        </div>
      </div>

      {units.map((unit) => (
        <section key={unit.n} className="space-y-8">
          <div className="rounded-2xl border-b-4 p-5 text-white" style={{ background: unit.color, borderColor: 'rgba(0,0,0,.2)' }}>
            <p className="text-sm font-extrabold uppercase opacity-90">Unidad {unit.n}</p>
            <h2 className="text-2xl font-extrabold">{unit.title}</h2>
            <p className="font-semibold opacity-95">{unit.subtitle}</p>
          </div>
          <div className="flex flex-col items-center gap-6">
            {unit.lessons.map((l, i) => {
              const p = map.get(l.id);
              const done = completed.has(l.id);
              const open = admin || isUnlocked(l.id, completed);
              const isCurrent = current?.id === l.id;
              const off = OFFSETS[(l.index + unit.n * 3) % OFFSETS.length];
              const node = (
                <div className="relative flex flex-col items-center" style={{ transform: `translateX(${off}px)` }}>
                  {isCurrent && (
                    <span className="pulso absolute -top-10 whitespace-nowrap rounded-xl border-2 border-borde bg-white px-3 py-1 text-sm font-extrabold" style={{ color: unit.color }}>
                      EMPEZAR
                    </span>
                  )}
                  <span
                    className={`flex h-[72px] w-[72px] items-center justify-center rounded-full border-b-[6px] text-3xl ${open ? '' : 'grayscale'}`}
                    style={{
                      background: open ? unit.color : '#e5e5e5',
                      borderColor: open ? 'rgba(0,0,0,.25)' : '#cecece',
                      boxShadow: isCurrent ? `0 0 0 6px #fff, 0 0 0 10px ${unit.color}55` : undefined,
                    }}
                  >
                    {open ? l.icon : '🔒'}
                  </span>
                  <span className="mt-2 max-w-44 text-center text-sm font-bold leading-tight">{l.title}</span>
                  {done && p && (
                    <span className="text-sm" title={`Mejor puntaje: ${Math.round(p.best_score * 100)}% · intentos: ${p.attempts}`}>
                      {'⭐'.repeat(stars(p.best_score))}
                      <span className="opacity-25">{'⭐'.repeat(3 - stars(p.best_score))}</span>
                    </span>
                  )}
                </div>
              );
              return open ? (
                <Link key={l.id} href={`/leccion/${l.id}`} className="transition-transform hover:scale-105" aria-label={`Lección ${i + 1}: ${l.title}`}>
                  {node}
                </Link>
              ) : (
                <div key={l.id} aria-label={`Lección bloqueada: ${l.title}`}>{node}</div>
              );
            })}
          </div>
        </section>
      ))}
      <p className="pb-6 text-center text-sm text-gris">Fin del camino… por ahora. Argi está orgulloso.</p>
    </div>
  );
}
