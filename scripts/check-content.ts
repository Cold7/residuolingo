// Valida el contenido: IDs únicos, respuestas dentro de rango, "___" en los ejercicios de completar, etc.
// Uso: npm run check:content
import { units, lessons } from '../content';

const errors: string[] = [];
const ids = new Set<string>();
let nEx = 0;
for (const l of lessons) {
  if (l.cards.length === 0) errors.push(`${l.id}: sin tarjetas`);
  if (l.exercises.length < 4) errors.push(`${l.id}: menos de 4 ejercicios`);
  for (const e of l.exercises) {
    nEx++;
    if (ids.has(e.id)) errors.push(`ID repetido ${e.id}`);
    ids.add(e.id);
    if (!e.explain?.trim()) errors.push(`${e.id}: falta explicación`);
    switch (e.type) {
      case 'mc':
      case 'fill':
        if (e.answer < 0 || e.answer >= e.options.length) errors.push(`${e.id}: answer fuera de rango`);
        if (new Set(e.options).size !== e.options.length) errors.push(`${e.id}: opciones repetidas`);
        if (e.type === 'fill' && (e.prompt.match(/___/g) || []).length !== 1) errors.push(`${e.id}: debe tener exactamente un "___"`);
        break;
      case 'match': {
        if (e.pairs.length < 2) errors.push(`${e.id}: match con menos de 2 pares`);
        const L = e.pairs.map((p) => p[0]);
        if (new Set(L).size !== L.length) errors.push(`${e.id}: lados izquierdos repetidos`);
        break;
      }
      case 'order':
        if (e.items.length < 2) errors.push(`${e.id}: order con menos de 2 ítems`);
        if (new Set(e.items).size !== e.items.length) errors.push(`${e.id}: ítems repetidos`);
        break;
    }
    const txt = JSON.stringify(e);
    if (/­/.test(txt)) errors.push(`${e.id}: contiene guion suave invisible`);
  }
}
console.log(`${units.length} unidades, ${lessons.length} lecciones, ${nEx} ejercicios, ${lessons.reduce((a, l) => a + l.cards.length, 0)} tarjetas`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Contenido OK');
