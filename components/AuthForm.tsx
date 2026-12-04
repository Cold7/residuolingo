'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AuthForm() {
  const router = useRouter();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [f, setF] = useState({ username: '', password: '', displayName: '', inviteCode: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    const res = await fetch(`/api/auth/${tab}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setErr(data.error || 'Algo falló.');
    router.push('/aprender');
    router.refresh();
  }

  const input = 'w-full rounded-2xl border-2 border-borde bg-[#f7f7f7] px-4 py-3 font-semibold outline-none focus:border-azul';
  return (
    <form onSubmit={submit} className="card w-full max-w-sm space-y-3 p-5">
      <div className="grid grid-cols-2 gap-2">
        {(['login', 'register'] as const).map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-xl py-2 text-sm font-extrabold uppercase ${tab === t ? 'bg-[#ddf4ff] text-azul-osc' : 'text-gris'}`}
          >
            {t === 'login' ? 'Entrar' : 'Crear cuenta'}
          </button>
        ))}
      </div>
      <input className={input} placeholder="Usuario" autoComplete="username" value={f.username} onChange={set('username')} required />
      {tab === 'register' && <input className={input} placeholder="Nombre para mostrar" value={f.displayName} onChange={set('displayName')} />}
      <input className={input} type="password" placeholder="Contraseña" autoComplete={tab === 'login' ? 'current-password' : 'new-password'} value={f.password} onChange={set('password')} required />
      {tab === 'register' && <input className={input} placeholder="Código de invitación" value={f.inviteCode} onChange={set('inviteCode')} required />}
      {err && <p className="text-sm font-bold text-rojo">{err}</p>}
      <button className="btn btn-verde w-full" disabled={busy}>
        {busy ? '…' : tab === 'login' ? 'Entrar' : 'Crear cuenta'}
      </button>
    </form>
  );
}
