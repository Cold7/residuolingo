-- Residuolingo: esquema de base de datos (Postgres / Neon). Es idempotente: se puede correr varias veces.

CREATE TABLE IF NOT EXISTS users (
  id               SERIAL PRIMARY KEY,
  username         TEXT UNIQUE NOT NULL,
  display_name     TEXT NOT NULL,
  password_hash    TEXT NOT NULL,
  role             TEXT NOT NULL DEFAULT 'student',      -- 'student' | 'admin'
  xp               INTEGER NOT NULL DEFAULT 0,
  streak_current   INTEGER NOT NULL DEFAULT 0,
  streak_best      INTEGER NOT NULL DEFAULT 0,
  last_streak_date DATE,
  daily_goal       INTEGER NOT NULL DEFAULT 30,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at     TIMESTAMPTZ
);

-- Mejor puntaje y número de intentos por lección
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id            INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id          TEXT NOT NULL,
  attempts           INTEGER NOT NULL DEFAULT 0,
  best_score         REAL NOT NULL DEFAULT 0,             -- 0..1 (aciertos al primer intento)
  last_score         REAL,
  first_completed_at TIMESTAMPTZ,
  last_completed_at  TIMESTAMPTZ,
  PRIMARY KEY (user_id, lesson_id)
);

-- Una fila por ejercicio respondido (primer intento dentro de cada lección)
CREATE TABLE IF NOT EXISTS answers (
  id          BIGSERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  lesson_id   TEXT NOT NULL,
  correct     BOOLEAN NOT NULL,
  mode        TEXT NOT NULL DEFAULT 'lesson',             -- 'lesson' | 'review'
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS answers_user_ex_idx ON answers (user_id, exercise_id, created_at DESC);

-- Resumen diario (para el mapa de calor y la meta diaria)
CREATE TABLE IF NOT EXISTS daily_activity (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day     DATE NOT NULL,
  minutes INTEGER NOT NULL DEFAULT 0,
  xp      INTEGER NOT NULL DEFAULT 0,
  lessons INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- Sesiones de conexión: se abren con el primer latido y se cierran tras 5 min sin latidos
CREATE TABLE IF NOT EXISTS study_sessions (
  id           BIGSERIAL PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  started_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_ping_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  minutes      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON study_sessions (user_id, last_ping_at DESC);

-- Registro de eventos (inicios de sesión, registros)
CREATE TABLE IF NOT EXISTS events (
  id         BIGSERIAL PRIMARY KEY,
  user_id    INTEGER REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL,
  meta       JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Notificaciones push (recordatorio diario). Una fila por dispositivo suscrito.
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id         BIGSERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint   TEXT UNIQUE NOT NULL,
  p256dh     TEXT NOT NULL,
  auth       TEXT NOT NULL,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_ok_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS push_user_idx ON push_subscriptions (user_id);

-- Último día en que se envió el recordatorio (evita mandar dos el mismo día)
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_reminder_date DATE;
