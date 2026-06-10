import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const backendDir = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.join(backendDir, "migrations");
const LOCK_ID = 7701001;

const clone = (value) => JSON.parse(JSON.stringify(value));
const cloneSafe = (value) => value === undefined ? undefined : clone(value);

function sslConfig(connectionString) {
  const mode = process.env.PGSSLMODE || "";
  if (mode === "disable") return false;
  if (mode === "require" || String(connectionString || "").includes("sslmode=require")) {
    return { rejectUnauthorized: false };
  }
  return undefined;
}

function toIso(value) {
  if (!value) return new Date().toISOString();
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function toMillis(value, fallback = Date.now()) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function toInteger(value, fallback = 0) {
  const number = Number(value);
  return Number.isInteger(number) ? number : fallback;
}

function ensureUserData(userData, userId) {
  userData[userId] = userData[userId] || {};
  return userData[userId];
}

function resetOnce(seen, userData, userId, key, value) {
  const marker = `${userId}:${key}`;
  if (seen.has(marker)) return ensureUserData(userData, userId);
  const data = ensureUserData(userData, userId);
  data[key] = value;
  seen.add(marker);
  return data;
}

function rowToUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    avatarUrl: row.avatar_url || "",
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  };
}

function rowToAccount(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    provider: row.provider,
    providerId: row.provider_id,
    passwordHash: row.password_hash,
    createdAt: toIso(row.created_at),
  };
}

export async function runMigrations(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const version = file.replace(/\.sql$/, "");
    const existing = await pool.query("SELECT 1 FROM schema_migrations WHERE version = $1", [version]);
    if (existing.rowCount) continue;

    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (version) VALUES ($1)", [version]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}

export class PostgresStore {
  constructor(options = {}) {
    this.kind = "postgres";
    this.pool = options.pool || new Pool({
      connectionString: options.connectionString,
      max: Number(process.env.PG_POOL_MAX || 10),
      ssl: sslConfig(options.connectionString),
    });
    this.ownsPool = !options.pool;
    this.ready = false;
  }

  async init() {
    if (this.ready) return;
    await runMigrations(this.pool);
    this.ready = true;
  }

  async read() {
    await this.init();
    return this.readWith(this.pool);
  }

  async update(mutator) {
    await this.init();
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock($1)", [LOCK_ID]);
      const draft = await this.readWith(client);
      const result = await mutator(draft);
      await this.writeWith(client, draft);
      await client.query("COMMIT");
      return result;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async readWith(executor) {
    const metaResult = await executor.query("SELECT value FROM backend_meta WHERE key = 'database'");
    const usersResult = await executor.query("SELECT id, email, name, avatar_url, created_at, updated_at FROM users ORDER BY created_at ASC");
    const accountsResult = await executor.query("SELECT id, user_id, provider, provider_id, password_hash, created_at FROM accounts ORDER BY created_at ASC");
    const userDataResult = await executor.query("SELECT user_id, data FROM user_data");

    const meta = metaResult.rows[0]?.value || {};
    const userData = {};
    const resetSeen = new Set();
    userDataResult.rows.forEach((row) => {
      userData[row.user_id] = clone(row.data);
    });

    const profilesResult = await executor.query("SELECT user_id, data FROM user_profiles");
    profilesResult.rows.forEach((row) => {
      ensureUserData(userData, row.user_id).profile = clone(row.data);
    });

    const settingsResult = await executor.query("SELECT user_id, data FROM user_settings");
    settingsResult.rows.forEach((row) => {
      ensureUserData(userData, row.user_id).settings = clone(row.data);
    });

    const subjectResult = await executor.query("SELECT user_id, sid, data FROM subject_progress ORDER BY sid ASC");
    subjectResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "subjectState", {});
      data.subjectState[row.sid] = clone(row.data);
    });

    const tasksResult = await executor.query("SELECT user_id, data FROM tasks ORDER BY user_id ASC, position ASC, updated_ms DESC");
    tasksResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "tasks", []);
      data.tasks.push(clone(row.data));
    });

    const notesResult = await executor.query("SELECT user_id, data FROM notes ORDER BY user_id ASC, position ASC, updated_ms DESC");
    notesResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "notes", []);
      data.notes.push(clone(row.data));
    });

    const attendanceResult = await executor.query("SELECT user_id, sid, data FROM attendance_entries ORDER BY user_id ASC, sid ASC, position ASC, date DESC");
    attendanceResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "attendance", {});
      data.attendance[row.sid] = data.attendance[row.sid] || [];
      data.attendance[row.sid].push(clone(row.data));
    });

    const gradesResult = await executor.query("SELECT user_id, sid, eval_id, score FROM grade_overrides ORDER BY user_id ASC, sid ASC, eval_id ASC");
    gradesResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "gradeOverrides", {});
      data.gradeOverrides[row.sid] = data.gradeOverrides[row.sid] || {};
      data.gradeOverrides[row.sid][row.eval_id] = Number(row.score);
    });

    const connectionsResult = await executor.query("SELECT user_id, friend_id, connected_at_ms FROM connections ORDER BY user_id ASC, connected_at_ms ASC");
    connectionsResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "connections", []);
      resetOnce(resetSeen, userData, row.user_id, "connectionMeta", {});
      data.connections.push(row.friend_id);
      data.connectionMeta[row.friend_id] = Number(row.connected_at_ms);
    });

    const friendNotesResult = await executor.query("SELECT user_id, friend_id, data FROM friend_notes ORDER BY user_id ASC, friend_id ASC");
    friendNotesResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "friendNotes", {});
      data.friendNotes[row.friend_id] = clone(row.data);
    });

    const chatResult = await executor.query("SELECT user_id, data FROM chat_messages ORDER BY user_id ASC, friend_id ASC, ts_ms ASC");
    chatResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "chats", []);
      data.chats.push(clone(row.data));
    });

    const groupResult = await executor.query("SELECT user_id, data FROM study_groups ORDER BY user_id ASC, position ASC");
    groupResult.rows.forEach((row) => {
      const data = resetOnce(resetSeen, userData, row.user_id, "groups", []);
      data.groups.push(clone(row.data));
    });

    const prefsResult = await executor.query("SELECT user_id, data FROM notification_prefs");
    prefsResult.rows.forEach((row) => {
      ensureUserData(userData, row.user_id).notificationPrefs = clone(row.data);
    });

    const dismissalsResult = await executor.query("SELECT user_id, data FROM notification_dismissals");
    dismissalsResult.rows.forEach((row) => {
      ensureUserData(userData, row.user_id).notificationDismissals = clone(row.data);
    });

    return {
      schemaVersion: meta.schemaVersion || 1,
      createdAt: meta.createdAt || new Date().toISOString(),
      users: usersResult.rows.map((row) => ({
        id: row.id,
        email: row.email,
        name: row.name,
        avatarUrl: row.avatar_url || "",
        createdAt: toIso(row.created_at),
        updatedAt: toIso(row.updated_at),
      })),
      accounts: accountsResult.rows.map((row) => ({
        id: row.id,
        userId: row.user_id,
        provider: row.provider,
        providerId: row.provider_id,
        passwordHash: row.password_hash,
        createdAt: toIso(row.created_at),
      })),
      userData,
    };
  }

  async writeWith(client, db) {
    await client.query("DELETE FROM notification_dismissals");
    await client.query("DELETE FROM notification_prefs");
    await client.query("DELETE FROM study_groups");
    await client.query("DELETE FROM chat_messages");
    await client.query("DELETE FROM friend_notes");
    await client.query("DELETE FROM connections");
    await client.query("DELETE FROM grade_overrides");
    await client.query("DELETE FROM attendance_entries");
    await client.query("DELETE FROM notes");
    await client.query("DELETE FROM tasks");
    await client.query("DELETE FROM subject_progress");
    await client.query("DELETE FROM user_settings");
    await client.query("DELETE FROM user_profiles");
    await client.query("DELETE FROM accounts");
    await client.query("DELETE FROM user_data");
    await client.query("DELETE FROM users");

    for (const user of db.users || []) {
      await client.query(
        `INSERT INTO users (id, email, name, avatar_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          user.id,
          user.email,
          user.name,
          user.avatarUrl || "",
          user.createdAt || new Date().toISOString(),
          user.updatedAt || new Date().toISOString(),
        ],
      );
    }

    for (const account of db.accounts || []) {
      await client.query(
        `INSERT INTO accounts (id, user_id, provider, provider_id, password_hash, created_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          account.id,
          account.userId,
          account.provider,
          account.providerId || null,
          account.passwordHash || null,
          account.createdAt || new Date().toISOString(),
        ],
      );
    }

    for (const [userId, data] of Object.entries(db.userData || {})) {
      await client.query(
        `INSERT INTO user_data (user_id, data, updated_at)
         VALUES ($1, $2::jsonb, now())`,
        [userId, JSON.stringify(data)],
      );
      await this.writeUserDomainData(client, userId, data);
    }

    await client.query(
      `INSERT INTO backend_meta (key, value)
       VALUES ('database', $1::jsonb)
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [JSON.stringify({
        schemaVersion: db.schemaVersion || 1,
        createdAt: db.createdAt || new Date().toISOString(),
      })],
    );
  }

  async writeUserDomainData(client, userId, data = {}) {
    if (data.profile) {
      await client.query(
        `INSERT INTO user_profiles (user_id, data, updated_at)
         VALUES ($1, $2::jsonb, now())`,
        [userId, JSON.stringify(data.profile)],
      );
    }

    if (data.settings) {
      await client.query(
        `INSERT INTO user_settings (user_id, data, updated_at)
         VALUES ($1, $2::jsonb, now())`,
        [userId, JSON.stringify(data.settings)],
      );
    }

    for (const [sid, progress] of Object.entries(data.subjectState || {})) {
      await client.query(
        `INSERT INTO subject_progress (user_id, sid, data, updated_at)
         VALUES ($1, $2, $3::jsonb, now())`,
        [userId, sid, JSON.stringify(progress || {})],
      );
    }

    for (const [index, task] of (data.tasks || []).entries()) {
      await client.query(
        `INSERT INTO tasks
          (user_id, id, sid, title, type, due_date, status, done, priority, created_ms, updated_ms, position, data)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::jsonb)`,
        [
          userId,
          String(task.id),
          String(task.sid || ""),
          String(task.title || "Sin titulo"),
          String(task.type || "task"),
          String(task.dueDate || ""),
          String(task.status || "todo"),
          !!task.done || task.status === "done",
          String(task.priority || "normal"),
          toMillis(task.created),
          toMillis(task.updated),
          index,
          JSON.stringify(task),
        ],
      );
    }

    for (const [index, note] of (data.notes || []).entries()) {
      await client.query(
        `INSERT INTO notes
          (user_id, id, sid, title, type, pinned, created_ms, updated_ms, position, data)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb)`,
        [
          userId,
          String(note.id),
          String(note.sid || ""),
          String(note.title || "Nueva nota"),
          String(note.type || "apunte"),
          !!note.pinned,
          toMillis(note.created),
          toMillis(note.updated),
          index,
          JSON.stringify(note),
        ],
      );
    }

    for (const [sid, entries] of Object.entries(data.attendance || {})) {
      for (const [index, entry] of (Array.isArray(entries) ? entries : []).entries()) {
        await client.query(
          `INSERT INTO attendance_entries
            (user_id, sid, date, status, reason, position, data)
           VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)`,
          [
            userId,
            sid,
            String(entry.date || ""),
            String(entry.status || "absent"),
            String(entry.reason || ""),
            index,
            JSON.stringify(entry),
          ],
        );
      }
    }

    for (const [sid, overrides] of Object.entries(data.gradeOverrides || {})) {
      for (const [evalId, score] of Object.entries(overrides || {})) {
        const numeric = Number(score);
        if (!Number.isFinite(numeric)) continue;
        await client.query(
          `INSERT INTO grade_overrides (user_id, sid, eval_id, score, updated_at)
           VALUES ($1, $2, $3, $4, now())`,
          [userId, sid, evalId, numeric],
        );
      }
    }

    const connectionMeta = data.connectionMeta || {};
    for (const friendIdRaw of data.connections || []) {
      const friendId = toInteger(friendIdRaw, NaN);
      if (!Number.isFinite(friendId)) continue;
      await client.query(
        `INSERT INTO connections (user_id, friend_id, connected_at_ms)
         VALUES ($1, $2, $3)`,
        [userId, friendId, toMillis(connectionMeta[friendId] || connectionMeta[String(friendId)])],
      );
    }

    for (const [friendIdRaw, noteData] of Object.entries(data.friendNotes || {})) {
      const friendId = toInteger(friendIdRaw, NaN);
      if (!Number.isFinite(friendId)) continue;
      await client.query(
        `INSERT INTO friend_notes (user_id, friend_id, data, updated_at)
         VALUES ($1, $2, $3::jsonb, now())`,
        [userId, friendId, JSON.stringify(noteData || {})],
      );
    }

    for (const message of data.chats || []) {
      const friendId = toInteger(message.from === 0 ? message.to : message.from, NaN);
      if (!message.id || !Number.isFinite(friendId)) continue;
      await client.query(
        `INSERT INTO chat_messages
          (user_id, id, friend_id, from_id, to_id, text, ts_ms, reactions, attachment, data)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10::jsonb)`,
        [
          userId,
          String(message.id),
          friendId,
          toInteger(message.from),
          toInteger(message.to),
          String(message.text || ""),
          toMillis(message.ts),
          JSON.stringify(message.reactions || {}),
          message.attachment == null ? null : JSON.stringify(message.attachment),
          JSON.stringify(message),
        ],
      );
    }

    for (const [index, group] of (data.groups || []).entries()) {
      if (!group.id) continue;
      await client.query(
        `INSERT INTO study_groups (user_id, id, sid, name, created_ms, position, data)
         VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)`,
        [
          userId,
          String(group.id),
          group.sid || null,
          group.name || null,
          group.created == null ? null : toMillis(group.created),
          index,
          JSON.stringify(group),
        ],
      );
    }

    if (data.notificationPrefs) {
      await client.query(
        `INSERT INTO notification_prefs (user_id, data, updated_at)
         VALUES ($1, $2::jsonb, now())`,
        [userId, JSON.stringify(data.notificationPrefs)],
      );
    }

    if (Array.isArray(data.notificationDismissals)) {
      await client.query(
        `INSERT INTO notification_dismissals (user_id, data, updated_at)
         VALUES ($1, $2::jsonb, now())`,
        [userId, JSON.stringify(data.notificationDismissals)],
      );
    }
  }

  async readUserDataSnapshot(client, userId) {
    const result = await client.query("SELECT data FROM user_data WHERE user_id = $1", [userId]);
    return clone(result.rows[0]?.data || {});
  }

  async upsertUserDataSnapshot(client, userId, data) {
    await client.query(
      `INSERT INTO user_data (user_id, data, updated_at)
       VALUES ($1, $2::jsonb, now())
       ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
      [userId, JSON.stringify(data || {})],
    );
  }

  async deleteUserDomainData(client, userId) {
    await client.query("DELETE FROM notification_dismissals WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM notification_prefs WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM study_groups WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM chat_messages WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM friend_notes WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM connections WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM grade_overrides WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM attendance_entries WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM notes WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM tasks WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM subject_progress WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM user_settings WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM user_profiles WHERE user_id = $1", [userId]);
  }

  async replaceUserDomainData(client, userId, data) {
    await this.deleteUserDomainData(client, userId);
    await this.writeUserDomainData(client, userId, data);
  }

  async updateUserData(userId, mutator) {
    await this.init();
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      const data = await this.readUserDataSnapshot(client, userId);
      const result = await mutator(data);
      await this.upsertUserDataSnapshot(client, userId, data);
      await this.replaceUserDomainData(client, userId, data);
      await client.query("COMMIT");
      return cloneSafe(result);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async findUserByEmail(email) {
    await this.init();
    const result = await this.pool.query(
      "SELECT id, email, name, avatar_url, created_at, updated_at FROM users WHERE email = $1",
      [email],
    );
    return rowToUser(result.rows[0]);
  }

  async findUserById(id) {
    await this.init();
    const result = await this.pool.query(
      "SELECT id, email, name, avatar_url, created_at, updated_at FROM users WHERE id = $1",
      [id],
    );
    return rowToUser(result.rows[0]);
  }

  async findAccount(userId, provider) {
    await this.init();
    const result = await this.pool.query(
      "SELECT id, user_id, provider, provider_id, password_hash, created_at FROM accounts WHERE user_id = $1 AND provider = $2",
      [userId, provider],
    );
    return rowToAccount(result.rows[0]);
  }

  async saveUserWithAccount(user, account, data = null) {
    await this.init();
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        `INSERT INTO users (id, email, name, avatar_url, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO UPDATE SET
           email = EXCLUDED.email,
           name = EXCLUDED.name,
           avatar_url = EXCLUDED.avatar_url,
           updated_at = EXCLUDED.updated_at`,
        [
          user.id,
          user.email,
          user.name,
          user.avatarUrl || "",
          user.createdAt || new Date().toISOString(),
          user.updatedAt || new Date().toISOString(),
        ],
      );
      await client.query(
        `INSERT INTO accounts (id, user_id, provider, provider_id, password_hash, created_at)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (user_id, provider) DO UPDATE SET
           provider_id = EXCLUDED.provider_id,
           password_hash = COALESCE(EXCLUDED.password_hash, accounts.password_hash)`,
        [
          account.id,
          account.userId,
          account.provider,
          account.providerId || null,
          account.passwordHash || null,
          account.createdAt || new Date().toISOString(),
        ],
      );
      if (data) {
        await this.upsertUserDataSnapshot(client, user.id, data);
        await this.replaceUserDomainData(client, user.id, data);
      }
      await client.query("COMMIT");
      return cloneSafe(user);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async ensureUserDataRecord(userId, dataFactory) {
    await this.init();
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      const existing = await client.query("SELECT data FROM user_data WHERE user_id = $1", [userId]);
      if (existing.rowCount) {
        await client.query("COMMIT");
        return clone(existing.rows[0].data);
      }
      const data = await dataFactory();
      await this.upsertUserDataSnapshot(client, userId, data);
      await this.replaceUserDomainData(client, userId, data);
      await client.query("COMMIT");
      return clone(data);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async getUserData(userId) {
    await this.init();
    const db = await this.readWith(this.pool);
    return cloneSafe(db.userData[userId] || null);
  }

  async patchProfile(userId, patch) {
    return this.updateUserData(userId, (data) => {
      data.profile = { ...(data.profile || {}), ...(patch || {}) };
      return data.profile;
    });
  }

  async patchSettings(userId, patch) {
    return this.updateUserData(userId, (data) => {
      data.settings = { ...(data.settings || {}), ...(patch || {}) };
      return data.settings;
    });
  }

  async patchSubjectProgress(userId, sid, patch) {
    return this.updateUserData(userId, (data) => {
      data.subjectState = data.subjectState || {};
      data.subjectState[sid] = { ...(data.subjectState[sid] || {}), ...(patch || {}) };
      return data.subjectState[sid];
    });
  }

  async createTask(userId, task) {
    return this.updateUserData(userId, (data) => {
      data.tasks = [task, ...(data.tasks || []).filter((item) => item.id !== task.id)];
      return task;
    });
  }

  async patchTask(userId, taskId, patch) {
    return this.updateUserData(userId, (data) => {
      data.tasks = data.tasks || [];
      const found = data.tasks.find((item) => item.id === taskId);
      if (!found) return null;
      Object.assign(found, patch || {}, { updated: Date.now() });
      if (patch?.status) found.done = patch.status === "done";
      return found;
    });
  }

  async deleteTask(userId, taskId) {
    return this.updateUserData(userId, (data) => {
      const before = (data.tasks || []).length;
      data.tasks = (data.tasks || []).filter((item) => item.id !== taskId);
      return data.tasks.length !== before;
    });
  }

  async createNote(userId, note) {
    return this.updateUserData(userId, (data) => {
      data.notes = [note, ...(data.notes || []).filter((item) => item.id !== note.id)];
      return note;
    });
  }

  async patchNote(userId, noteId, patch) {
    return this.updateUserData(userId, (data) => {
      data.notes = data.notes || [];
      const found = data.notes.find((item) => item.id === noteId);
      if (!found) return null;
      Object.assign(found, patch || {}, { updated: Date.now() });
      return found;
    });
  }

  async deleteNote(userId, noteId) {
    return this.updateUserData(userId, (data) => {
      const before = (data.notes || []).length;
      data.notes = (data.notes || []).filter((item) => item.id !== noteId);
      return data.notes.length !== before;
    });
  }

  async saveAttendance(userId, entry) {
    return this.updateUserData(userId, (data) => {
      const { sid, date } = entry || {};
      data.attendance = data.attendance || {};
      data.attendance[sid] = (data.attendance[sid] || []).filter((item) => item.date !== date);
      const next = {
        date,
        status: entry.status || "absent",
        reason: entry.reason || "",
      };
      data.attendance[sid].unshift(next);
      return { sid, ...next };
    });
  }

  async deleteAttendance(userId, sid, date) {
    return this.updateUserData(userId, (data) => {
      data.attendance = data.attendance || {};
      const before = (data.attendance[sid] || []).length;
      data.attendance[sid] = (data.attendance[sid] || []).filter((item) => item.date !== date);
      return (data.attendance[sid] || []).length !== before;
    });
  }

  async setGrade(userId, sid, evalId, score) {
    return this.updateUserData(userId, (data) => {
      data.gradeOverrides = data.gradeOverrides || {};
      data.gradeOverrides[sid] = data.gradeOverrides[sid] || {};
      if (score === null || score === "") delete data.gradeOverrides[sid][evalId];
      else data.gradeOverrides[sid][evalId] = Number(score);
      return data.gradeOverrides[sid];
    });
  }

  async connectFriend(userId, friendId) {
    return this.updateUserData(userId, (data) => {
      data.connections = data.connections || [];
      data.connectionMeta = data.connectionMeta || {};
      if (!data.connections.includes(friendId)) {
        data.connections.push(friendId);
        data.connectionMeta[friendId] = Date.now();
      }
      return { ids: data.connections, meta: data.connectionMeta };
    });
  }

  async disconnectFriend(userId, friendId) {
    return this.updateUserData(userId, (data) => {
      data.connections = (data.connections || []).filter((id) => id !== friendId);
      data.connectionMeta = data.connectionMeta || {};
      delete data.connectionMeta[friendId];
      return { ids: data.connections, meta: data.connectionMeta };
    });
  }

  async sendChatMessage(userId, friendId, message) {
    return this.updateUserData(userId, (data) => {
      data.chats = data.chats || [];
      data.chats.push(message);
      return message;
    });
  }

  async patchChatMessage(userId, messageId, patch) {
    return this.updateUserData(userId, (data) => {
      data.chats = data.chats || [];
      const found = data.chats.find((item) => item.id === messageId);
      if (!found) return null;
      Object.assign(found, patch || {});
      return found;
    });
  }

  async markChatThreadRead(userId, friendId) {
    return this.updateUserData(userId, (data) => {
      data.chats = data.chats || [];
      const readAt = Date.now();
      const changed = [];
      data.chats.forEach((message) => {
        if (message.from === friendId && message.to === 0 && !message.read) {
          message.read = readAt;
          changed.push(message);
        }
      });
      return changed;
    });
  }

  async setFriendNote(userId, friendId, patch) {
    return this.updateUserData(userId, (data) => {
      data.friendNotes = data.friendNotes || {};
      data.friendNotes[friendId] = { ...(data.friendNotes[friendId] || {}), ...(patch || {}) };
      return data.friendNotes[friendId];
    });
  }

  async deleteFriendNote(userId, friendId) {
    return this.updateUserData(userId, (data) => {
      data.friendNotes = data.friendNotes || {};
      const existed = Object.prototype.hasOwnProperty.call(data.friendNotes, friendId);
      delete data.friendNotes[friendId];
      return existed;
    });
  }

  async upsertGroup(userId, group) {
    return this.updateUserData(userId, (data) => {
      data.groups = data.groups || [];
      const index = data.groups.findIndex((item) => item.id === group.id);
      if (index >= 0) data.groups[index] = { ...data.groups[index], ...group };
      else data.groups.push(group);
      return index >= 0 ? data.groups[index] : group;
    });
  }

  async patchGroup(userId, groupId, patch) {
    return this.updateUserData(userId, (data) => {
      data.groups = data.groups || [];
      const found = data.groups.find((item) => item.id === groupId);
      if (!found) return null;
      Object.assign(found, patch || {});
      return found;
    });
  }

  async deleteGroup(userId, groupId) {
    return this.updateUserData(userId, (data) => {
      const before = (data.groups || []).length;
      data.groups = (data.groups || []).filter((item) => item.id !== groupId);
      return data.groups.length !== before;
    });
  }

  async patchNotificationPrefs(userId, patch) {
    return this.updateUserData(userId, (data) => {
      data.notificationPrefs = { ...(data.notificationPrefs || {}), ...(patch || {}) };
      return data.notificationPrefs;
    });
  }

  async setNotificationDismissals(userId, ids) {
    return this.updateUserData(userId, (data) => {
      data.notificationDismissals = Array.isArray(ids) ? ids : [];
      return data.notificationDismissals;
    });
  }

  async addNotificationDismissal(userId, id) {
    return this.updateUserData(userId, (data) => {
      const ids = new Set(Array.isArray(data.notificationDismissals) ? data.notificationDismissals : []);
      ids.add(id);
      data.notificationDismissals = Array.from(ids);
      return data.notificationDismissals;
    });
  }

  async clearNotificationDismissals(userId) {
    return this.updateUserData(userId, (data) => {
      data.notificationDismissals = [];
      return data.notificationDismissals;
    });
  }

  async close() {
    if (this.ownsPool) await this.pool.end();
  }
}
