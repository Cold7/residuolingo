import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { q } from '@/lib/db';

// POST: guarda la suscripción del dispositivo. DELETE: la elimina.
export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const sub = body.subscription;
  const endpoint = String(sub?.endpoint || '');
  const p256dh = String(sub?.keys?.p256dh || '');
  const auth = String(sub?.keys?.auth || '');
  if (!/^https:\/\//.test(endpoint) || !p256dh || !auth) return NextResponse.json({ error: 'suscripción inválida' }, { status: 400 });
  await q(
    `INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, user_agent) VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (endpoint) DO UPDATE SET user_id = EXCLUDED.user_id, p256dh = EXCLUDED.p256dh, auth = EXCLUDED.auth, user_agent = EXCLUDED.user_agent`,
    [s.id, endpoint, p256dh, auth, req.headers.get('user-agent')?.slice(0, 200) ?? null],
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });
  const { endpoint } = await req.json().catch(() => ({}));
  await q('DELETE FROM push_subscriptions WHERE user_id = $1 AND endpoint = $2', [s.id, String(endpoint || '')]);
  return NextResponse.json({ ok: true });
}
