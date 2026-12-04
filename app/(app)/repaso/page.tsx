import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { getPendingMistakes, getProgress } from '@/lib/data';
import { exerciseById } from '@/content';
import { Argi } from '@/components/Argi';
import { Rich } from '@/components/Rich';

export default async function RepasoPage() {
  const s = await requireUser();
  const [ids, { completed }] = await Promise.all([getPendingMistakes(s.id, 30), getProgress(s.id)]);
  const items = ids.map((id) => exerciseById.get(id)).filter(Boolean);
  return (
    <div className="space-y-6">
      <div className="card flex items-center gap-4 p-5">
        <Argi size={72} mood={items.length ? 'wow' : 'feliz'} />
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold">Repaso de errores</h1>
          <p className="text-gris">
            {items.length
              ? `Tienes ${items.length} ${items.length === 1 ? 'ejercicio' : 'ejercicios'} cuya última respuesta fue incorrecta.`
              : completed.size
                ? 'No tienes errores pendientes. El repaso te dará ejercicios al azar de lo que ya viste.'
                : 'Completa al menos una lección para poder repasar.'}
          </p>
        </div>
      </div>
      {(items.length > 0 || completed.size > 0) && (
        <Link href="/practica" className="btn btn-verde w-full">
          Empezar repaso (+10 XP)
        </Link>
      )}
      {items.length > 0 && (
        <ul className="space-y-3">
          {items.map((it) => (
            <li key={it!.ex.id} className="card p-4">
              <p className="text-xs font-extrabold uppercase text-gris">{it!.lesson.title}</p>
              <Rich text={it!.ex.prompt.replace('___', '____')} className="font-semibold" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
