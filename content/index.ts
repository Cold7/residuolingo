import type { Exercise, Lesson, Unit, UnitDef } from './types';
import { u1 } from './u1';
import { u2 } from './u2';
import { u3 } from './u3';
import { u4 } from './u4';
import { u5 } from './u5';
import { u6 } from './u6';
import { u7 } from './u7';
import { u8 } from './u8';
import { u9 } from './u9';

const defs: UnitDef[] = [u1, u2, u3, u4, u5, u6, u7, u8, u9];

// IDs estables: lección = "u<n>-<slug>", ejercicio = "<lección>-<k>".
// Para no romper el historial, agrega ejercicios nuevos al FINAL de cada lista.
export const units: Unit[] = defs.map((u) => ({
  ...u,
  lessons: u.lessons.map((l, i) => {
    const id = `u${u.n}-${l.slug}`;
    return {
      ...l,
      id,
      unit: u.n,
      index: i,
      exercises: l.exercises.map((e, k) => ({ ...e, id: `${id}-${k + 1}` }) as Exercise),
    };
  }),
}));

export const lessons: Lesson[] = units.flatMap((u) => u.lessons);
export const lessonById = new Map(lessons.map((l) => [l.id, l]));
export const exerciseById = new Map(lessons.flatMap((l) => l.exercises.map((e) => [e.id, { ex: e, lesson: l }] as const)));

/** Una lección está desbloqueada si es la primera o si la anterior (en orden global) está completada. */
export function isUnlocked(lessonId: string, completed: Set<string>) {
  const i = lessons.findIndex((l) => l.id === lessonId);
  if (i <= 0) return i === 0;
  return completed.has(lessons[i - 1].id);
}

export function unitColor(n: number) {
  return units.find((u) => u.n === n)?.color ?? '#58cc02';
}
