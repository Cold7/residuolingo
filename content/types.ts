// Tipos del contenido. Los textos admiten **negrita**, `código` y líneas que empiezan con "- " (viñetas).

export type FigureKey = 'aminoacido' | 'nucleotido' | 'puenteH' | 'pbc' | 'loopMD' | 'grafo';

export type Card = {
  title: string;
  body: string;
  /** Analogía para alguien de informática (opcional) */
  analogy?: string;
  figure?: FigureKey;
};

type Base = { prompt: string; explain: string; context?: string };

export type MC = Base & { type: 'mc'; options: string[]; answer: number };
export type TF = Base & { type: 'tf'; answer: boolean };
export type Match = Base & { type: 'match'; pairs: [string, string][] };
export type Order = Base & { type: 'order'; items: string[] }; // en el orden correcto
export type Fill = Base & { type: 'fill'; options: string[]; answer: number }; // prompt con "___"

export type ExerciseDef = MC | TF | Match | Order | Fill;
export type Exercise = ExerciseDef & { id: string };

export type LessonDef = { slug: string; title: string; icon: string; cards: Card[]; exercises: ExerciseDef[] };
export type UnitDef = { n: number; title: string; subtitle: string; color: string; lessons: LessonDef[] };

export type Lesson = Omit<LessonDef, 'exercises'> & { id: string; unit: number; index: number; exercises: Exercise[] };
export type Unit = Omit<UnitDef, 'lessons'> & { lessons: Lesson[] };
