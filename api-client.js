// UPI+ backend client. It is intentionally defensive: when the backend is not
// running, the current local-only demo flow still works.
(function () {
  const DEFAULT_BASE = "http://127.0.0.1:8787/api";
  const TOKEN_KEY = "upi_backend_token";
  const BASE_KEY = "upi_api_base";
  const OWNER_KEY = "upi_local_owner_email";
  const PROFILE_IDENTITY_KEYS = new Set(["name", "email", "handle", "initials", "avatarUrl"]);

  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch (err) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (err) {}
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (err) {}
    },
    json(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (err) {
        return fallback;
      }
    },
  };

  function apiBase() {
    return window.UPI_API_BASE || storage.get(BASE_KEY) || DEFAULT_BASE;
  }

  function token() {
    return storage.get(TOKEN_KEY) || "";
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function xhrJson(url, options, headers) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(options.method || "GET", url, true);
      xhr.timeout = options.timeout || 3500;
      Object.entries(headers).forEach(([key, value]) => xhr.setRequestHeader(key, value));
      xhr.onload = () => {
        resolve({
          ok: xhr.status >= 200 && xhr.status < 300,
          status: xhr.status,
          json: async () => {
            try { return xhr.responseText ? JSON.parse(xhr.responseText) : {}; } catch (err) { return {}; }
          },
        });
      };
      xhr.onerror = () => reject(new Error("Backend no disponible."));
      xhr.ontimeout = () => reject(new Error("Backend no respondio a tiempo."));
      xhr.send(options.body == null ? undefined : JSON.stringify(options.body));
    });
  }

  async function request(path, options = {}) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), options.timeout || 3500) : null;
    try {
      const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
      if (options.auth !== false && token()) headers.Authorization = `Bearer ${token()}`;
      const url = `${apiBase()}${path}`;
      const response = typeof XMLHttpRequest === "function"
        ? await xhrJson(url, options, headers)
        : await fetch(url, {
          method: options.method || "GET",
          headers,
          body: options.body == null ? undefined : JSON.stringify(options.body),
          signal: controller?.signal,
        });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok === false) {
        const error = new Error(payload.error?.message || "Backend no disponible.");
        error.status = response.status;
        throw error;
      }
      return payload.data ?? payload;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function rememberSession(session) {
    if (session?.token) storage.set(TOKEN_KEY, session.token);
    return session;
  }

  async function loginOrRegister(email, password) {
    try {
      return rememberSession(await request("/auth/login", {
        method: "POST",
        auth: false,
        body: { email, password },
      }));
    } catch (error) {
      if (error.status !== 401) throw error;
      return rememberSession(await request("/auth/register", {
        method: "POST",
        auth: false,
        body: { email, password, name: email.split("@")[0] },
      }));
    }
  }

  async function googleLogin({ email, name, avatarUrl, idToken }) {
    return rememberSession(await request("/auth/google", {
      method: "POST",
      auth: false,
      body: { email, name, avatarUrl, idToken },
    }));
  }

  function sanitizeLocalProfile(profile) {
    if (!profile || typeof profile !== "object" || Array.isArray(profile)) return null;
    const safe = {};
    Object.entries(profile).forEach(([key, value]) => {
      if (!PROFILE_IDENTITY_KEYS.has(key)) safe[key] = value;
    });
    return Object.keys(safe).length ? safe : null;
  }

  function isDemoProfileIdentity(profile = {}) {
    return (
      profile.name === "Braulio Mendoza" ||
      profile.handle === "@bramen" ||
      normalizeEmail(profile.email) === "bmendoza@ipn.mx"
    );
  }

  function inferredLocalOwnerEmail() {
    const explicitOwner = normalizeEmail(storage.get(OWNER_KEY));
    if (explicitOwner) return explicitOwner;
    const profile = storage.json("horario_profile_v1", null);
    if (!profile || isDemoProfileIdentity(profile)) return "";
    return normalizeEmail(profile.email);
  }

  function canImportLocalData(ownerEmail) {
    const existingOwner = inferredLocalOwnerEmail();
    const nextOwner = normalizeEmail(ownerEmail);
    return !existingOwner || !nextOwner || existingOwner === nextOwner;
  }

  function collectLocalData(ownerEmail) {
    if (!canImportLocalData(ownerEmail)) return {};
    return {
      profile: sanitizeLocalProfile(storage.json("horario_profile_v1", null)),
      subjectState: storage.json("horario_subject_state_v1", null),
      accessibility: storage.json("horario_accessibility_v1", null),
      notes: storage.json("horario_notes_v1", null),
      tasks: storage.json(window.TaskData?.storageKey || "horario_tasks_v2", null),
      attendance: storage.json("horario_attendance_v1", null),
      gradeOverrides: storage.json("horario_grades_v1", null),
      connections: storage.json("horario_connections_v1", null),
      connectionMeta: storage.json("horario_connections_meta_v1", null),
      friendNotes: storage.json("horario_friend_notes_v1", null),
      chats: storage.json("horario_chat_v1", null),
      groups: storage.json("horario_groups_v1", null),
      notificationPrefs: storage.json("horario_notif_prefs_v1", null),
      notificationDismissals: storage.json("horario_notif_dismiss_v1", null),
    };
  }

  async function importLocalData(ownerEmail) {
    if (!token()) return null;
    return request("/me/import-local-data", {
      method: "POST",
      body: { localData: collectLocalData(ownerEmail) },
    });
  }

  function setJson(key, value) {
    if (value == null) return;
    storage.set(key, JSON.stringify(value));
  }

  function applyBootstrap(data) {
    if (!data || typeof data !== "object") return data;
    const ownerEmail = normalizeEmail(data.user?.email || data.profile?.email);
    if (ownerEmail) storage.set(OWNER_KEY, ownerEmail);
    setJson("horario_profile_v1", data.profile);
    setJson("horario_subject_state_v1", data.subjectState);
    setJson("horario_notes_v1", data.notes);
    setJson(window.TaskData?.storageKey || "horario_tasks_v2", data.tasks);
    setJson("horario_attendance_v1", data.attendance);
    setJson("horario_grades_v1", data.gradeOverrides);
    setJson("horario_connections_v1", data.connections);
    setJson("horario_connections_meta_v1", data.connectionMeta);
    setJson("horario_friend_notes_v1", data.friendNotes);
    setJson("horario_chat_v1", data.chats);
    setJson("horario_groups_v1", data.groups);
    setJson("horario_notif_prefs_v1", data.notificationPrefs);
    setJson("horario_notif_dismiss_v1", data.notificationDismissals);
    return data;
  }

  function ignoreNetwork(promise) {
    return promise.catch((err) => {
      console.warn("Backend sync skipped:", err.message);
      return null;
    });
  }

  window.BackendAPI = {
    apiBase,
    request,
    token,
    config: () => request("/config", { auth: false }),
    loginOrRegister,
    googleLogin,
    logout: () => storage.remove(TOKEN_KEY),
    importLocalData,
    collectLocalData,
    applyBootstrap,
    bootstrap: async () => applyBootstrap(await request("/me/bootstrap")),
    updateProfile: (patch) => ignoreNetwork(request("/me/profile", { method: "PATCH", body: patch })),
    updateSettings: (patch) => ignoreNetwork(request("/me/settings", { method: "PATCH", body: patch })),
    updateSubjectProgress: (sid, patch) => ignoreNetwork(request(`/subjects/${encodeURIComponent(sid)}/progress`, { method: "PATCH", body: patch })),
    createTask: (task) => ignoreNetwork(request("/tasks", { method: "POST", body: task })),
    updateTask: (id, patch) => ignoreNetwork(request(`/tasks/${encodeURIComponent(id)}`, { method: "PATCH", body: patch })),
    deleteTask: (id) => ignoreNetwork(request(`/tasks/${encodeURIComponent(id)}`, { method: "DELETE" })),
    createNote: (note) => ignoreNetwork(request("/notes", { method: "POST", body: note })),
    updateNote: (id, patch) => ignoreNetwork(request(`/notes/${encodeURIComponent(id)}`, { method: "PATCH", body: patch })),
    deleteNote: (id) => ignoreNetwork(request(`/notes/${encodeURIComponent(id)}`, { method: "DELETE" })),
    saveAttendance: (sid, entry) => ignoreNetwork(request("/attendance", { method: "POST", body: { sid, ...entry } })),
    deleteAttendance: (sid, date) => ignoreNetwork(request(`/attendance/${encodeURIComponent(sid)}/${encodeURIComponent(date)}`, { method: "DELETE" })),
    updateGrade: (sid, evalId, score) => ignoreNetwork(request(`/grades/${encodeURIComponent(sid)}/${encodeURIComponent(evalId)}`, { method: "PATCH", body: { score } })),
    connectFriend: (friendId) => ignoreNetwork(request(`/connections/${encodeURIComponent(friendId)}`, { method: "POST" })),
    disconnectFriend: (friendId) => ignoreNetwork(request(`/connections/${encodeURIComponent(friendId)}`, { method: "DELETE" })),
    sendChatMessage: (friendId, message) => ignoreNetwork(request(`/chat/${encodeURIComponent(friendId)}`, { method: "POST", body: message })),
    updateChatMessage: (messageId, patch) => ignoreNetwork(request(`/chat/messages/${encodeURIComponent(messageId)}`, { method: "PATCH", body: patch })),
    markChatRead: (friendId) => ignoreNetwork(request(`/chat/${encodeURIComponent(friendId)}/read`, { method: "POST" })),
    saveFriendNote: (friendId, patch) => ignoreNetwork(request(`/friend-notes/${encodeURIComponent(friendId)}`, { method: "PATCH", body: patch })),
    deleteFriendNote: (friendId) => ignoreNetwork(request(`/friend-notes/${encodeURIComponent(friendId)}`, { method: "DELETE" })),
    saveGroup: (group) => ignoreNetwork(request("/groups", { method: "POST", body: group })),
    updateGroup: (groupId, patch) => ignoreNetwork(request(`/groups/${encodeURIComponent(groupId)}`, { method: "PATCH", body: patch })),
    deleteGroup: (groupId) => ignoreNetwork(request(`/groups/${encodeURIComponent(groupId)}`, { method: "DELETE" })),
    updateNotificationPrefs: (prefs) => ignoreNetwork(request("/notifications/preferences", { method: "PATCH", body: prefs })),
    setNotificationDismissals: (ids) => ignoreNetwork(request("/notifications/dismissals", { method: "PUT", body: { ids } })),
    dismissNotification: (id) => ignoreNetwork(request(`/notifications/dismissals/${encodeURIComponent(id)}`, { method: "POST" })),
    restoreNotifications: () => ignoreNetwork(request("/notifications/dismissals", { method: "DELETE" })),
  };
  try { document.documentElement.setAttribute("data-backend-api", "ready"); } catch (err) {}
  try { window.dispatchEvent(new Event("BackendAPIReady")); } catch (err) {}
})();
