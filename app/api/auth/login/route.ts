import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { q, q1 } from '@/lib/db';
import { isAdminUsername, setSession } from '@/lib/auth';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const username = String(body.username || '').trim().toLowerCase();
  const password = String(body.password || '');
  const u = await q1<{ id: number; password_hash: string; role: string }>(
    'SELECT id, password_hash, role FROM users WHERE username = $1',
    [username],
  );
  if (!u || !(await bcrypt.compare(password, u.password_hash)))
    return NextResponse.json({ error: 'Usuario o contraseña incorrectos.' }, { status: 401 });

  // El rol se sincroniza con ADMIN_USERS en cada inicio de sesión
  const role = isAdminUsername(username) ? 'admin' : 'student';
  if (role !== u.role) await q('UPDATE users SET role = $2 WHERE id = $1', [u.id, role]);
  await q("INSERT INTO events (user_id, kind, meta) VALUES ($1, 'login', $2)", [
    u.id,
    JSON.stringify({ ua: req.headers.get('user-agent')?.slice(0, 200) ?? null }),
  ]);
  await setSession({ id: u.id, username, role });
  return NextResponse.json({ ok: true });
}
