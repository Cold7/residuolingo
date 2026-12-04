import 'server-only';
import { Pool, types } from 'pg';

// DATE como texto 'YYYY-MM-DD' (evita corrimientos de zona horaria)
types.setTypeParser(1082, (v) => v);
// TIMESTAMPTZ como texto ISO (serializable hacia componentes cliente)
types.setTypeParser(1184, (v) => new Date(v.replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00')).toISOString());

declare global {
  // eslint-disable-next-line no-var
  var __rlPool: Pool | undefined;
}

function pool(): Pool {
  if (!process.env.DATABASE_URL) throw new Error('Falta la variable DATABASE_URL');
  if (!global.__rlPool) {
    global.__rlPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 10_000,
    });
  }
  return global.__rlPool;
}

export async function q<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  const res = await pool().query(text, params);
  return res.rows as T[];
}

export async function q1<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T | null> {
  const rows = await q<T>(text, params);
  return rows[0] ?? null;
}

export const TZ = process.env.APP_TZ || 'America/Santiago';

/** Expresión SQL para "hoy" en la zona horaria de la app; usar con el parámetro TZ. */
export const TODAY = (p: number) => `(now() AT TIME ZONE $${p})::date`;
