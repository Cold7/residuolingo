'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Card, Exercise } from '@/content/types';
import { Argi, FRASES_MAL, FRASES_OK } from './Argi';
import { ExerciseView, type Status } from './Exercises';
import { correctAnswerText } from '@/content/answer';
import { Figure } from './Figures';
import { Rich } from './Rich';

type Props = {
  mode: 'lesson' | 'review';
  lessonId: string;
  title: string;
  color: string;
  cards: Card[];
  exercises: Exercise[];
};

type Outcome = {
  xp: number; correct: number; total: number; firstTime: boolean; totalXp: number;
  streak: number; streakBest: number; streakExtended: boolean; todayXp: number; dailyGoal: number;
};

const pick = (a: string[]) => a[Math.floor(Math.random() * a.length)];

export default function LessonPlayer({ mode, lessonId, title, color, cards, exercises }: Props) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<'cards' | 'quiz' | 'sending' | 'done' | 'error'>(cards.length ? 'cards' : 'quiz');
  const [cardIdx, setCardIdx] = useState(0);
  const [queue, setQueue] = useState<Exercise[]>(exercises);
  const [pos, setPos] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [ready, setReady] = useState(false);
  const [phrase, setPhrase] = useState('');
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const firstTry = useRef<Map<string, boolean>>(new Map());
  const evalRef = useRef<() => boolean>(() => false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => setMounted(true), []);

  const current = queue[pos];
  const progress = phase === 'cards' ? 0 : solved.size / exercises.length;

  const onChange = useCallback((r: boolean, evaluate: () => boolean) => {
    setReady(r);
    evalRef.current = evaluate;
  }, []);

  const submit = useCallback(async () => {
    setPhase('sending');
    const results = exercises.map((e) => ({ exerciseId: e.id, correct: firstTry.current.get(e.id) === true }));
    try {
      const res = await fetch('/api/lesson/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, lessonId, results }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al guardar');
      setOutcome(data);
      setPhase('done');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Error al guardar');
      setPhase('error');
    }
  }, [exercises, lessonId, mode]);

  const check = useCallback(() => {
    if (!ready || status !== 'idle' || !current) return;
    const ok = evalRef.current();
    if (!firstTry.current.has(current.id)) firstTry.current.set(current.id, ok);
    setStatus(ok ? 'ok' : 'bad');
    setPhrase(pick(ok ? FRASES_OK : FRASES_MAL));
    if (ok) setSolved((s) => new Set(s).add(current.id));
  }, [ready, status, current]);

  const next = useCallback(() => {
    if (status === 'bad') setQueue((q) => [...q, current]); // se repite al final
    const nextPos = pos + 1;
    const willHave = status === 'bad' ? queue.length + 1 : queue.length;
    setStatus('idle');
    setReady(false);
    setAttempt((a) => a + 1);
    if (nextPos >= willHave) submit();
    else setPos(nextPos);
  }, [status, current, pos, queue.length, submit]);

  // Atajo de teclado: Enter para comprobar / continuar
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || phase !== 'quiz') return;
      e.preventDefault();
      if (status === 'idle') check();
      else next();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [phase, status, check, next]);

  const confetti = useMemo(
    () =>
      mounted
        ? Array.from({ length: 50 }, (_, i) => ({
            left: Math.random() * 100,
            delay: Math.random() * 0.8,
            dur: 2 + Math.random() * 2,
            color: ['#58cc02', '#1cb0f6', '#ff9600', '#ce82ff', '#ff4b4b', '#ffc800'][i % 6],
          }))
        : [],
    [mounted],
  );

  if (!mounted) return <div className="p-10 text-center text-gris">Cargando…</div>;

  // --------------------------------------------------------------- pantalla final
  if (phase === 'done' && outcome) {
    const pct = Math.round((100 * outcome.correct) / outcome.total);
    const goalPct = Math.min(100, Math.round((100 * outcome.todayXp) / outcome.dailyGoal));
    return (
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center gap-6 p-6 text-center">
        {confetti.map((c, i) => (
          <span key={i} className="confeti" style={{ left: `${c.left}%`, background: c.color, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }} />
        ))}
        <Argi mood="wow" size={130} />
        <h1 className="text-3xl font-extrabold text-[#ffc800]">{pct === 100 ? '¡Lección perfecta!' : '¡Lección completada!'}</h1>
        <div className="grid w-full grid-cols-3 gap-3">
          <Stat label="XP" value={`+${outcome.xp}`} color="#ffc800" />
          <Stat label="Precisión" value={`${pct}%`} color="#58cc02" />
          <Stat label="Racha" value={`🔥 ${outcome.streak}`} color="#ff9600" />
        </div>
        {outcome.streakExtended && (
          <p className="font-bold text-[#ff9600]">
            {outcome.streak === 1 ? '¡Empezaste una racha nueva!' : `¡Racha extendida a ${outcome.streak} días!`}
          </p>
        )}
        <div className="w-full">
          <div className="mb-1 flex justify-between text-sm font-bold text-gris">
            <span>Meta diaria</span>
            <span>{outcome.todayXp} / {outcome.dailyGoal} XP</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-borde">
            <div className="h-full rounded-full bg-[#ffc800] transition-all" style={{ width: `${goalPct}%` }} />
          </div>
        </div>
        <button
          className="btn btn-verde w-full"
          onClick={() => {
            router.push(mode === 'review' ? '/repaso' : '/aprender');
            router.refresh();
          }}
        >
          Continuar
        </button>
      </div>
    );
  }

  if (phase === 'sending' || phase === 'error') {
    return (
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center gap-4 p-6 text-center">
        <Argi mood={phase === 'error' ? 'triste' : 'feliz'} />
        {phase === 'sending' ? (
          <p className="font-bold text-gris">Guardando tu progreso…</p>
        ) : (
          <>
            <p className="font-bold text-rojo">No se pudo guardar: {err}</p>
            <button className="btn btn-azul" onClick={submit}>Reintentar</button>
          </>
        )}
      </div>
    );
  }

  // --------------------------------------------------------------- lección
  const card = cards[cardIdx];
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5">
        <Link href={mode === 'review' ? '/repaso' : '/aprender'} className="text-2xl font-bold text-gris hover:text-tinta" aria-label="Salir">
          ✕
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-borde">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(progress * 100, 2)}%`, background: color }} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-6">
        {phase === 'cards' && card && (
          <div className="space-y-4">
            <p className="text-sm font-extrabold uppercase tracking-wide" style={{ color }}>
              {title} · lectura {cardIdx + 1}/{cards.length}
            </p>
            <h2 className="text-2xl font-extrabold">{card.title}</h2>
            <Rich text={card.body} className="text-[1.05rem]" />
            {card.figure && <Figure k={card.figure} />}
            {card.analogy && (
              <div className="card flex gap-3 border-azul bg-[#ddf4ff] p-4">
                <span className="text-2xl">💻</span>
                <div>
                  <p className="text-xs font-extrabold uppercase text-azul-osc">Para informáticos</p>
                  <Rich text={card.analogy} />
                </div>
              </div>
            )}
          </div>
        )}
        {phase === 'quiz' && current && (
          <ExerciseView key={`${current.id}-${attempt}`} ex={current} status={status} onChange={onChange} />
        )}
      </main>

      <footer
        className={`border-t-2 ${status === 'ok' ? 'border-transparent bg-[#d7ffb8]' : status === 'bad' ? 'border-transparent bg-[#ffdfe0]' : 'border-borde'}`}
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          {phase === 'cards' ? (
            <>
              <button className="btn btn-blanco" disabled={cardIdx === 0} onClick={() => setCardIdx(cardIdx - 1)}>
                Atrás
              </button>
              <button
                className="btn btn-verde sm:min-w-48"
                onClick={() => (cardIdx + 1 < cards.length ? setCardIdx(cardIdx + 1) : setPhase('quiz'))}
              >
                {cardIdx + 1 < cards.length ? 'Siguiente' : '¡A practicar!'}
              </button>
            </>
          ) : status === 'idle' ? (
            <>
              <span className="hidden text-sm text-gris sm:block">Enter para comprobar</span>
              <button className={`btn sm:min-w-48 ${ready ? 'btn-verde' : 'btn-gris'}`} disabled={!ready} onClick={check}>
                Comprobar
              </button>
            </>
          ) : (
            <>
              <div className={`flex-1 space-y-2 ${status === 'ok' ? 'text-verde-osc' : 'text-rojo-osc'}`}>
                <p className="text-xl font-extrabold">{phrase}</p>
                {status === 'bad' && current && (
                  <p className="text-sm font-bold">
                    Respuesta correcta: <span className="font-extrabold">{correctAnswerText(current)}</span>
                  </p>
                )}
                {current && <Rich text={current.explain} className="text-sm text-tinta" />}
              </div>
              <button className={`btn sm:min-w-48 ${status === 'ok' ? 'btn-verde' : 'btn-rojo'}`} onClick={next}>
                Continuar
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2" style={{ borderColor: color }}>
      <div className="py-1 text-xs font-extrabold uppercase text-white" style={{ background: color }}>{label}</div>
      <div className="py-3 text-xl font-extrabold" style={{ color }}>{value}</div>
    </div>
  );
}
