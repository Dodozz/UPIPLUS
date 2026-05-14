// horario — top-level App: routing, theme/palette/font, sim-time, tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "glacier",
  "palette": "ice",
  "display": "serif",
  "brand": "upiicsa+",
  "loggedIn": true,
  "simDay": "Lun",
  "simHour": 12.5
}/*EDITMODE-END*/;

const { IOSDevice } = window;
const { Icon, TopBar, TabBar, Sheet, Avatar } = window;
const {
  TweaksPanel, useTweaks,
  TweakSection, TweakRadio, TweakSelect, TweakToggle, TweakSlider, TweakButton,
} = window;

function HorarioApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Splash on first load (per page render)
  const [showSplash, setShowSplash] = React.useState(true);
  React.useEffect(() => {
    const id = setTimeout(() => setShowSplash(false), 2150);
    return () => clearTimeout(id);
  }, []);

  // Apply theme / palette / display to root
  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme",   t.theme);
    root.setAttribute("data-palette", t.palette);
    root.setAttribute("data-display", t.display);
  }, [t.theme, t.palette, t.display]);

  // Fit-to-viewport scaling
  const PHONE_W = 402, PHONE_H = 868;
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const fit = () => {
      const margin = 32;
      const sW = (window.innerWidth  - margin) / PHONE_W;
      const sH = (window.innerHeight - margin) / PHONE_H;
      setScale(Math.min(1, sW, sH));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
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

  // SlideLayer — entry and exit are driven by CSS keyframes (layerIn / layerOut).
  // No RAF or local state needed: the animation runs on mount in both cases.
  function SlideLayer({ children, exit }) {
    return <div className={exit ? "layer layer-exit" : "layer"}>{children}</div>;
  }

  // Sheets / overlays
  const [shareOpen, setShareOpen] = React.useState(false);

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
    return note;
  };
  const updateNote = (id, patch) =>
    setNotes(ns => ns.map(n => n.id === id ? { ...n, ...patch, updated: Date.now() } : n));
  const deleteNote = (id) =>
    setNotes(ns => ns.filter(n => n.id !== id));

  // Sim time controls
  const sim = { day: t.simDay, hour: t.simHour };

  // Top-level navigation
  const navigate = (target) => {
    if (target === "home" || target === "subj" || target === "notes" || target === "more") {
      reset(target);
      return;
    }
    if (target === "calc")    push("calc");
    if (target === "map")     push("comingSoon", { kind: "map" });
    if (target === "social")  push("social");
    if (target === "themes")  push("themes");
    if (target === "share")   setShareOpen(true);
    if (target === "tasks")   push("tareas");
    if (target === "week")    push("semana");
    if (target === "stats")   push("calc");
    if (target === "logout")  setTweak("loggedIn", false);
  };

  const openSubject = (sid)  => push("subjDetail", { sid });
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
        onBack={pop}
        onOpenMap={(b) => push("comingSoon", { kind: "map" })}
        onOpenCalc={() => push("calc", { defaultSid: props.sid })}
        onNewNote={() => openNewNote(props.sid)}
        notes={notes}
      />;
    }
    if (screen === "calc")       return <Screens.Calc onBack={pop} defaultSid={props.defaultSid} />;
    if (screen === "comingSoon") return <Screens.ComingSoon onBack={pop} title="Mapa" />;
    if (screen === "social")     return <Screens.Social onBack={pop} sim={sim} />;
    if (screen === "themes")     return <Screens.Themes onBack={pop} theme={t.theme} setTheme={(v) => setTweak("theme", v)} />;
    if (screen === "profile")    return <Screens.Profile onBack={pop} />;
    if (screen === "noteEdit")   return <Screens.NoteEditor id={props.id} notes={notes} updateNote={updateNote} deleteNote={deleteNote} onBack={pop} />;
    if (screen === "tareas")     return <Screens.Tareas onBack={pop} />;
    if (screen === "semana")     return <Screens.Semana onBack={pop} onOpenClass={openClass} sim={sim} />;
    return null;
  };

  // Root tab body
  const rootBody =
    tab === "home"  ? <Screens.Home  sim={sim} onNav={navigate} onOpenClass={openClass} onProfile={openProfile} onShare={() => setShareOpen(true)} /> :
    tab === "subj"  ? <Screens.Subjects onOpenSubject={openSubject} /> :
    tab === "notes" ? <Screens.Notes notes={notes} onOpenNote={openNote} onNew={() => openNewNote()} /> :
                      <Screens.More onGo={navigate} onProfile={openProfile} brand={t.brand} />;

  const dark = t.theme !== "glacier";

  // Logged-out view: show Login filling the device
  if (!t.loggedIn) {
    return (
      <div className="stage">
        <div className="stage-glow" />
        <div style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}>
          <IOSDevice width={PHONE_W} height={PHONE_H} dark={dark}>
            <div className="canvas">
              <Screens.Login brand={t.brand} onSuccess={() => setTweak("loggedIn", true)} />
            </div>
          </IOSDevice>
        </div>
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
              { value: "onyx",    label: "Onyx"  },
            ]}
            onChange={(v) => setTweak("theme", v)}
          />
          <TweakSelect
            label="Paleta de acento"
            value={t.palette}
            options={[
              { value: "ice",    label: "Hielo (default)" },
              { value: "ipn",    label: "Guinda IPN" },
              { value: "forest", label: "Bosque" },
              { value: "violet", label: "Violeta" },
            ]}
            onChange={(v) => setTweak("palette", v)}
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
            onChange={(v) => setTweak("simDay", v)}
          />
          <TweakSlider
            label="Hora"
            value={t.simHour}
            min={8} max={22} step={0.25} unit="h"
            onChange={(v) => setTweak("simHour", v)}
          />
        </TweakSection>

        <TweakSection label="Atajos">
          <TweakButton label="Home"        onClick={() => reset("home")} />
          <TweakButton label="Login"       onClick={() => setTweak("loggedIn", false)} secondary />
          <TweakButton label="Tareas"      onClick={() => { reset("home"); push("tareas"); }} secondary />
          <TweakButton label="Vista semanal" onClick={() => { reset("home"); push("semana"); }} secondary />
          <TweakButton label="Compartir"   onClick={() => setShareOpen(true)} secondary />
        </TweakSection>
      </TweaksPanel>
    );
  }

  return (
    <div className="stage" data-screen-label={top ? top.screen : tab}>
      <div className="stage-glow" />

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

      <div style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}>
        <IOSDevice width={PHONE_W} height={PHONE_H} dark={dark}>
          <div className="canvas">

            {/* Root tab body */}
            {rootBody}

            {/* Stacked screens — each one is a slide-in layer */}
            {stack.map((entry, idx) => (
              <SlideLayer key={entry.key}>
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
              <Screens.ShareSheetContent onClose={() => setShareOpen(false)} />
            </Sheet>
          </div>
        </IOSDevice>
      </div>

      {renderTweaks()}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<HorarioApp />);
