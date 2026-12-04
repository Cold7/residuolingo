import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { q, q1, TZ, TODAY } from '@/lib/db';

// Llamado cada ~60 s por el navegador mientras la pestaña está visible.
// - Cuenta 1 minuto si el latido anterior fue hace ≥ 45 s (evita contar doble con dos pestañas).
// - Abre una sesión nueva si pasaron más de 5 minutos sin latidos.
export async function POST() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });

  const last = await q1<{ id: number; secs: number }>(
    `SELECT id, EXTRACT(EPOCH FROM (now() - last_ping_at))::float AS secs
       FROM study_sessions WHERE user_id = $1 ORDER BY last_ping_at DESC LIMIT 1`,
    [s.id],
  );
  let counted = false;
  if (!last || last.secs > 300) {
    await q('INSERT INTO study_sessions (user_id) VALUES ($1)', [s.id]);
  } else if (last.secs >= 45) {
    await q('UPDATE study_sessions SET last_ping_at = now(), minutes = minutes + 1 WHERE id = $1', [last.id]);
    counted = true;
  }
  if (counted) {
    await q(
      `INSERT INTO daily_activity (user_id, day, minutes) VALUES ($1, ${TODAY(2)}, 1)
       ON CONFLICT (user_id, day) DO UPDATE SET minutes = daily_activity.minutes + 1`,
      [s.id, TZ],
    );
  }
  await q('UPDATE users SET last_seen_at = now() WHERE id = $1', [s.id]);
  return NextResponse.json({ ok: true, counted });
}
