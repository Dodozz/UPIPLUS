// horario — top-level App: routing, theme/font, sim-time, tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "glacier",
  "display": "serif",
  "brand": "upiicsa+",
  "loggedIn": false,
  "simDay": "Lun",
  "simHour": 12.5,
  "autoSync": true
}/*EDITMODE-END*/;

const DAY_SHORTS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
function realtimeFromNow() {
  const d = new Date();
  const day = DAY_SHORTS[d.getDay()];
  const hour = d.getHours() + d.getMinutes() / 60;
  return { day, hour };
}

const { Icon, TopBar, TabBar, Sheet, Avatar } = window;
const {
  TweaksPanel, useTweaks,
  TweakSection, TweakRadio, TweakSelect, TweakToggle, TweakSlider, TweakButton,
} = window;

const PROFILE_STORAGE_KEY = "horario_profile_v1";
const SUBJECT_STATE_STORAGE_KEY = "horario_subject_state_v1";
const ACCESSIBILITY_STORAGE_KEY = "horario_accessibility_v1";
const LOCAL_OWNER_STORAGE_KEY = "upi_local_owner_email";
const DEFAULT_STUDENT_PROFILE = { ...(window.STUDENT || {}) };
const PROFILE_IDENTITY_KEYS = new Set(["name", "email", "handle", "initials", "avatarUrl"]);

const ACCESSIBILITY_DEFAULTS = {
  largeText: false,
  reduceTransparency: false,
  reduceMotion: false,
};

function readJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (err) {
    return fallback;
  }
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function initialsFromName(name = "") {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U";
}

function handleFromEmail(email = "") {
  const local = normalizeEmail(email)
    .split("@")[0]
    .replace(/[^a-z0-9._-]/g, "")
    .slice(0, 24);
  return local ? `@${local}` : "@upi";
}

function isDemoProfileIdentity(profile = {}) {
  return (
    profile.name === "Braulio Mendoza" ||
    profile.handle === "@bramen" ||
    normalizeEmail(profile.email) === "bmendoza@ipn.mx"
  );
}

function stripProfileIdentity(profile = {}) {
  const safe = {};
  Object.entries(profile || {}).forEach(([key, value]) => {
    if (!PROFILE_IDENTITY_KEYS.has(key)) safe[key] = value;
  });
  return safe;
}

function sanitizeStoredProfile(profile) {
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) return {};
  return isDemoProfileIdentity(profile) ? stripProfileIdentity(profile) : profile;
}

function profileIdentityFromSession(session = {}, remoteProfile = {}) {
  const user = session.user || {};
  const email = normalizeEmail(user.email || session.email || remoteProfile.email);
  const remoteEmail = normalizeEmail(remoteProfile.email);
  const canKeepRemote = remoteEmail === email && !isDemoProfileIdentity(remoteProfile);
  const fallbackName = email.split("@")[0] || "Usuario UPI+";
  const name = canKeepRemote && remoteProfile.name
    ? String(remoteProfile.name).trim()
    : String(user.name || session.name || fallbackName).trim();
  const handle = canKeepRemote && remoteProfile.handle
    ? String(remoteProfile.handle).trim()
    : handleFromEmail(email);

  return {
    name,
    email,
    handle,
    initials: initialsFromName(name),
    avatarUrl: user.avatarUrl || session.avatarUrl || remoteProfile.avatarUrl || "",
  };
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`app-toast app-toast-${toast.type || "info"}`}>
      <span>{toast.message}</span>
    </div>
  );
}

function QuickCreateSheet({ onClose, onNote, onTask, onShare, onCalc }) {
  const { Icon } = window;
  const items = [
    { id: "note", icon: Icon.pen, hue: "var(--accent)", title: "Nueva nota", desc: "Apuntes con formato", onClick: onNote },
    { id: "task", icon: Icon.flag, hue: "#f59e0b", title: "Nueva tarea", desc: "Pendiente con fecha", onClick: onTask },
    { id: "calc", icon: Icon.zap, hue: "#a855f7", title: "Simulador", desc: "Calcula tu nota final", onClick: onCalc },
    { id: "share", icon: Icon.share, hue: "#10b981", title: "Compartir horario", desc: "Link y QR", onClick: onShare },
  ];
  return (
    <div style={{ padding: "0 20px 22px" }}>
      <p style={{ fontSize: 12.5, color: "var(--text-3)", marginBottom: 14 }}>
        Acciones rápidas. Toca una para empezar.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {items.map(it => {
          const IconC = it.icon;
          return (
            <button
              key={it.id}
              className="card"
              onClick={it.onClick}
              style={{
                padding: 14, textAlign: "left",
                display: "flex", flexDirection: "column", gap: 8,
                minHeight: 110, cursor: "pointer",
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: it.hue, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: `0 6px 14px ${it.hue}40`,
              }}>
                <IconC size={17} stroke={2} />
              </div>
              <h5 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.015em", color: "var(--text)" }}>{it.title}</h5>
              <p style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.4 }}>{it.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Keep layer identity stable across parent re-renders. Note editing updates
// HorarioApp on each keystroke, so defining this inside HorarioApp remounts it
// and replays the slide animation while the user types.
function SlideLayer({ children, exit, inactive }) {
  const inertProps = inactive || exit ? { "aria-hidden": "true", inert: "" } : {};
  return <div className={exit ? "layer layer-exit" : "layer"} {...inertProps}>{children}</div>;
}

function HorarioApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [profile, setProfile] = React.useState(() => ({
    ...DEFAULT_STUDENT_PROFILE,
    ...sanitizeStoredProfile(readJSON(PROFILE_STORAGE_KEY, {})),
  }));
  const [subjectState, setSubjectState] = React.useState(() => {
    // Deep merge per subject so newer seed fields (e.g. evaluations[]) survive
    // when localStorage holds an older shape that lacks them.
    const stored = readJSON(SUBJECT_STATE_STORAGE_KEY, {});
    const merged = {};
    Object.keys(window.SUBJECT_STATE).forEach(sid => {
      merged[sid] = { ...window.SUBJECT_STATE[sid], ...(stored[sid] || {}) };
    });
    return merged;
  });
  const [accessibility, setAccessibility] = React.useState(() => ({
    ...ACCESSIBILITY_DEFAULTS,
    ...readJSON(ACCESSIBILITY_STORAGE_KEY, {}),
  }));
  const [toast, setToast] = React.useState(null);
  const toastTimer = React.useRef(null);

  const notify = React.useCallback((message, type = "info") => {
    clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  React.useEffect(() => () => clearTimeout(toastTimer.current), []);

  // Splash on first load (per page render)
  const [showSplash, setShowSplash] = React.useState(true);
  React.useEffect(() => {
    const id = setTimeout(() => setShowSplash(false), 2150);
    return () => clearTimeout(id);
  }, []);

  // Apply theme / display to root
  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme",   t.theme);
    root.setAttribute("data-display", t.display);
  }, [t.theme, t.display]);

  React.useEffect(() => {
    window.STUDENT = profile;
    if (!t.loggedIn) return;
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (err) {}
  }, [profile, t.loggedIn]);

  React.useEffect(() => {
    window.SUBJECT_STATE = subjectState;
    try {
      localStorage.setItem(SUBJECT_STATE_STORAGE_KEY, JSON.stringify(subjectState));
    } catch (err) {}
  }, [subjectState]);

  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-large-text", accessibility.largeText ? "1" : "0");
    root.setAttribute("data-reduce-transparency", accessibility.reduceTransparency ? "1" : "0");
    root.setAttribute("data-reduce-motion", accessibility.reduceMotion ? "1" : "0");
    try {
      localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(accessibility));
    } catch (err) {}
  }, [accessibility]);

  const updateSubjectState = React.useCallback((sid, patch) => {
    setSubjectState(prev => ({
      ...prev,
      [sid]: {
        ...prev[sid],
        ...patch,
      },
    }));
    window.BackendAPI?.updateSubjectProgress?.(sid, patch);
  }, []);

  // Routing
  const [tab,   setTab]   = React.useState("home");
  const [stack, setStack] = React.useState([]); // {screen, props, key}
  const top = stack[stack.length - 1];

  // Slide-transition state: track the one layer that is leaving.
  const [exiting, setExiting] = React.useState(null);
  const push = (screen, props = {}) =>
    setStack(s => [...s, { screen, props, key: Date.now() + Math.random() }]);
  const pop  = () => {
    if (!stack.length || exiting) return;
    const leaving = stack[stack.length - 1];
    setExiting(leaving);
    setStack(s => s.slice(0, -1));
    setTimeout(() => {
      setExiting(null);
    }, 360);
  };
  const reset = (toTab) => { setTab(toTab); setStack([]); setExiting(null); };

  // Sheets / overlays
  const [shareOpen, setShareOpen] = React.useState(false);
  const [quickOpen, setQuickOpen] = React.useState(false);
  const [logoutOpen, setLogoutOpen] = React.useState(false);
  const [resetOpen, setResetOpen] = React.useState(false);

  // Notes state
  const [notes, setNotes] = React.useState(() => {
    try {
      const saved = localStorage.getItem("horario_notes_v1");
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) return parsed;
    } catch (err) {}
    return (window.NOTES || []).map(n => ({ ...n }));
  });
  React.useEffect(() => {
    try {
      localStorage.setItem("horario_notes_v1", JSON.stringify(notes));
    } catch (err) {}
    window.NOTES = notes;
  }, [notes]);

  const makeNote = (sid = "bases") => {
    const now = Date.now();
    const subject = window.subj(sid);
    return {
      id: `n${now}`,
      title: "Nueva nota",
      sid,
      type: "apunte",
      pinned: false,
      body: `# Nueva nota\n\nApuntes de ${subject.short}.`,
      created: now,
      updated: now,
    };
  };
  const createNote = (sid) => {
    const note = makeNote(sid || Object.keys(window.SUBJECTS)[0]);
    setNotes(ns => [note, ...ns]);
    window.BackendAPI?.createNote?.(note);
    return note;
  };
  const updateNote = (id, patch) =>
    setNotes(ns => ns.map(n => {
      if (n.id !== id) return n;
      const next = { ...n, ...patch, updated: Date.now() };
      window.BackendAPI?.updateNote?.(id, next);
      return next;
    }));
  const deleteNote = (id) => {
    window.BackendAPI?.deleteNote?.(id);
    setNotes(ns => ns.filter(n => n.id !== id));
  };

  React.useEffect(() => {
    if (!t.loggedIn) return;
    window.BackendAPI?.updateSettings?.({
      theme: t.theme,
      display: t.display,
      brand: t.brand,
      accessibility,
    });
  }, [t.loggedIn, t.theme, t.display, t.brand, accessibility]);

  // Sim time controls — auto-sync to real clock when t.autoSync is on.
  React.useEffect(() => {
    if (!t.autoSync) return;
    const apply = () => {
      const { day, hour } = realtimeFromNow();
      setTweak({ simDay: day, simHour: +hour.toFixed(2) });
    };
    apply();
    const id = setInterval(apply, 60_000);
    return () => clearInterval(id);
  }, [t.autoSync, setTweak]);

  const sim = { day: t.simDay, hour: t.simHour, autoSync: t.autoSync };
  const setSim = (day, hour) => {
    if (t.autoSync) setTweak("autoSync", false);
    if (day  !== undefined) setTweak("simDay", day);
    if (hour !== undefined) setTweak("simHour", hour);
  };

  // Top-level navigation
  const ROOT_TABS = ["home", "tasks", "subj", "social", "more"];
  const navigate = (target) => {
    if (ROOT_TABS.includes(target)) {
      reset(target);
      return;
    }
    if (target === "calc")          push("calc");
    if (target === "calendar")      push("calendar");
    if (target === "attendance")    push("attendance");
    if (target === "grades")        push("grades");
    if (target === "map")           push("map", { highlight: "CI" });
    if (target === "notes")         push("notes");
    if (target === "themes")        push("themes");
    if (target === "share")         setShareOpen(true);
    if (target === "week")          push("semana");
    if (target === "stats")         push("calc");
    if (target === "notifications") push("notifications");
    if (target === "achievements")  push("achievements");
    if (target === "reset")         setResetOpen(true);
    if (target === "logout")        setLogoutOpen(true);
  };

  const handleLoginSuccess = React.useCallback(async (session) => {
    let remote = null;
    if (session?.backend && window.BackendAPI?.bootstrap) {
      try {
        remote = await window.BackendAPI.bootstrap();
      } catch (err) {
        console.warn("Backend bootstrap fallback:", err.message);
      }
    }

    const sessionIdentity = profileIdentityFromSession(session, remote?.profile || {});
    if (remote?.profile) {
      setProfile(prev => ({ ...prev, ...remote.profile, ...sessionIdentity }));
    } else if (session?.email || session?.user) {
      setProfile(prev => ({ ...prev, ...sessionIdentity }));
    }
    if (session?.backend && sessionIdentity.email) {
      window.BackendAPI?.updateProfile?.(sessionIdentity);
    }

    if (remote?.subjectState) {
      setSubjectState(prev => {
        const merged = { ...prev };
        Object.keys(remote.subjectState).forEach(sid => {
          merged[sid] = { ...(prev[sid] || {}), ...(remote.subjectState[sid] || {}) };
        });
        return merged;
      });
    }

    if (remote?.settings?.accessibility) {
      setAccessibility(prev => ({ ...prev, ...remote.settings.accessibility }));
    }

    if (remote?.settings) {
      const tweakPatch = {};
      ["theme", "display", "brand"].forEach(key => {
        if (remote.settings[key] !== undefined) tweakPatch[key] = remote.settings[key];
      });
      if (Object.keys(tweakPatch).length) setTweak(tweakPatch);
    }

    if (Array.isArray(remote?.notes)) setNotes(remote.notes);

    setTweak("loggedIn", true);
    notify(session?.provider === "google" ? "Sesion con Google iniciada" : "Sesion iniciada", "success");
  }, [notify, setTweak]);

  const doLogout = () => {
    setLogoutOpen(false);
    window.BackendAPI?.logout?.();
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch (err) {}
    setProfile({ ...DEFAULT_STUDENT_PROFILE });
    setTweak("loggedIn", false);
    notify("Sesión cerrada", "info");
  };

  const doReset = () => {
    try {
      [
        PROFILE_STORAGE_KEY, SUBJECT_STATE_STORAGE_KEY, ACCESSIBILITY_STORAGE_KEY,
        "horario_notes_v1", "horario_tasks_v2", "horario_connections_v1", "horario_notif_dismiss_v1",
        "horario_attendance_v1", "horario_grades_v1", "horario_friend_notes_v1", "horario_chat_v1",
        "horario_groups_v1", "horario_notif_prefs_v1", LOCAL_OWNER_STORAGE_KEY,
      ].forEach(k => localStorage.removeItem(k));
    } catch (err) {}
    setResetOpen(false);
    setTimeout(() => location.reload(), 400);
    notify("Restaurando demo…", "info");
  };

  const openSubject = (sid, initialTab)  => push("subjDetail", { sid, initialTab });
  const openClass   = (c)    => push("subjDetail", { sid: c.sid });
  const openProfile = ()     => push("profile");
  const openNote    = (id)   => push("noteEdit", { id });
  const openNewNote = (sid)  => {
    const note = createNote(sid);
    push("noteEdit", { id: note.id });
  };

  const Screens = window.Screens;
  if (!Screens) return null;

  // Render a screen from a stack entry
  const renderEntry = (entry) => {
    if (!entry) return null;
    const { screen, props } = entry;
    if (screen === "subjDetail") {
      return <Screens.SubjectDetail
        sid={props.sid}
        initialTab={props.initialTab}
        onBack={pop}
        onOpenMap={(b) => push("map", { highlight: b || "CI" })}
        onOpenCalc={() => push("calc", { defaultSid: props.sid })}
        onNewNote={() => openNewNote(props.sid)}
        updateSubjectState={updateSubjectState}
        notify={notify}
        notes={notes}
      />;
    }
    if (screen === "calc")       return <Screens.Calc onBack={pop} defaultSid={props.defaultSid} updateSubjectState={updateSubjectState} notify={notify} />;
    if (screen === "calendar")   return <Screens.Calendar onBack={pop} onOpenSubject={openSubject} notify={notify} />;
    if (screen === "attendance") return <Screens.Attendance onBack={pop} onOpenSubject={openSubject} notify={notify} />;
    if (screen === "grades")     return <Screens.Grades onBack={pop} onOpenSubject={openSubject} onOpenCalc={(sid) => push("calc", { defaultSid: sid })} notify={notify} />;
    if (screen === "map")        return <Screens.Map onBack={pop} highlight={props.highlight} onOpenClass={openClass} notify={notify} />;
    if (screen === "comingSoon") return <Screens.ComingSoon onBack={pop} title={props.title || "Próximamente"} notify={notify} />;
    if (screen === "social")     return <Screens.Social onBack={pop} sim={sim} notify={notify} />;
    if (screen === "themes")     return <Screens.Themes
      onBack={pop}
      theme={t.theme}
      setTheme={(v) => setTweak("theme", v)}
      accessibility={accessibility}
      setAccessibility={setAccessibility}
      notify={notify}
    />;
    if (screen === "profile")    return <Screens.Profile
      onBack={pop}
      profile={profile}
      onSaveProfile={(next) => {
        setProfile(next);
        window.BackendAPI?.updateProfile?.(next);
        notify("Perfil actualizado", "success");
      }}
      onOpenSettings={() => push("themes")}
      onOpenAchievements={() => push("achievements")}
      onOpenNotifications={() => push("notifications")}
      onOpenNotes={() => push("notes")}
      notify={notify}
    />;
    if (screen === "notifications") return <Screens.Notifications
      onBack={pop}
      notify={notify}
      onOpenSubject={(sid, t) => push("subjDetail", { sid, initialTab: t })}
      onOpenTasks={() => { reset("tasks"); }}
    />;
    if (screen === "achievements") return <Screens.Achievements onBack={pop} notify={notify} />;
    if (screen === "notes")      return <Screens.Notes notes={notes} onOpenNote={openNote} onNew={() => openNewNote()} onBack={pop} />;
    if (screen === "noteEdit")   return <Screens.NoteEditor id={props.id} notes={notes} updateNote={updateNote} deleteNote={deleteNote} onBack={pop} />;
    if (screen === "semana")     return <Screens.Semana onBack={pop} onOpenClass={openClass} sim={sim} />;
    return null;
  };

  // Root tab body
  const rootBody =
    tab === "home"   ? <Screens.Home   sim={sim} onNav={navigate} onOpenClass={openClass} onOpenSubject={openSubject} onProfile={openProfile} onShare={() => setShareOpen(true)} onQuickCreate={() => setQuickOpen(true)} onToggleAutoSync={() => { setTweak("autoSync", !t.autoSync); notify(t.autoSync ? "Modo simulación" : "Hora real activada", t.autoSync ? "info" : "success"); }} /> :
    tab === "tasks"  ? <Screens.Tareas notify={notify} /> :
    tab === "subj"   ? <Screens.Subjects onOpenSubject={openSubject} /> :
    tab === "social" ? <Screens.Social sim={sim} notify={notify} /> :
                       <Screens.More onGo={navigate} onProfile={openProfile} brand={t.brand} />;

  const dark = t.theme !== "glacier";

  // Logged-out view: show Login filling the device
  if (!t.loggedIn) {
    return (
      <div className="app-root">
        <div className="canvas">
          <Screens.Login
            brand={t.brand}
            notify={notify}
            onSuccess={handleLoginSuccess}
          />
        </div>
        <Toast toast={toast} />
        {renderTweaks()}
      </div>
    );
  }

  function renderTweaks() {
    return (
      <TweaksPanel title="Tweaks">
        <TweakSection label="Apariencia">
          <TweakRadio
            label="Tema"
            value={t.theme}
            options={[
              { value: "glacier", label: "Claro" },
              { value: "dark",    label: "Dark"  },
            ]}
            onChange={(v) => setTweak("theme", v)}
          />

          <TweakSelect
            label="Fuente display"
            value={t.display}
            options={[
              { value: "serif", label: "Instrument Serif (editorial)" },
              { value: "sans",  label: "Geist Black (técnico)" },
              { value: "mono",  label: "Geist Mono (terminal)" },
            ]}
            onChange={(v) => setTweak("display", v)}
          />
        </TweakSection>

        <TweakSection label="Marca">
          <TweakSelect
            label="Nombre"
            value={t.brand}
            options={[
              { value: "upiicsa+", label: "UPIICSA+ (default)" },
              { value: "orbita",   label: "órbita" },
              { value: "tempo",    label: "tempo" },
              { value: "claro",    label: "claro" },
              { value: "horario",  label: "horario" },
            ]}
            onChange={(v) => setTweak("brand", v)}
          />
        </TweakSection>

        <TweakSection label="Estado de sesión">
          <TweakToggle
            label="Logueado"
            value={t.loggedIn}
            onChange={(v) => setTweak("loggedIn", v)}
          />
        </TweakSection>

        <TweakSection label="Simulación (Home)">
          <TweakToggle
            label="Hora real (auto)"
            value={t.autoSync}
            onChange={(v) => setTweak("autoSync", v)}
          />
          <TweakSelect
            label="Día"
            value={t.simDay}
            options={[
              { value: "Lun", label: "Lunes" },
              { value: "Mar", label: "Martes" },
              { value: "Mié", label: "Miércoles" },
              { value: "Jue", label: "Jueves" },
              { value: "Vie", label: "Viernes" },
            ]}
            onChange={(v) => { setTweak("autoSync", false); setTweak("simDay", v); }}
          />
          <TweakSlider
            label="Hora"
            value={t.simHour}
            min={8} max={22} step={0.25} unit="h"
            onChange={(v) => { setTweak("autoSync", false); setTweak("simHour", v); }}
          />
        </TweakSection>

        <TweakSection label="Atajos">
          <TweakButton label="Home"        onClick={() => reset("home")} />
          <TweakButton label="Login"       onClick={() => setTweak("loggedIn", false)} secondary />
          <TweakButton label="Tareas"      onClick={() => reset("tasks")} secondary />
          <TweakButton label="Vista semanal" onClick={() => { reset("home"); push("semana"); }} secondary />
          <TweakButton label="Compartir"   onClick={() => setShareOpen(true)} secondary />
        </TweakSection>
      </TweaksPanel>
    );
  }

  return (
    <div className="app-root" data-screen-label={top ? top.screen : tab}>

      {/* Splash on initial load */}
      {showSplash && (
        <div className="splash">
          <div className="splash-mark">
            <window.BrandMark size={64} color="var(--accent)" animate />
          </div>
          <div className="splash-word">
            <window.Wordmark brand={t.brand} size={42} />
          </div>
        </div>
      )}

      <div className="canvas">

        {/* Root tab body */}
        <div className="root-layer" {...(top || exiting ? { "aria-hidden": "true", inert: "" } : {})}>
          {rootBody}
        </div>

        {/* Stacked screens — each one is a slide-in layer */}
        {stack.map((entry, idx) => (
          <SlideLayer key={entry.key} inactive={idx !== stack.length - 1 || !!exiting}>
            {renderEntry(entry)}
          </SlideLayer>
        ))}

        {/* Exiting screen (slide-out) */}
        {exiting && (
          <SlideLayer key={`${exiting.key}-exit`} exit>
            {renderEntry(exiting)}
          </SlideLayer>
        )}

        {/* Bottom tab bar only on root screens */}
        {!top && !exiting && (
          <TabBar active={tab} onChange={(id) => reset(id)} />
        )}

        {/* Share sheet */}
        <Sheet open={shareOpen} onClose={() => setShareOpen(false)}>
          <Screens.ShareSheetContent onClose={() => setShareOpen(false)} notify={notify} />
        </Sheet>

        {/* Quick create sheet */}
        <Sheet open={quickOpen} onClose={() => setQuickOpen(false)} title="Crear">
          <QuickCreateSheet
            onClose={() => setQuickOpen(false)}
            onNote={() => {
              setQuickOpen(false);
              openNewNote();
            }}
            onTask={() => {
              setQuickOpen(false);
              reset("tasks");
              notify("Toca + para crear la tarea", "info");
            }}
            onShare={() => {
              setQuickOpen(false);
              setShareOpen(true);
            }}
            onCalc={() => {
              setQuickOpen(false);
              push("calc");
            }}
          />
        </Sheet>

        {/* Logout confirmation sheet */}
        <Sheet open={logoutOpen} onClose={() => setLogoutOpen(false)} title="¿Cerrar sesión?">
          <div style={{ padding: "0 22px 22px" }}>
            <p style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.5, marginBottom: 16 }}>
              Tu progreso (calificaciones, asistencia, tareas y notas) se queda guardado en este dispositivo. Vuelve a entrar con tu correo cuando quieras.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 10 }}>
              <button className="btn" onClick={() => setLogoutOpen(false)} style={{ height: 46 }}>Cancelar</button>
              <button
                className="btn btn-primary"
                onClick={doLogout}
                style={{ height: 46, background: "var(--danger)", color: "#fff" }}
              >
                <Icon.x size={14} stroke={2.4} /> Cerrar sesión
              </button>
            </div>
          </div>
        </Sheet>

        {/* Reset demo sheet */}
        <Sheet open={resetOpen} onClose={() => setResetOpen(false)} title="Restaurar datos demo">
          <div style={{ padding: "0 22px 22px" }}>
            <p style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.5, marginBottom: 12 }}>
              Esto borra todo lo guardado en este dispositivo y restablece los valores iniciales:
            </p>
            <div className="card" style={{ padding: 12, marginBottom: 16 }}>
              <ul style={{ paddingLeft: 18, margin: 0, fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.7 }}>
                <li>Calificaciones y asistencia</li>
                <li>Tareas y conexiones</li>
                <li>Notas creadas</li>
                <li>Perfil y preferencias</li>
              </ul>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 10 }}>
              <button className="btn" onClick={() => setResetOpen(false)} style={{ height: 46 }}>Cancelar</button>
              <button
                className="btn btn-primary"
                onClick={doReset}
                style={{ height: 46, background: "var(--danger)", color: "#fff" }}
              >
                <Icon.reload size={14} stroke={2.4} /> Restaurar
              </button>
            </div>
          </div>
        </Sheet>

        <Toast toast={toast} />
      </div>

      {renderTweaks()}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<HorarioApp />);
