/** Argi: una arginina siempre cargada (+1). Mascota original de Residuolingo. */
export function Argi({ mood = 'feliz', size = 96 }: { mood?: 'feliz' | 'triste' | 'wow'; size?: number }) {
  const mouth =
    mood === 'feliz' ? 'M 40 66 Q 50 76 60 66' : mood === 'triste' ? 'M 40 72 Q 50 63 60 72' : 'M 46 66 Q 50 74 54 66 Q 50 70 46 66';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Argi, la arginina mascota">
      {/* antena: cadena lateral con el guanidinio */}
      <path d="M 50 22 L 50 12" stroke="#1899d6" strokeWidth={4} strokeLinecap="round" />
      <circle cx={50} cy={9} r={8} fill="#ff9600" stroke="#e07f00" strokeWidth={2} />
      <text x={50} y={13} textAnchor="middle" fontSize={11} fontWeight={900} fill="#fff">+</text>
      {/* cuerpo */}
      <ellipse cx={50} cy={58} rx={34} ry={36} fill="#1cb0f6" />
      <ellipse cx={50} cy={64} rx={22} ry={22} fill="#7fd4fb" opacity={0.6} />
      {/* ojos */}
      <circle cx={38} cy={50} r={9} fill="#fff" />
      <circle cx={62} cy={50} r={9} fill="#fff" />
      <circle cx={mood === 'wow' ? 38 : 40} cy={51} r={4.5} fill="#1a1a1a" />
      <circle cx={mood === 'wow' ? 62 : 64} cy={51} r={4.5} fill="#1a1a1a" />
      <path d={mouth} stroke="#1a1a1a" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* patitas */}
      <ellipse cx={36} cy={93} rx={9} ry={4} fill="#1899d6" />
      <ellipse cx={64} cy={93} rx={9} ry={4} fill="#1899d6" />
    </svg>
  );
}

export const FRASES_OK = [
  '¡Correcto! Más estable que un puente salino enterrado.',
  '¡Bien! Eso tiene persistencia del 100 %.',
  '¡Exacto! Argi está más cargado que nunca (+1).',
  '¡Sí! Ese conocimiento ya está en el surco mayor.',
  '¡Perfecto! Ni con PBC se te escapa.',
];
export const FRASES_MAL = [
  'Casi. Hasta las mejores interacciones se rompen a veces.',
  'Ups. Esa no pasó el corte.',
  'No pasa nada: la volverás a ver al final.',
  'Error de imagen mínima. Respira y sigue.',
];
