'use client';
import { useEffect, useMemo, useState } from 'react';
import type { Exercise, Fill, Match, MC, Order, TF } from '@/content/types';
import { Rich } from './Rich';

export type Status = 'idle' | 'ok' | 'bad';
export type ExProps<T> = {
  ex: T;
  status: Status;
  onChange: (ready: boolean, evaluate: () => boolean) => void;
};

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Barajar asegurando que no quede en el orden original (si hay más de 1 elemento). */
function shuffleNotIdentity(n: number) {
  const idx = [...Array(n).keys()];
  if (n < 2) return idx;
  let s = shuffle(idx);
  for (let k = 0; k < 10 && s.every((v, i) => v === i); k++) s = shuffle(idx);
  return s;
}

function MCView({ ex, status, onChange }: ExProps<MC>) {
  const order = useMemo(() => shuffle([...ex.options.keys()]), [ex]);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => onChange(sel !== null, () => sel === ex.answer), [sel, ex, onChange]);
  return (
    <div className="grid gap-3">
      {order.map((i, k) => {
        let cls = 'opcion';
        if (status !== 'idle' && i === ex.answer) cls += ' opcion-ok';
        else if (status === 'bad' && i === sel) cls += ' opcion-mal';
        else if (sel === i) cls += ' opcion-sel';
        return (
          <button key={i} className={cls} disabled={status !== 'idle'} onClick={() => setSel(i)}>
            <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-borde text-xs text-gris">{k + 1}</span>
            {ex.options[i]}
          </button>
        );
      })}
    </div>
  );
}

function TFView({ ex, status, onChange }: ExProps<TF>) {
  const [sel, setSel] = useState<boolean | null>(null);
  useEffect(() => onChange(sel !== null, () => sel === ex.answer), [sel, ex, onChange]);
  return (
    <div className="grid grid-cols-2 gap-3">
      {[true, false].map((v) => {
        let cls = 'opcion text-center py-6 text-lg';
        if (status !== 'idle' && v === ex.answer) cls += ' opcion-ok';
        else if (status === 'bad' && v === sel) cls += ' opcion-mal';
        else if (sel === v) cls += ' opcion-sel';
        return (
          <button key={String(v)} className={cls} disabled={status !== 'idle'} onClick={() => setSel(v)}>
            {v ? '✅ Verdadero' : '❌ Falso'}
          </button>
        );
      })}
    </div>
  );
}

function FillView({ ex, status, onChange }: ExProps<Fill>) {
  const order = useMemo(() => shuffle([...ex.options.keys()]), [ex]);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => onChange(sel !== null, () => sel === ex.answer), [sel, ex, onChange]);
  const [before, after] = ex.prompt.split('___');
  const blankCls =
    status === 'ok' ? 'border-verde text-verde-osc' : status === 'bad' ? 'border-rojo text-rojo-osc' : sel !== null ? 'border-azul text-azul-osc' : 'border-gris text-gris';
  return (
    <div className="space-y-6">
      <p className="text-lg font-semibold leading-loose">
        {before}
        <span className={`mx-1 inline-block min-w-24 border-b-4 px-2 text-center font-extrabold ${blankCls}`}>
          {sel !== null ? ex.options[sel] : ' '}
        </span>
        {after}
      </p>
      <div className="flex flex-wrap gap-2">
        {order.map((i) => (
          <button
            key={i}
            className={`chip ${sel === i ? 'opacity-40' : ''}`}
            disabled={status !== 'idle'}
            onClick={() => setSel(sel === i ? null : i)}
          >
            {ex.options[i]}
          </button>
        ))}
      </div>
    </div>
  );
}

function OrderView({ ex, status, onChange }: ExProps<Order>) {
  const bank = useMemo(() => shuffleNotIdentity(ex.items.length), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(
    () => onChange(picked.length === ex.items.length, () => picked.every((v, i) => v === i)),
    [picked, ex, onChange],
  );
  const border = status === 'ok' ? 'border-verde' : status === 'bad' ? 'border-rojo' : 'border-borde';
  return (
    <div className="space-y-5">
      <ol className={`min-h-24 space-y-2 rounded-2xl border-2 border-dashed ${border} p-3`}>
        {picked.length === 0 && <li className="text-sm text-gris">Toca los elementos en el orden correcto…</li>}
        {picked.map((i, k) => (
          <li key={i}>
            <button className="chip w-full justify-start text-left" disabled={status !== 'idle'} onClick={() => setPicked(picked.filter((x) => x !== i))}>
              <span className="mr-2 text-azul">{k + 1}.</span> {ex.items[i]}
            </button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        {bank.map((i) =>
          picked.includes(i) ? (
            <span key={i} className="chip invisible">{ex.items[i]}</span>
          ) : (
            <button key={i} className="chip" disabled={status !== 'idle'} onClick={() => setPicked([...picked, i])}>
              {ex.items[i]}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

function MatchView({ ex, status, onChange }: ExProps<Match>) {
  const right = useMemo(() => shuffleNotIdentity(ex.pairs.length), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [doneL, setDoneL] = useState<Set<number>>(new Set());
  const [doneR, setDoneR] = useState<Set<number>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<[number, number] | null>(null);

  useEffect(() => onChange(doneL.size === ex.pairs.length, () => mistakes === 0), [doneL, mistakes, ex, onChange]);

  useEffect(() => {
    if (selL === null || selR === null) return;
    if (ex.pairs[selL][1] === ex.pairs[selR][1]) {
      setDoneL(new Set(doneL).add(selL));
      setDoneR(new Set(doneR).add(selR));
    } else {
      setMistakes((m) => m + 1);
      setFlash([selL, selR]);
      setTimeout(() => setFlash(null), 500);
    }
    setSelL(null);
    setSelR(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR]);

  const cls = (side: 'L' | 'R', i: number) => {
    const done = side === 'L' ? doneL.has(i) : doneR.has(i);
    const sel = side === 'L' ? selL === i : selR === i;
    const bad = flash && (side === 'L' ? flash[0] === i : flash[1] === i);
    if (done) return 'opcion opcion-ok opacity-60 text-sm';
    if (bad) return 'opcion opcion-mal sacudir text-sm';
    if (sel) return 'opcion opcion-sel text-sm';
    return 'opcion text-sm';
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {ex.pairs.map((p, i) => (
            <button key={i} className={cls('L', i)} disabled={doneL.has(i) || status !== 'idle'} onClick={() => setSelL(i)}>
              {p[0]}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((j) => (
            <button key={j} className={cls('R', j)} disabled={doneR.has(j) || status !== 'idle'} onClick={() => setSelR(j)}>
              {ex.pairs[j][1]}
            </button>
          ))}
        </div>
      </div>
      {mistakes > 0 && status === 'idle' && <p className="text-sm font-bold text-rojo">Errores: {mistakes} (para contarla como correcta hay que emparejar sin errores)</p>}
    </div>
  );
}

export function ExerciseView(props: ExProps<Exercise>) {
  const { ex } = props;
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold sm:text-2xl">
        {ex.type === 'fill' ? 'Completa la frase' : ex.type === 'tf' ? '¿Verdadero o falso?' : <Rich text={ex.prompt} />}
      </h2>
      {ex.type === 'tf' && <Rich text={ex.prompt} className="text-lg font-semibold" />}
      {ex.context && <pre className="codigo whitespace-pre-wrap">{ex.context}</pre>}
      {ex.type === 'mc' && <MCView {...(props as ExProps<MC>)} />}
      {ex.type === 'tf' && <TFView {...(props as ExProps<TF>)} />}
      {ex.type === 'fill' && <FillView {...(props as ExProps<Fill>)} />}
      {ex.type === 'order' && <OrderView {...(props as ExProps<Order>)} />}
      {ex.type === 'match' && <MatchView {...(props as ExProps<Match>)} />}
    </div>
  );
}
