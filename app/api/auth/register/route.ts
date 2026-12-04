import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { q, q1 } from '@/lib/db';
import { isAdminUsername, setSession } from '@/lib/auth';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const username = String(body.username || '').trim().toLowerCase();
  const displayName = String(body.displayName || '').trim() || username;
  const password = String(body.password || '');
  const invite = String(body.inviteCode || '').trim();

  if (!process.env.INVITE_CODE || invite !== process.env.INVITE_CODE)
    return NextResponse.json({ error: 'Código de invitación incorrecto.' }, { status: 403 });
  if (!/^[a-z0-9._-]{3,30}$/.test(username))
    return NextResponse.json({ error: 'Usuario: 3 a 30 caracteres (letras, números, punto, guion).' }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ error: 'La contraseña debe tener al menos 6 caracteres.' }, { status: 400 });

  const exists = await q1('SELECT 1 FROM users WHERE username = $1', [username]);
  if (exists) return NextResponse.json({ error: 'Ese usuario ya existe.' }, { status: 409 });

  const role = isAdminUsername(username) ? 'admin' : 'student';
  const hash = await bcrypt.hash(password, 10);
  const u = await q1<{ id: number }>(
    'INSERT INTO users (username, display_name, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id',
    [username, displayName.slice(0, 40), hash, role],
  );
  await q("INSERT INTO events (user_id, kind) VALUES ($1, 'register')", [u!.id]);
  await setSession({ id: u!.id, username, role });
  return NextResponse.json({ ok: true });
}
