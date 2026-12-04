import { requireUser } from '@/lib/auth';
import { getPendingMistakes, getProgress } from '@/lib/data';
import { exerciseById, lessons } from '@/content';
import type { Exercise } from '@/content/types';
import LessonPlayer from '@/components/LessonPlayer';
import { redirect } from 'next/navigation';

export default async function PracticaPage() {
  const s = await requireUser();
  const ids = await getPendingMistakes(s.id, 10);
  let exs: Exercise[] = ids.map((id) => exerciseById.get(id)?.ex).filter((e): e is Exercise => !!e);
  if (exs.length < 5) {
    // Completar con ejercicios al azar de lecciones ya completadas
    const { completed } = await getProgress(s.id);
    const pool = lessons.filter((l) => completed.has(l.id)).flatMap((l) => l.exercises).filter((e) => !exs.some((x) => x.id === e.id));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    exs = [...exs, ...pool.slice(0, 8 - exs.length)];
  }
  if (exs.length === 0) redirect('/repaso');
  return <LessonPlayer mode="review" lessonId="repaso" title="Repaso" color="#ce82ff" cards={[]} exercises={exs} />;
}
