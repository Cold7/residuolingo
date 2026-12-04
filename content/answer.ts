import type { Exercise } from './types';

export function correctAnswerText(ex: Exercise): string {
  switch (ex.type) {
    case 'mc':
    case 'fill':
      return ex.options[ex.answer];
    case 'tf':
      return ex.answer ? 'Verdadero' : 'Falso';
    case 'order':
      return ex.items.join(' → ');
    case 'match':
      return ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join(' · ');
  }
}
