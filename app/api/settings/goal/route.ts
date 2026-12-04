import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { q } from '@/lib/db';

export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });
  const { goal } = await req.json().catch(() => ({}));
  const g = Number(goal);
  if (![10, 20, 30, 50, 80].includes(g)) return NextResponse.json({ error: 'meta inválida' }, { status: 400 });
  await q('UPDATE users SET daily_goal = $2 WHERE id = $1', [s.id, g]);
  return NextResponse.json({ ok: true });
}
