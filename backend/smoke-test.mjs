import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createBackendServer } from "./server.js";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function listen(server) {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  return server.address().port;
}

async function request(base, pathName, options = {}) {
  const response = await fetch(`${base}${pathName}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body == null ? undefined : JSON.stringify(options.body),
  });
  const payload = await response.json();
  if (!response.ok || payload.ok === false) {
    throw new Error(`${options.method || "GET"} ${pathName} failed: ${payload.error?.message || response.status}`);
  }
  return payload.data ?? payload;
}

const tmpDir = await mkdtemp(path.join(os.tmpdir(), "upi-backend-"));
const server = createBackendServer({ storePath: path.join(tmpDir, "db.json") });
const testEmails = [];

try {
  const port = await listen(server);
  const base = `http://127.0.0.1:${port}/api`;
  const email = `test-${Date.now()}@example.com`;
  testEmails.push(email);

  const health = await request(base, "/health");
  assert(health.status === "ok", "health must be ok");

  const config = await request(base, "/config");
  assert(typeof config.googleClientId === "string", "config must expose googleClientId string");

  const catalog = await request(base, "/catalog");
  assert(catalog.subjects && Object.keys(catalog.subjects).length > 0, "catalog must expose subjects");

  const session = await request(base, "/auth/register", {
    method: "POST",
    body: { email, password: "password-seguro", name: "Smoke Test" },
  });
  assert(session.token && session.user.email === email, "register must return token and user");

  const me = await request(base, "/auth/me", { token: session.token });
  assert(me.email === email, "auth/me must return current user");

  const initialBootstrap = await request(base, "/me/bootstrap", { token: session.token });
  assert(initialBootstrap.profile.email === email, "default profile must use registered email");
  assert(initialBootstrap.profile.name === "Smoke Test", "default profile must use registered name");
  assert(initialBootstrap.profile.handle !== "@bramen", "default profile must not keep demo handle");

  const poisonedImport = await request(base, "/me/import-local-data", {
    method: "POST",
    token: session.token,
    body: {
      localData: {
        profile: {
          name: "Braulio Mendoza",
          email: "bmendoza@ipn.mx",
          handle: "@bramen",
          initials: "BM",
          bio: "Smoke bio",
        },
      },
    },
  });
  assert(poisonedImport.profile.email === email, "local import must not overwrite account email");
  assert(poisonedImport.profile.name === "Smoke Test", "local import must not overwrite account name");
  assert(poisonedImport.profile.handle !== "@bramen", "local import must not overwrite account handle");
  assert(poisonedImport.profile.bio === "Smoke bio", "local import may keep non-identity profile fields");

  const task = await request(base, "/tasks", {
    method: "POST",
    token: session.token,
    body: { title: "Smoke task", sid: "bases", status: "todo", priority: "normal" },
  });
  assert(task.id && task.title === "Smoke task", "task creation must work");

  const updatedTask = await request(base, `/tasks/${encodeURIComponent(task.id)}`, {
    method: "PATCH",
    token: session.token,
    body: { status: "done" },
  });
  assert(updatedTask.done === true, "task patch must update done");

  const note = await request(base, "/notes", {
    method: "POST",
    token: session.token,
    body: { title: "Smoke note", sid: "bases", body: "# Test" },
  });
  assert(note.id && note.title === "Smoke note", "note creation must work");

  const attendance = await request(base, "/attendance", {
    method: "POST",
    token: session.token,
    body: { sid: "bases", date: "2026-05-26", status: "late", reason: "Smoke" },
  });
  assert(attendance.sid === "bases" && attendance.status === "late", "attendance upsert must work");

  const grade = await request(base, "/grades/bases/p1", {
    method: "PATCH",
    token: session.token,
    body: { score: 9.4 },
  });
  assert(grade.p1 === 9.4, "grade override must work");

  const connections = await request(base, "/connections/1", {
    method: "POST",
    token: session.token,
  });
  assert(connections.ids.includes(1), "friend connection must be stored");

  const message = await request(base, "/chat/1", {
    method: "POST",
    token: session.token,
    body: { text: "Smoke chat" },
  });
  assert(message.text === "Smoke chat" && message.to === 1, "chat send must work");

  const patchedMessage = await request(base, `/chat/messages/${encodeURIComponent(message.id)}`, {
    method: "PATCH",
    token: session.token,
    body: { reactions: { ok: [0] } },
  });
  assert(Array.isArray(patchedMessage.reactions.ok), "chat patch must update reactions");

  const readMessages = await request(base, "/chat/1/read", {
    method: "POST",
    token: session.token,
  });
  assert(Array.isArray(readMessages), "chat read marker must return changed messages");

  const friendNote = await request(base, "/friend-notes/1", {
    method: "PATCH",
    token: session.token,
    body: { note: "Smoke friend note", tags: ["fav"] },
  });
  assert(friendNote.note === "Smoke friend note" && friendNote.tags.includes("fav"), "friend notes must persist");

  const group = await request(base, "/groups", {
    method: "POST",
    token: session.token,
    body: { name: "Smoke group", sid: "bases", members: [1, 2] },
  });
  assert(group.id && group.name === "Smoke group" && group.members.length === 2, "group creation must work");

  const updatedGroup = await request(base, `/groups/${encodeURIComponent(group.id)}`, {
    method: "PATCH",
    token: session.token,
    body: { name: "Smoke group updated" },
  });
  assert(updatedGroup.name === "Smoke group updated", "group patch must work");

  const prefs = await request(base, "/notifications/preferences", {
    method: "PATCH",
    token: session.token,
    body: { tasks: false, exams: true },
  });
  assert(prefs.tasks === false && prefs.exams === true, "notification preferences must persist");

  const dismissals = await request(base, "/notifications/dismissals/task-smoke", {
    method: "POST",
    token: session.token,
  });
  assert(dismissals.includes("task-smoke"), "notification dismissal must persist");

  const replacedDismissals = await request(base, "/notifications/dismissals", {
    method: "PUT",
    token: session.token,
    body: { ids: ["a", "b"] },
  });
  assert(replacedDismissals.length === 2 && replacedDismissals.includes("a"), "notification dismissal replacement must work");

  const clearedDismissals = await request(base, "/notifications/dismissals", {
    method: "DELETE",
    token: session.token,
  });
  assert(Array.isArray(clearedDismissals) && clearedDismissals.length === 0, "notification dismissal clearing must work");

  const googleEmail = `google-${Date.now()}@gmail.com`;
  testEmails.push(googleEmail);
  const google = await request(base, "/auth/google", {
    method: "POST",
    body: { email: googleEmail, name: "Google User" },
  });
  assert(google.token && google.user.email.includes("@gmail.com"), "google auth dev endpoint must work");
  const googleBootstrap = await request(base, "/me/bootstrap", { token: google.token });
  assert(googleBootstrap.profile.email === googleEmail, "google profile must use google email");
  assert(googleBootstrap.profile.name === "Google User", "google profile must use google name");
  assert(googleBootstrap.profile.handle !== "@bramen", "google profile must not keep demo handle");

  const bootstrap = await request(base, "/me/bootstrap", { token: session.token });
  assert(Array.isArray(bootstrap.tasks) && Array.isArray(bootstrap.notes), "bootstrap must include user app data");

  console.log("Backend smoke test OK");
} finally {
  if (server.store?.kind === "postgres" && server.store?.pool && testEmails.length) {
    await server.store.pool.query("DELETE FROM users WHERE email = ANY($1::text[])", [testEmails]);
  }
  await new Promise((resolve) => server.close(resolve));
  await server.store?.close?.();
  await rm(tmpDir, { recursive: true, force: true });
}
