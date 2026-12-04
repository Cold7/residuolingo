import { notFound, redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getProgress } from '@/lib/data';
import { isUnlocked, lessonById, unitColor } from '@/content';
import LessonPlayer from '@/components/LessonPlayer';

export default async function LeccionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await requireUser();
  const lesson = lessonById.get(id);
  if (!lesson) notFound();
  const { completed } = await getProgress(s.id);
  if (s.role !== 'admin' && !isUnlocked(lesson.id, completed)) redirect('/aprender');
  return (
    <LessonPlayer
      mode="lesson"
      lessonId={lesson.id}
      title={lesson.title}
      color={unitColor(lesson.unit)}
      cards={lesson.cards}
      exercises={lesson.exercises}
    />
  );
}
