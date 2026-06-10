import "./env.js";
import http from "node:http";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createStore } from "./store.js";
import { createAuthService } from "./auth.js";
import { loadCatalog } from "./seed.js";

const PORT = Number(process.env.PORT || process.env.UPI_BACKEND_PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";
const BODY_LIMIT = 1024 * 1024;
const DEFAULT_ALLOWED_ORIGINS = [
  "http://127.0.0.1:5190",
  "http://localhost:5190",
  "http://127.0.0.1:5173",
  "http://localhost:5173",
];

const jsonClone = (value) => JSON.parse(JSON.stringify(value));
const nowIso = () => new Date().toISOString();
const makeId = (prefix) => `${prefix}_${Date.now()}_${randomBytes(4).toString("hex")}`;
const PROFILE_IDENTITY_KEYS = new Set(["name", "email", "handle", "initials", "avatarUrl"]);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function allowedOrigins() {
  const raw = process.env.UPI_ALLOWED_ORIGINS || DEFAULT_ALLOWED_ORIGINS.join(",");
  return raw.split(",").map((item) => item.trim()).filter(Boolean);
}

function setBaseHeaders(req, res) {
  const origin = req.headers.origin;
  const origins = allowedOrigins();
  const allowAny = origins.includes("*");
  if (origin && (allowAny || origins.includes(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else if (!origin) {
    res.setHeader("Access-Control-Allow-Origin", allowAny ? "*" : DEFAULT_ALLOWED_ORIGINS[0]);
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  res.setHeader("Access-Control-Max-Age", "86400");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
}

function sendJson(req, res, status, payload) {
  setBaseHeaders(req, res);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.method === "GET" || req.method === "HEAD") return null;

  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > BODY_LIMIT) throw new HttpError(413, "El cuerpo de la peticion es demasiado grande.");
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, "JSON invalido.");
  }
}

function bearerToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() : "";
}

function createRateLimiter({ windowMs, max }) {
  const hits = new Map();
  return (req) => {
    const key = `${req.socket.remoteAddress || "local"}:${req.url}`;
    const now = Date.now();
    const bucket = hits.get(key) || [];
    const recent = bucket.filter((ts) => now - ts < windowMs);
    recent.push(now);
    hits.set(key, recent);
    if (recent.length > max) {
      throw new HttpError(429, "Demasiados intentos. Espera un momento.");
    }
  };
}

function normalizeTask(input, fallbackSid) {
  const status = ["todo", "doing", "done"].includes(input.status) ? input.status : "todo";
  return {
    id: input.id || makeId("task"),
    title: String(input.title || "Sin titulo").trim(),
    sid: input.sid || fallbackSid,
    type: ["task", "project", "exam"].includes(input.type) ? input.type : "task",
    dueDate: input.dueDate || "",
    status,
    done: status === "done",
    priority: ["low", "normal", "high"].includes(input.priority) ? input.priority : "normal",
    created: input.created || Date.now(),
    updated: Date.now(),
  };
}

function normalizeNote(input, fallbackSid) {
  const now = Date.now();
  return {
    id: input.id || makeId("note"),
    title: String(input.title || "Nueva nota").trim(),
    sid: input.sid || fallbackSid,
    type: input.type || "apunte",
    pinned: !!input.pinned,
    body: String(input.body || ""),
    created: input.created || now,
    updated: Date.now(),
  };
}

function normalizeGroup(input, catalog) {
  const subjects = catalog.subjects || {};
  const sid = input.sid && subjects[input.sid] ? input.sid : firstSubjectId(catalog);
  const subject = subjects[sid] || {};
  const members = Array.isArray(input.members) ? input.members : [];
  return {
    id: input.id || makeId("group"),
    name: String(input.name || "Grupo de estudio").trim(),
    sid,
    color: input.color || subject.color || "#0ea5e9",
    members: Array.from(new Set(members.map(Number).filter(Number.isFinite))),
    leader: Number.isFinite(Number(input.leader)) ? Number(input.leader) : 0,
    created: input.created || Date.now(),
  };
}

function firstSubjectId(catalog) {
  return Object.keys(catalog.subjects)[0] || "bases";
}

function requireNumericParam(value, label) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) throw new HttpError(400, `${label} invalido.`);
  return parsed;
}

function normalizeDismissalIds(input) {
  const ids = Array.isArray(input) ? input : input?.ids;
  if (!Array.isArray(ids)) return [];
  return Array.from(new Set(ids.map((id) => String(id || "").trim()).filter(Boolean)));
}

function sanitizeImportedProfile(profile) {
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) return null;
  const safe = {};
  Object.entries(profile).forEach(([key, value]) => {
    if (!PROFILE_IDENTITY_KEYS.has(key)) safe[key] = value;
  });
  return Object.keys(safe).length ? safe : null;
}

function mergeLocalData(target, incoming, catalog) {
  const local = incoming?.localData || incoming || {};

  const safeProfile = sanitizeImportedProfile(local.profile);
  if (safeProfile) {
    target.profile = { ...target.profile, ...safeProfile };
  }
  if (local.settings && typeof local.settings === "object") {
    target.settings = { ...target.settings, ...local.settings };
  }
  if (local.accessibility && typeof local.accessibility === "object") {
    target.settings.accessibility = { ...target.settings.accessibility, ...local.accessibility };
  }
  if (local.subjectState && typeof local.subjectState === "object") {
    target.subjectState = { ...target.subjectState, ...local.subjectState };
  }
  if (Array.isArray(local.notes)) {
    target.notes = local.notes.map((note) => normalizeNote(note, firstSubjectId(catalog)));
  }
  if (Array.isArray(local.tasks)) {
    target.tasks = local.tasks.map((task) => normalizeTask(task, firstSubjectId(catalog)));
  }
  if (local.attendance && typeof local.attendance === "object") {
    target.attendance = local.attendance;
  }
  if (local.gradeOverrides && typeof local.gradeOverrides === "object") {
    target.gradeOverrides = local.gradeOverrides;
  }
  if (Array.isArray(local.connections)) {
    target.connections = local.connections.map(Number).filter(Number.isFinite);
  }
  if (local.connectionMeta && typeof local.connectionMeta === "object") {
    target.connectionMeta = local.connectionMeta;
  }
  if (local.friendNotes && typeof local.friendNotes === "object") {
    target.friendNotes = local.friendNotes;
  }
  if (Array.isArray(local.chats)) {
    target.chats = local.chats;
  }
  if (Array.isArray(local.groups)) {
    target.groups = local.groups;
  }
  if (local.notificationPrefs && typeof local.notificationPrefs === "object") {
    target.notificationPrefs = { ...target.notificationPrefs, ...local.notificationPrefs };
  }
  if (Array.isArray(local.notificationDismissals)) {
    target.notificationDismissals = local.notificationDismissals;
  }

  return target;
}

export function createBackendServer(options = {}) {
  const store = createStore(options);
  const auth = createAuthService(store);
  const authLimiter = createRateLimiter({ windowMs: 60_000, max: 30 });

  async function currentUser(req) {
    const user = await auth.userFromToken(bearerToken(req));
    if (!user) throw new HttpError(401, "Sesion requerida.");
    return user;
  }

  async function withUserData(user, mutator) {
    return store.update(async (db) => {
      const fullUser = db.users.find((item) => item.id === user.id);
      if (!fullUser) throw new HttpError(401, "Sesion invalida.");
      const data = await auth.ensureUserData(db, fullUser);
      return mutator(data, db, fullUser);
    });
  }

  async function readUserData(user, selector) {
    if (store.getUserData) {
      const data = await store.getUserData(user.id);
      if (data) {
        await auth.repairStoredProfile?.(user, data);
        return selector(data);
      }
    }
    return withUserData(user, selector);
  }

  const routes = [
    ["GET", /^\/api\/health$/, async () => {
      await store.init?.();
      return { ok: true, status: "ok", store: store.kind || "json", time: nowIso() };
    }],
    ["GET", /^\/api\/config$/, async () => ({
      ok: true,
      data: {
        googleClientId: process.env.UPI_GOOGLE_CLIENT_ID || "",
      },
    })],
    ["GET", /^\/api\/catalog$/, async () => ({ ok: true, data: await loadCatalog() })],

    ["POST", /^\/api\/auth\/register$/, async ({ req, body }) => {
      authLimiter(req);
      return { ok: true, data: await auth.register(body || {}) };
    }],
    ["POST", /^\/api\/auth\/login$/, async ({ req, body }) => {
      authLimiter(req);
      return { ok: true, data: await auth.login(body || {}) };
    }],
    ["POST", /^\/api\/auth\/google$/, async ({ req, body }) => {
      authLimiter(req);
      return { ok: true, data: await auth.googleLogin(body || {}) };
    }],
    ["GET", /^\/api\/auth\/me$/, async ({ req }) => ({ ok: true, data: await currentUser(req) })],

    ["GET", /^\/api\/me\/bootstrap$/, async ({ req }) => {
      const user = await currentUser(req);
      const catalog = await loadCatalog();
      const data = await readUserData(user, (userData) => jsonClone(userData));
      return { ok: true, data: { user, catalog, ...data } };
    }],
    ["POST", /^\/api\/me\/import-local-data$/, async ({ req, body }) => {
      const user = await currentUser(req);
      const catalog = await loadCatalog();
      const data = await withUserData(user, (userData) => mergeLocalData(userData, body, catalog));
      return { ok: true, data };
    }],
    ["GET", /^\/api\/me\/profile$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.profile) };
    }],
    ["PATCH", /^\/api\/me\/profile$/, async ({ req, body }) => {
      const user = await currentUser(req);
      if (store.patchProfile) return { ok: true, data: await store.patchProfile(user.id, body || {}) };
      const profile = await withUserData(user, (data) => {
        data.profile = { ...data.profile, ...(body || {}) };
        return data.profile;
      });
      return { ok: true, data: profile };
    }],
    ["GET", /^\/api\/me\/settings$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.settings) };
    }],
    ["PATCH", /^\/api\/me\/settings$/, async ({ req, body }) => {
      const user = await currentUser(req);
      if (store.patchSettings) return { ok: true, data: await store.patchSettings(user.id, body || {}) };
      const settings = await withUserData(user, (data) => {
        data.settings = { ...data.settings, ...(body || {}) };
        return data.settings;
      });
      return { ok: true, data: settings };
    }],

    ["GET", /^\/api\/subjects\/state$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.subjectState) };
    }],
    ["PATCH", /^\/api\/subjects\/([^/]+)\/progress$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.patchSubjectProgress) return { ok: true, data: await store.patchSubjectProgress(user.id, params[0], body || {}) };
      const progress = await withUserData(user, (data) => {
        const sid = params[0];
        data.subjectState[sid] = { ...(data.subjectState[sid] || {}), ...(body || {}) };
        return data.subjectState[sid];
      });
      return { ok: true, data: progress };
    }],

    ["GET", /^\/api\/tasks$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.tasks) };
    }],
    ["POST", /^\/api\/tasks$/, async ({ req, body }) => {
      const user = await currentUser(req);
      const catalog = await loadCatalog();
      if (store.createTask) {
        const next = normalizeTask(body || {}, firstSubjectId(catalog));
        return { ok: true, data: await store.createTask(user.id, next) };
      }
      const task = await withUserData(user, (data) => {
        const next = normalizeTask(body || {}, firstSubjectId(catalog));
        data.tasks.unshift(next);
        return next;
      });
      return { ok: true, data: task };
    }],
    ["PATCH", /^\/api\/tasks\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.patchTask) {
        const task = await store.patchTask(user.id, params[0], body || {});
        if (!task) throw new HttpError(404, "Tarea no encontrada.");
        return { ok: true, data: task };
      }
      const task = await withUserData(user, (data) => {
        const found = data.tasks.find((item) => item.id === params[0]);
        if (!found) throw new HttpError(404, "Tarea no encontrada.");
        Object.assign(found, body || {}, { updated: Date.now() });
        if (body?.status) found.done = body.status === "done";
        return found;
      });
      return { ok: true, data: task };
    }],
    ["DELETE", /^\/api\/tasks\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      if (store.deleteTask) {
        await store.deleteTask(user.id, params[0]);
        return { ok: true, data: { deleted: true } };
      }
      await withUserData(user, (data) => {
        data.tasks = data.tasks.filter((item) => item.id !== params[0]);
        return true;
      });
      return { ok: true, data: { deleted: true } };
    }],

    ["GET", /^\/api\/notes$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.notes) };
    }],
    ["POST", /^\/api\/notes$/, async ({ req, body }) => {
      const user = await currentUser(req);
      const catalog = await loadCatalog();
      if (store.createNote) {
        const next = normalizeNote(body || {}, firstSubjectId(catalog));
        return { ok: true, data: await store.createNote(user.id, next) };
      }
      const note = await withUserData(user, (data) => {
        const next = normalizeNote(body || {}, firstSubjectId(catalog));
        data.notes.unshift(next);
        return next;
      });
      return { ok: true, data: note };
    }],
    ["PATCH", /^\/api\/notes\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.patchNote) {
        const note = await store.patchNote(user.id, params[0], body || {});
        if (!note) throw new HttpError(404, "Nota no encontrada.");
        return { ok: true, data: note };
      }
      const note = await withUserData(user, (data) => {
        const found = data.notes.find((item) => item.id === params[0]);
        if (!found) throw new HttpError(404, "Nota no encontrada.");
        Object.assign(found, body || {}, { updated: Date.now() });
        return found;
      });
      return { ok: true, data: note };
    }],
    ["DELETE", /^\/api\/notes\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      if (store.deleteNote) {
        await store.deleteNote(user.id, params[0]);
        return { ok: true, data: { deleted: true } };
      }
      await withUserData(user, (data) => {
        data.notes = data.notes.filter((item) => item.id !== params[0]);
        return true;
      });
      return { ok: true, data: { deleted: true } };
    }],

    ["GET", /^\/api\/attendance$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.attendance) };
    }],
    ["POST", /^\/api\/attendance$/, async ({ req, body }) => {
      const user = await currentUser(req);
      if (store.saveAttendance) {
        const sid = body?.sid;
        if (!sid || !body?.date) throw new HttpError(400, "Materia y fecha son requeridas.");
        return { ok: true, data: await store.saveAttendance(user.id, body || {}) };
      }
      const entry = await withUserData(user, (data) => {
        const sid = body?.sid;
        if (!sid || !body?.date) throw new HttpError(400, "Materia y fecha son requeridas.");
        data.attendance[sid] = data.attendance[sid] || [];
        data.attendance[sid] = data.attendance[sid].filter((item) => item.date !== body.date);
        const next = {
          date: body.date,
          status: body.status || "absent",
          reason: body.reason || "",
        };
        data.attendance[sid].unshift(next);
        return { sid, ...next };
      });
      return { ok: true, data: entry };
    }],
    ["DELETE", /^\/api\/attendance\/([^/]+)\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      if (store.deleteAttendance) {
        await store.deleteAttendance(user.id, params[0], params[1]);
        return { ok: true, data: { deleted: true } };
      }
      await withUserData(user, (data) => {
        data.attendance[params[0]] = (data.attendance[params[0]] || []).filter((item) => item.date !== params[1]);
        return true;
      });
      return { ok: true, data: { deleted: true } };
    }],

    ["GET", /^\/api\/grades$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.gradeOverrides) };
    }],
    ["PATCH", /^\/api\/grades\/([^/]+)\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.setGrade) return { ok: true, data: await store.setGrade(user.id, params[0], params[1], body?.score) };
      const result = await withUserData(user, (data) => {
        const [sid, evalId] = params;
        data.gradeOverrides[sid] = data.gradeOverrides[sid] || {};
        if (body?.score === null || body?.score === "") delete data.gradeOverrides[sid][evalId];
        else data.gradeOverrides[sid][evalId] = Number(body?.score);
        return data.gradeOverrides[sid];
      });
      return { ok: true, data: result };
    }],

    ["GET", /^\/api\/connections$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => ({ ids: data.connections, meta: data.connectionMeta })) };
    }],
    ["POST", /^\/api\/connections\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.connectFriend) return { ok: true, data: await store.connectFriend(user.id, friendId) };
      const result = await withUserData(user, (data) => {
        if (!data.connections.includes(friendId)) {
          data.connections.push(friendId);
          data.connectionMeta[friendId] = Date.now();
        }
        return { ids: data.connections, meta: data.connectionMeta };
      });
      return { ok: true, data: result };
    }],
    ["DELETE", /^\/api\/connections\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.disconnectFriend) return { ok: true, data: await store.disconnectFriend(user.id, friendId) };
      const result = await withUserData(user, (data) => {
        data.connections = data.connections.filter((id) => id !== friendId);
        delete data.connectionMeta[friendId];
        return { ids: data.connections, meta: data.connectionMeta };
      });
      return { ok: true, data: result };
    }],

    ["GET", /^\/api\/friend-notes$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.friendNotes || {}) };
    }],
    ["PATCH", /^\/api\/friend-notes\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.setFriendNote) return { ok: true, data: await store.setFriendNote(user.id, friendId, body || {}) };
      const note = await withUserData(user, (data) => {
        data.friendNotes = data.friendNotes || {};
        data.friendNotes[friendId] = { ...(data.friendNotes[friendId] || {}), ...(body || {}) };
        return data.friendNotes[friendId];
      });
      return { ok: true, data: note };
    }],
    ["DELETE", /^\/api\/friend-notes\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.deleteFriendNote) {
        await store.deleteFriendNote(user.id, friendId);
        return { ok: true, data: { deleted: true } };
      }
      await withUserData(user, (data) => {
        data.friendNotes = data.friendNotes || {};
        delete data.friendNotes[friendId];
        return true;
      });
      return { ok: true, data: { deleted: true } };
    }],

    ["GET", /^\/api\/groups$/, async ({ req }) => {
      const user = await currentUser(req);
      return { ok: true, data: await readUserData(user, (data) => data.groups || []) };
    }],
    ["POST", /^\/api\/groups$/, async ({ req, body }) => {
      const user = await currentUser(req);
      const catalog = await loadCatalog();
      const group = normalizeGroup(body || {}, catalog);
      if (store.upsertGroup) return { ok: true, data: await store.upsertGroup(user.id, group) };
      const saved = await withUserData(user, (data) => {
        data.groups = [...(data.groups || []).filter((item) => item.id !== group.id), group];
        return group;
      });
      return { ok: true, data: saved };
    }],
    ["PATCH", /^\/api\/groups\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.patchGroup) {
        const group = await store.patchGroup(user.id, params[0], body || {});
        if (!group) throw new HttpError(404, "Grupo no encontrado.");
        return { ok: true, data: group };
      }
      const group = await withUserData(user, (data) => {
        data.groups = data.groups || [];
        const found = data.groups.find((item) => item.id === params[0]);
        if (!found) throw new HttpError(404, "Grupo no encontrado.");
        Object.assign(found, body || {});
        return found;
      });
      return { ok: true, data: group };
    }],
    ["DELETE", /^\/api\/groups\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      if (store.deleteGroup) {
        await store.deleteGroup(user.id, params[0]);
        return { ok: true, data: { deleted: true } };
      }
      await withUserData(user, (data) => {
        data.groups = (data.groups || []).filter((item) => item.id !== params[0]);
        return true;
      });
      return { ok: true, data: { deleted: true } };
    }],

    ["GET", /^\/api\/notifications\/state$/, async ({ req }) => {
      const user = await currentUser(req);
      const state = await readUserData(user, (data) => ({
        prefs: data.notificationPrefs || {},
        dismissals: data.notificationDismissals || [],
      }));
      return { ok: true, data: state };
    }],
    ["PATCH", /^\/api\/notifications\/preferences$/, async ({ req, body }) => {
      const user = await currentUser(req);
      if (store.patchNotificationPrefs) return { ok: true, data: await store.patchNotificationPrefs(user.id, body || {}) };
      const prefs = await withUserData(user, (data) => {
        data.notificationPrefs = { ...(data.notificationPrefs || {}), ...(body || {}) };
        return data.notificationPrefs;
      });
      return { ok: true, data: prefs };
    }],
    ["PUT", /^\/api\/notifications\/dismissals$/, async ({ req, body }) => {
      const user = await currentUser(req);
      const ids = normalizeDismissalIds(body);
      if (store.setNotificationDismissals) return { ok: true, data: await store.setNotificationDismissals(user.id, ids) };
      const dismissals = await withUserData(user, (data) => {
        data.notificationDismissals = ids;
        return data.notificationDismissals;
      });
      return { ok: true, data: dismissals };
    }],
    ["POST", /^\/api\/notifications\/dismissals\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const id = String(params[0] || "").trim();
      if (!id) throw new HttpError(400, "Notificacion invalida.");
      if (store.addNotificationDismissal) return { ok: true, data: await store.addNotificationDismissal(user.id, id) };
      const dismissals = await withUserData(user, (data) => {
        const ids = new Set(Array.isArray(data.notificationDismissals) ? data.notificationDismissals : []);
        ids.add(id);
        data.notificationDismissals = Array.from(ids);
        return data.notificationDismissals;
      });
      return { ok: true, data: dismissals };
    }],
    ["DELETE", /^\/api\/notifications\/dismissals$/, async ({ req }) => {
      const user = await currentUser(req);
      if (store.clearNotificationDismissals) return { ok: true, data: await store.clearNotificationDismissals(user.id) };
      const dismissals = await withUserData(user, (data) => {
        data.notificationDismissals = [];
        return data.notificationDismissals;
      });
      return { ok: true, data: dismissals };
    }],

    ["GET", /^\/api\/chat\/([^/]+)$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      const messages = await readUserData(user, (data) => data.chats.filter((msg) => (msg.from === friendId && msg.to === 0) || (msg.from === 0 && msg.to === friendId)));
      return { ok: true, data: messages };
    }],
    ["POST", /^\/api\/chat\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.sendChatMessage) {
        const next = {
          id: makeId("msg"),
          from: 0,
          to: friendId,
          text: String(body?.text || ""),
          ts: Date.now(),
          reactions: {},
          attachment: body?.attachment || null,
        };
        return { ok: true, data: await store.sendChatMessage(user.id, friendId, next) };
      }
      const message = await withUserData(user, (data) => {
        const next = {
          id: makeId("msg"),
          from: 0,
          to: friendId,
          text: String(body?.text || ""),
          ts: Date.now(),
          reactions: {},
          attachment: body?.attachment || null,
        };
        data.chats.push(next);
        return next;
      });
      return { ok: true, data: message };
    }],
    ["PATCH", /^\/api\/chat\/messages\/([^/]+)$/, async ({ req, params, body }) => {
      const user = await currentUser(req);
      if (store.patchChatMessage) {
        const message = await store.patchChatMessage(user.id, params[0], body || {});
        if (!message) throw new HttpError(404, "Mensaje no encontrado.");
        return { ok: true, data: message };
      }
      const message = await withUserData(user, (data) => {
        data.chats = data.chats || [];
        const found = data.chats.find((item) => item.id === params[0]);
        if (!found) throw new HttpError(404, "Mensaje no encontrado.");
        Object.assign(found, body || {});
        return found;
      });
      return { ok: true, data: message };
    }],
    ["POST", /^\/api\/chat\/([^/]+)\/read$/, async ({ req, params }) => {
      const user = await currentUser(req);
      const friendId = requireNumericParam(params[0], "Companero");
      if (store.markChatThreadRead) return { ok: true, data: await store.markChatThreadRead(user.id, friendId) };
      const changed = await withUserData(user, (data) => {
        data.chats = data.chats || [];
        const readAt = Date.now();
        const updated = [];
        data.chats.forEach((message) => {
          if (message.from === friendId && message.to === 0 && !message.read) {
            message.read = readAt;
            updated.push(message);
          }
        });
        return updated;
      });
      return { ok: true, data: changed };
    }],
  ];

  const server = http.createServer(async (req, res) => {
    const started = Date.now();
    try {
      setBaseHeaders(req, res);
      if (req.method === "OPTIONS") {
        res.statusCode = 204;
        res.end();
        return;
      }

      const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
      const route = routes.find(([method, pattern]) => method === req.method && pattern.test(url.pathname));
      if (!route) throw new HttpError(404, "Ruta no encontrada.");

      const [, pattern, handler] = route;
      const params = url.pathname.match(pattern).slice(1).map(decodeURIComponent);
      const body = await readJsonBody(req);
      const payload = await handler({ req, res, params, body, query: url.searchParams });
      sendJson(req, res, 200, payload);
    } catch (error) {
      const status = error.status || 500;
      const message = status === 500 && process.env.NODE_ENV === "production"
        ? "Error interno."
        : error.message;
      if (status >= 500) console.error(error);
      sendJson(req, res, status, { ok: false, error: { message } });
    } finally {
      const ms = Date.now() - started;
      console.log(`${req.method} ${req.url} ${res.statusCode || 0} ${ms}ms`);
    }
  });
  server.store = store;
  return server;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createBackendServer();
  server.listen(PORT, HOST, () => {
    console.log(`UPI+ backend listo en http://${HOST}:${PORT}/api`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await server.store?.close?.();
      process.exit(0);
    });
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
