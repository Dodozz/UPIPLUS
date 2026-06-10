import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let catalogCache;

const clone = (value) => JSON.parse(JSON.stringify(value));
const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const PROFILE_IDENTITY_KEYS = new Set(["name", "email", "handle", "initials", "avatarUrl"]);

function initialsFromName(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";
}

export function handleFromEmail(email = "") {
  const local = normalizeEmail(email)
    .split("@")[0]
    .replace(/[^a-z0-9._-]/g, "")
    .slice(0, 24);
  return local ? `@${local}` : "@upi";
}

function displayNameForUser(user = {}) {
  const email = normalizeEmail(user.email);
  return String(user.name || email.split("@")[0] || "Usuario UPI+").trim();
}

function academicProfileFields(profile = {}) {
  return Object.fromEntries(
    Object.entries(profile || {}).filter(([key]) => !PROFILE_IDENTITY_KEYS.has(key)),
  );
}

export function isDemoProfileIdentity(profile = {}) {
  const email = normalizeEmail(profile.email);
  return (
    profile.name === "Braulio Mendoza" ||
    profile.handle === "@bramen" ||
    email === "bmendoza@ipn.mx"
  );
}

export function profileIdentityForUser(user = {}, existingProfile = {}) {
  const email = normalizeEmail(user.email || existingProfile.email);
  const existingEmail = normalizeEmail(existingProfile.email);
  const canKeepExisting = existingEmail === email && !isDemoProfileIdentity(existingProfile);
  const name = canKeepExisting && existingProfile.name
    ? String(existingProfile.name).trim()
    : displayNameForUser({ ...user, email });
  const handle = canKeepExisting && existingProfile.handle
    ? String(existingProfile.handle).trim()
    : handleFromEmail(email);

  return {
    name,
    email,
    handle,
    initials: initialsFromName(name),
    avatarUrl: user.avatarUrl || existingProfile.avatarUrl || "",
  };
}

export function shouldRepairProfileIdentity(user = {}, profile = {}) {
  const email = normalizeEmail(user.email);
  if (!email) return false;
  if (normalizeEmail(profile.email) !== email) return true;
  if (!profile.name || !profile.handle || !profile.initials) return true;
  return isDemoProfileIdentity(profile);
}

function dateFromToday(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export async function loadCatalog() {
  if (catalogCache) return clone(catalogCache);

  const source = await readFile(path.join(rootDir, "data.js"), "utf8");
  const sandboxWindow = {};
  const load = new Function("window", `${source}\nreturn window;`);
  const loaded = load(sandboxWindow);

  catalogCache = {
    subjects: loaded.SUBJECTS || {},
    schedule: loaded.SCHED || [],
    days: loaded.DAYS || [],
    daysFull: loaded.DAYS_FULL || [],
    subjectState: loaded.SUBJECT_STATE || {},
    notes: loaded.NOTES || [],
    student: loaded.STUDENT || {},
    friends: loaded.FRIENDS || [],
    buildings: loaded.BUILDINGS || [],
    studyGroups: loaded.STUDY_GROUPS || [],
    chatSeed: loaded.CHAT_SEED || [],
    events: loaded.EVENTS || [],
    attendance: loaded.ATTENDANCE || {},
    absenceLimit: loaded.ABSENCE_LIMIT || 3,
  };

  return clone(catalogCache);
}

export function createTaskSeed() {
  return [
    { id: "t1", title: "Diagrama ER del proyecto", sid: "bases", type: "project", dueDate: dateFromToday(1), status: "doing", priority: "high" },
    { id: "t2", title: "Examen 3er parcial", sid: "conta", type: "exam", dueDate: dateFromToday(7), status: "todo", priority: "high" },
    { id: "t3", title: "Practica de redes", sid: "comunicaciones", type: "task", dueDate: dateFromToday(4), status: "todo", priority: "normal" },
    { id: "t4", title: "Resolver 10 ejercicios cap. 4", sid: "estadistica", type: "task", dueDate: dateFromToday(6), status: "doing", priority: "normal" },
    { id: "t5", title: "Leer articulo metodologico", sid: "metodologia", type: "task", dueDate: dateFromToday(-1), status: "done", priority: "low" },
    { id: "t6", title: "Entrega 3 - sprint", sid: "construccion", type: "project", dueDate: dateFromToday(8), status: "todo", priority: "high" },
    { id: "t7", title: "Repaso compiladores", sid: "teoria", type: "task", dueDate: dateFromToday(5), status: "doing", priority: "normal" },
  ].map((task) => ({
    ...task,
    done: task.status === "done",
    created: Date.now(),
    updated: Date.now(),
  }));
}

export async function createDefaultUserData(user) {
  const catalog = await loadCatalog();

  return {
    profile: {
      ...academicProfileFields(catalog.student),
      ...profileIdentityForUser(user),
    },
    settings: {
      theme: "glacier",
      display: "serif",
      brand: "upiicsa+",
      accessibility: {
        largeText: false,
        reduceTransparency: false,
        reduceMotion: false,
      },
    },
    subjectState: clone(catalog.subjectState),
    notes: clone(catalog.notes),
    tasks: createTaskSeed(),
    attendance: clone(catalog.attendance),
    gradeOverrides: {},
    connections: [],
    connectionMeta: {},
    friendNotes: {},
    chats: clone(catalog.chatSeed),
    groups: clone(catalog.studyGroups),
    notificationPrefs: {
      tasks: true,
      risk: true,
      exams: true,
      attendance: true,
    },
    notificationDismissals: [],
  };
}

export async function createInitialDatabase() {
  return {
    schemaVersion: 1,
    createdAt: new Date().toISOString(),
    users: [],
    accounts: [],
    userData: {},
  };
}
