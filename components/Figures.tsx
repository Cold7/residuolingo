import type { FigureKey } from '@/content/types';

const T = { fontSize: 12, fontWeight: 700, fill: '#3c3c3c', fontFamily: 'inherit' } as const;
const S = { stroke: '#3c3c3c', strokeWidth: 2.5, strokeLinecap: 'round' } as const;

function Atom({ x, y, l, c = '#fff', r = 13 }: { x: number; y: number; l: string; c?: string; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} stroke="#3c3c3c" strokeWidth={2} />
      <text x={x} y={y + 4} textAnchor="middle" {...T}>{l}</text>
    </g>
  );
}

function Aminoacido() {
  return (
    <svg viewBox="0 0 340 190" className="w-full" role="img" aria-label="Esqueleto de un aminoácido con su cadena lateral">
      <line x1={40} y1={110} x2={110} y2={110} {...S} />
      <line x1={110} y1={110} x2={190} y2={110} {...S} />
      <line x1={190} y1={110} x2={260} y2={110} {...S} />
      <line x1={190} y1={110} x2={190} y2={150} {...S} />
      <line x1={196} y1={110} x2={196} y2={150} {...S} />
      <line x1={110} y1={110} x2={110} y2={55} {...S} />
      <line x1={40} y1={110} x2={40} y2={150} {...S} />
      <line x1={260} y1={110} x2={310} y2={110} {...S} strokeDasharray="5 6" />
      <rect x={70} y={18} width={80} height={36} rx={12} fill="#fff4d6" stroke="#ff9600" strokeWidth={2} />
      <text x={110} y={41} textAnchor="middle" {...T}>R (lateral)</text>
      <Atom x={40} y={110} l="N" c="#d7e8ff" />
      <Atom x={40} y={150} l="H" r={10} />
      <Atom x={110} y={110} l="Cα" c="#e8ffd6" />
      <Atom x={190} y={110} l="C" />
      <Atom x={193} y={150} l="O" c="#ffdfe0" />
      <Atom x={260} y={110} l="N" c="#d7e8ff" />
      <text x={285} y={95} {...T} fontSize={10}>siguiente</text>
      <text x={226} y={88} textAnchor="middle" {...T} fontSize={10}>enlace</text>
      <text x={226} y={100} textAnchor="middle" {...T} fontSize={10}>peptídico</text>
      <text x={110} y={182} textAnchor="middle" {...T} fontSize={10}>esqueleto: N – Cα – C(=O)</text>
    </svg>
  );
}

function Nucleotido() {
  return (
    <svg viewBox="0 0 340 170" className="w-full" role="img" aria-label="Nucleótido: fosfato, azúcar y base">
      <line x1={70} y1={85} x2={130} y2={85} {...S} />
      <line x1={185} y1={70} x2={230} y2={55} {...S} />
      <circle cx={55} cy={85} r={26} fill="#ffdfe0" stroke="#ff4b4b" strokeWidth={2.5} />
      <text x={55} y={82} textAnchor="middle" {...T}>P</text>
      <text x={55} y={97} textAnchor="middle" {...T} fontSize={11}>−1</text>
      <polygon points="130,85 150,60 180,65 185,95 152,108" fill="#fff4d6" stroke="#ff9600" strokeWidth={2.5} />
      <text x={157} y={89} textAnchor="middle" {...T} fontSize={11}>azúcar</text>
      <polygon points="230,55 255,40 282,55 282,85 255,100 230,85" fill="#f1e2ff" stroke="#ce82ff" strokeWidth={2.5} />
      <text x={256} y={74} textAnchor="middle" {...T}>base</text>
      <text x={55} y={135} textAnchor="middle" {...T} fontSize={11}>fosfato</text>
      <text x={55} y={150} textAnchor="middle" {...T} fontSize={10}>(OP1, OP2)</text>
      <text x={157} y={135} textAnchor="middle" {...T} fontSize={11}>desoxirribosa</text>
      <text x={256} y={135} textAnchor="middle" {...T} fontSize={11}>A · T · G · C</text>
      <text x={170} y={18} textAnchor="middle" {...T} fontSize={10}>esqueleto con carga ← · → letra de la secuencia</text>
    </svg>
  );
}

function PuenteH() {
  return (
    <svg viewBox="0 0 340 170" className="w-full" role="img" aria-label="Geometría de un puente de hidrógeno">
      <line x1={70} y1={95} x2={150} y2={95} {...S} />
      <line x1={150} y1={95} x2={250} y2={95} {...S} strokeDasharray="4 7" stroke="#1cb0f6" />
      <Atom x={70} y={95} l="D" c="#d7e8ff" r={18} />
      <Atom x={150} y={95} l="H" r={12} />
      <Atom x={260} y={95} l="A" c="#ffdfe0" r={18} />
      <path d="M 70 140 L 70 148 L 260 148 L 260 140" fill="none" stroke="#3c3c3c" strokeWidth={1.5} />
      <text x={165} y={165} textAnchor="middle" {...T} fontSize={11}>distancia D–A ≤ 3,0 Å</text>
      <path d="M 132 80 A 22 22 0 0 1 168 80" fill="none" stroke="#ff9600" strokeWidth={2} />
      <text x={150} y={58} textAnchor="middle" {...T} fontSize={11}>ángulo D–H···A ≥ 120°</text>
      <text x={70} y={130} textAnchor="middle" {...T} fontSize={10}>donor (N/O)</text>
      <text x={260} y={130} textAnchor="middle" {...T} fontSize={10}>aceptor (N/O)</text>
    </svg>
  );
}

function PBC() {
  const cells = [];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const center = i === 1 && j === 1;
      cells.push(
        <g key={`${i}${j}`}>
          <rect x={70 + i * 66} y={10 + j * 50} width={66} height={50} fill={center ? '#ddf4ff' : '#fafafa'} stroke={center ? '#1cb0f6' : '#d0d0d0'} strokeWidth={center ? 2.5 : 1.5} />
          <circle cx={70 + i * 66 + 58} cy={10 + j * 50 + 25} r={5} fill={center ? '#ff4b4b' : '#ffb3b3'} />
          <circle cx={70 + i * 66 + 8} cy={10 + j * 50 + 25} r={5} fill={center ? '#58cc02' : '#bfe8a0'} />
        </g>,
      );
    }
  return (
    <svg viewBox="0 0 340 170" className="w-full" role="img" aria-label="Condiciones periódicas de borde">
      {cells}
      <text x={170} y={168} textAnchor="middle" {...T} fontSize={10}>rojo y verde están lejos en la caja, pero cerca a través del borde</text>
    </svg>
  );
}

function LoopMD() {
  const box = (x: number, y: number, t: string) => (
    <g>
      <rect x={x - 62} y={y - 18} width={124} height={36} rx={12} fill="#fff" stroke="#3c3c3c" strokeWidth={2} />
      <text x={x} y={y + 4} textAnchor="middle" {...T} fontSize={11}>{t}</text>
    </g>
  );
  const arrow = (d: string) => <path d={d} fill="none" stroke="#ff4b4b" strokeWidth={2.5} markerEnd="url(#fl)" />;
  return (
    <svg viewBox="0 0 340 170" className="w-full" role="img" aria-label="Bucle de dinámica molecular">
      <defs>
        <marker id="fl" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#ff4b4b" />
        </marker>
      </defs>
      {box(90, 30, 'fuerzas F = −∇U')}
      {box(250, 30, 'velocidades')}
      {box(250, 120, 'posiciones')}
      {box(90, 120, 't ← t + Δt')}
      {arrow('M 153 30 L 185 30')}
      {arrow('M 250 49 L 250 100')}
      {arrow('M 187 120 L 155 120')}
      {arrow('M 90 101 L 90 50')}
      <text x={170} y={80} textAnchor="middle" {...T} fontSize={10}>cada N pasos:</text>
      <text x={170} y={93} textAnchor="middle" {...T} fontSize={10}>guardar cuadro</text>
    </svg>
  );
}

function Grafo() {
  const P = [[60, 50], [95, 100], [140, 45], [130, 130]];
  const D = [[230, 60], [270, 110], [215, 130], [290, 40]];
  const E: [number[], number[], boolean?][] = [
    [P[0], P[1]], [P[0], P[2]], [P[1], P[2]], [P[1], P[3]],
    [D[0], D[1]], [D[0], D[2]], [D[1], D[3]], [D[0], D[3]],
    [P[2], D[0], true], [P[3], D[2], true],
  ];
  return (
    <svg viewBox="0 0 340 170" className="w-full" role="img" aria-label="Red de residuos y nucleótidos con una comunidad mixta">
      <ellipse cx={175} cy={88} rx={62} ry={62} fill="#fff4d6" stroke="#ff9600" strokeWidth={2} strokeDasharray="6 5" />
      {E.map(([a, b, x], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={x ? '#ff9600' : '#9a9a9a'} strokeWidth={x ? 3 : 2} />
      ))}
      {P.map(([x, y], i) => <circle key={`p${i}`} cx={x} cy={y} r={11} fill="#1cb0f6" stroke="#1899d6" strokeWidth={2} />)}
      {D.map(([x, y], i) => <rect key={`d${i}`} x={x - 10} y={y - 10} width={20} height={20} rx={4} fill="#ce82ff" stroke="#a560e8" strokeWidth={2} />)}
      <text x={60} y={162} {...T} fontSize={10}>● residuos de proteína</text>
      <text x={200} y={162} {...T} fontSize={10}>■ nucleótidos de ADN</text>
      <text x={175} y={16} textAnchor="middle" {...T} fontSize={10}>comunidad mixta (interfaz)</text>
    </svg>
  );
}

export function Figure({ k }: { k: FigureKey }) {
  const F = { aminoacido: Aminoacido, nucleotido: Nucleotido, puenteH: PuenteH, pbc: PBC, loopMD: LoopMD, grafo: Grafo }[k];
  return (
    <div className="card my-2 bg-[#fcfcfc] p-3">
      <F />
    </div>
  );
}
