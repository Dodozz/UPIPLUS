CREATE TABLE IF NOT EXISTS user_profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_settings (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subject_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sid TEXT NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, sid)
);

CREATE TABLE IF NOT EXISTS tasks (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  sid TEXT NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  due_date TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT false,
  priority TEXT NOT NULL,
  created_ms BIGINT NOT NULL,
  updated_ms BIGINT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL,
  PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS tasks_user_due_idx ON tasks(user_id, due_date);
CREATE INDEX IF NOT EXISTS tasks_user_status_idx ON tasks(user_id, status);
CREATE INDEX IF NOT EXISTS tasks_user_sid_idx ON tasks(user_id, sid);

CREATE TABLE IF NOT EXISTS notes (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  sid TEXT NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_ms BIGINT NOT NULL,
  updated_ms BIGINT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL,
  PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS notes_user_sid_idx ON notes(user_id, sid);
CREATE INDEX IF NOT EXISTS notes_user_updated_idx ON notes(user_id, updated_ms DESC);

CREATE TABLE IF NOT EXISTS attendance_entries (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sid TEXT NOT NULL,
  date TEXT NOT NULL,
  status TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL,
  PRIMARY KEY (user_id, sid, date)
);

CREATE INDEX IF NOT EXISTS attendance_user_sid_idx ON attendance_entries(user_id, sid);

CREATE TABLE IF NOT EXISTS grade_overrides (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sid TEXT NOT NULL,
  eval_id TEXT NOT NULL,
  score NUMERIC(4, 1) NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, sid, eval_id)
);

CREATE TABLE IF NOT EXISTS connections (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id INTEGER NOT NULL,
  connected_at_ms BIGINT NOT NULL,
  PRIMARY KEY (user_id, friend_id)
);

CREATE TABLE IF NOT EXISTS friend_notes (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id INTEGER NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, friend_id)
);

CREATE TABLE IF NOT EXISTS chat_messages (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  friend_id INTEGER NOT NULL,
  from_id INTEGER NOT NULL,
  to_id INTEGER NOT NULL,
  text TEXT NOT NULL DEFAULT '',
  ts_ms BIGINT NOT NULL,
  reactions JSONB NOT NULL DEFAULT '{}'::jsonb,
  attachment JSONB,
  data JSONB NOT NULL,
  PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS chat_messages_thread_idx ON chat_messages(user_id, friend_id, ts_ms);

CREATE TABLE IF NOT EXISTS study_groups (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  sid TEXT,
  name TEXT,
  created_ms BIGINT,
  position INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL,
  PRIMARY KEY (user_id, id)
);

CREATE TABLE IF NOT EXISTS notification_prefs (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notification_dismissals (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
