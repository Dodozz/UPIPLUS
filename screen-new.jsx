// horario — Screens: Login, Tareas, Semana, ComingSoon

const { Icon, Avatar, TopBar, Segmented, Wordmark, BrandMark, GradeBar, Sheet } = window;

// ──────────────────────────────────────────────────────────────
// LOGIN — Apple-like, 2 steps
// ──────────────────────────────────────────────────────────────
function LoginScreen({ onSuccess, brand }) {
  const [step, setStep] = React.useState(1); // 1 email · 2 password
  const [email, setEmail] = React.useState("bmendoza@ipn.mx");
  const [pwd, setPwd]     = React.useState("");

  return (
    <div className="screen" style={{ paddingTop: 64 }}>
      <div className="screen-body hs" style={{
        padding: "32px 26px 32px",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>

        {/* Top — brand */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <BrandMark size={36} />
          <h1 className="wordmark" style={{ fontSize: 40, marginTop: 22, lineHeight: 1 }}>
            {(window.BRANDS[brand] || window.BRANDS.orbita).name}
          </h1>
          <p style={{ fontSize: 14, color: "var(--text-3)", marginTop: 8 }}>
            {step === 1 ? "Inicia con tu correo IPN." : "Bienvenido de vuelta."}
          </p>
        </div>

        {/* Middle — form */}
        <div style={{ marginTop: 28 }}>
          {step === 1 ? (
            <>
              <label className="eyebrow" style={{ display: "block", marginBottom: 6 }}>CORREO</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu_correo@ipn.mx"
                style={inputStyle}
                autoFocus
              />
              <button
                onClick={() => setStep(2)}
                className="btn btn-primary"
                style={{ width: "100%", height: 50, marginTop: 18, borderRadius: 14, fontSize: 15 }}
              >
                Continuar
                <Icon.arrowR size={15} />
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                fontSize: 12.5, color: "var(--text-3)", marginBottom: 14,
              }}>
                <Icon.chevL size={13} /> {email}
              </button>
              <label className="eyebrow" style={{ display: "block", marginBottom: 6 }}>CONTRASEÑA</label>
              <input
                type="password"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                placeholder="••••••••"
                style={inputStyle}
                autoFocus
              />
              <button
                onClick={onSuccess}
                className="btn btn-primary"
                style={{ width: "100%", height: 50, marginTop: 18, borderRadius: 14, fontSize: 15 }}
              >
                Entrar
              </button>
              <button style={{
                width: "100%", marginTop: 12, fontSize: 13, color: "var(--text-3)",
              }}>
                ¿Olvidaste tu contraseña?
              </button>
            </>
          )}
        </div>

        {/* Bottom — alternates */}
        <div style={{ marginTop: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, background: "var(--hairline)" }} />
            <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.06em" }}>O CON</span>
            <div style={{ flex: 1, height: 1, background: "var(--hairline)" }} />
          </div>
          <button className="btn" style={{ width: "100%", height: 46, borderRadius: 14 }}>
            <span style={{ display: "inline-flex", width: 18, height: 18, alignItems: "center", justifyContent: "center" }}>
              {/* Generic SAES-IPN logo placeholder */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
            </span>
            SAES IPN
          </button>
          <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-3)", marginTop: 22, lineHeight: 1.5 }}>
            Al continuar aceptas los <a style={{ color: "var(--text-2)", textDecoration: "underline" }}>Términos</a>
            {" "}y la <a style={{ color: "var(--text-2)", textDecoration: "underline" }}>Privacidad</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "14px 16px",
  background: "var(--surface-2)", border: ".5px solid var(--hairline)",
  borderRadius: 14, fontSize: 15, color: "var(--text)", outline: "none",
  fontFamily: "'Geist', system-ui, sans-serif",
};

// ──────────────────────────────────────────────────────────────
// TAREAS — list + kanban
// ──────────────────────────────────────────────────────────────
const SEED_TASKS = [
  { id:"t1", title:"Diagrama ER del proyecto",       sid:"bases",         type:"project", due:"Vie 16",  done:false, status:"doing" },
  { id:"t2", title:"Examen 3er parcial",             sid:"conta",         type:"exam",    due:"Jue 22",  done:false, status:"todo" },
  { id:"t3", title:"Práctica de redes",              sid:"comunicaciones",type:"task",    due:"Lun 18",  done:false, status:"todo" },
  { id:"t4", title:"Resolver 10 ejercicios cap. 4",  sid:"estadistica",   type:"task",    due:"Mié 20",  done:false, status:"doing" },
  { id:"t5", title:"Leer artículo metodológico",     sid:"metodologia",   type:"task",    due:"Vie 16",  done:true,  status:"done" },
  { id:"t6", title:"Entrega 3 — sprint",             sid:"construccion",  type:"project", due:"Jue 22",  done:false, status:"todo" },
  { id:"t7", title:"Repaso compiladores",            sid:"teoria",        type:"task",    due:"Mar 19",  done:false, status:"doing" },
];

function TareasScreen({ onBack }) {
  const [view, setView] = React.useState("list");
  const [tasks, setTasks] = React.useState(SEED_TASKS);

  const counts = {
    todo:  tasks.filter(t => t.status === "todo").length,
    doing: tasks.filter(t => t.status === "doing").length,
    done:  tasks.filter(t => t.status === "done").length,
  };

  const toggle = (id) => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "done" : "todo" } : t));

  return (
    <div className="screen">
      <TopBar
        title="Tareas"
        onBack={onBack}
        action={<button className="iconbtn"><Icon.plus size={18} /></button>}
      />
      <div className="screen-body hs" style={{ padding: "4px 18px 110px" }}>

        {/* Summary stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 14 }}>
          {[
            { label: "Hoy",        value: tasks.filter(t => /Lun|Mar|Mié/.test(t.due)).length, hue: "var(--accent)" },
            { label: "Pendientes", value: counts.todo + counts.doing, hue: "var(--warn)" },
            { label: "Hechas",     value: counts.done, hue: "var(--success)" },
          ].map((it, i) => (
            <div key={i} className="card" style={{ padding: 12 }}>
              <span className="display" style={{ fontSize: 30, color: it.hue }}>{it.value}</span>
              <p style={{ fontSize: 10.5, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginTop: 2 }}>{it.label}</p>
            </div>
          ))}
        </div>

        {/* View toggle */}
        <div style={{ marginBottom: 14, display: "flex", justifyContent: "flex-start" }}>
          <Segmented
            value={view}
            onChange={setView}
            options={[
              { id: "list",   label: "Lista" },
              { id: "kanban", label: "Kanban" },
            ]}
          />
        </div>

        {view === "list" ? (
          <TaskListView tasks={tasks} onToggle={toggle} />
        ) : (
          <TaskKanbanView tasks={tasks} />
        )}

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function TaskListView({ tasks, onToggle }) {
  // group by due
  const groups = {};
  tasks.forEach(t => {
    const key = t.done ? "Hechas" : t.due;
    groups[key] = groups[key] || [];
    groups[key].push(t);
  });
  const order = Object.keys(groups).sort((a, b) => a === "Hechas" ? 1 : b === "Hechas" ? -1 : 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {order.map(key => (
        <div key={key}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>{key.toUpperCase()}</p>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {groups[key].map((t, i) => (
              <TaskRow key={t.id} t={t} onToggle={onToggle} divider={i > 0} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TaskRow({ t, onToggle, divider }) {
  const s = window.subj(t.sid);
  const typeIcon = t.type === "exam" ? Icon.alert : t.type === "project" ? Icon.briefcase : Icon.flag;
  const TypeIcon = typeIcon;
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
      borderTop: divider ? ".5px solid var(--hairline)" : "none",
    }}>
      <button onClick={() => onToggle(t.id)} style={{
        width: 20, height: 20, borderRadius: "50%",
        border: t.done ? `1.8px solid ${s.color}` : "1.8px solid var(--mute)",
        background: t.done ? s.color : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all .15s ease",
      }}>
        {t.done && <Icon.check size={11} stroke={3} style={{ color: "#fff" }} />}
      </button>
      <div className="stripe" style={{ background: s.color, width: 3, alignSelf: "stretch" }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: 14, fontWeight: 500, letterSpacing: "-0.01em",
          color: "var(--text)", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.5 : 1,
        }}>{t.title}</p>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 3, fontSize: 11, color: "var(--text-3)" }}>
          <span style={{ color: s.color, fontWeight: 600 }}>{s.short}</span>
          <span>·</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
            <TypeIcon size={10} stroke={2} />
            {t.type === "exam" ? "Examen" : t.type === "project" ? "Proyecto" : "Tarea"}
          </span>
        </div>
      </div>
    </div>
  );
}

function TaskKanbanView({ tasks }) {
  const cols = [
    { id: "todo",  label: "Por hacer", hue: "var(--text-3)" },
    { id: "doing", label: "En curso",  hue: "var(--accent)" },
    { id: "done",  label: "Hecho",     hue: "var(--success)" },
  ];
  return (
    <div className="hs" style={{
      display: "grid", gridTemplateColumns: "repeat(3, 220px)", gap: 12,
      overflowX: "auto", paddingBottom: 8,
    }}>
      {cols.map(col => {
        const ts = tasks.filter(t => t.status === col.id);
        return (
          <div key={col.id} className="card-flat" style={{ padding: 12, background: "var(--surface-2)", border: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: col.hue, letterSpacing: "-0.01em" }}>{col.label}</span>
              <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>{ts.length}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {ts.map(t => {
                const s = window.subj(t.sid);
                return (
                  <div key={t.id} className="card" style={{ padding: 10, fontSize: 12.5 }}>
                    <div style={{ display: "flex", gap: 4, alignItems: "center", marginBottom: 5 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.color }} />
                      <span style={{ fontSize: 9.5, fontWeight: 700, color: s.color, letterSpacing: "0.06em" }}>{s.short.toUpperCase()}</span>
                    </div>
                    <p style={{ fontWeight: 500, lineHeight: 1.3, color: "var(--text)" }}>{t.title}</p>
                    <p style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 5 }}>{t.due}</p>
                  </div>
                );
              })}
              <button style={{
                padding: 10, borderRadius: 10, fontSize: 12,
                border: "1px dashed var(--hairline)", color: "var(--text-3)",
                textAlign: "center",
              }}>
                + Nueva
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SEMANA — full week grid (Lun–Vie × hours)
// ──────────────────────────────────────────────────────────────
function SemanaScreen({ onBack, onOpenClass, sim }) {
  const days  = window.DAYS;
  const hours = [9,10,11,12,13,14,15,16,17,18,19,20,21,22];
  const rowH  = 38;

  return (
    <div className="screen">
      <TopBar title="Semana" onBack={onBack} />
      <div className="screen-body hs" style={{ padding: "0 12px 110px" }}>

        {/* Day labels */}
        <div style={{
          position: "sticky", top: 0, zIndex: 5,
          background: "var(--bg-elev)",
          display: "grid", gridTemplateColumns: "32px repeat(5, 1fr)",
          padding: "8px 0 6px",
          borderBottom: ".5px solid var(--hairline)",
        }}>
          <span />
          {days.map(d => {
            const today = sim?.day === d;
            return (
              <div key={d} style={{
                textAlign: "center", fontSize: 11, fontWeight: 700,
                color: today ? "var(--accent)" : "var(--text-3)",
                letterSpacing: "0.06em", textTransform: "uppercase",
              }}>
                {d}
              </div>
            );
          })}
        </div>

        {/* Grid */}
        <div style={{
          position: "relative",
          display: "grid", gridTemplateColumns: "32px repeat(5, 1fr)",
          marginTop: 4,
        }}>
          {hours.map((h, hi) => (
            <React.Fragment key={h}>
              <div style={{
                fontSize: 9.5, color: "var(--text-3)", textAlign: "right", paddingRight: 6,
                height: rowH, lineHeight: `${rowH}px`, fontWeight: 600,
              }}>{h}</div>
              {days.map(d => (
                <div key={d + h} style={{
                  height: rowH,
                  borderTop: ".5px solid var(--hairline-2)",
                  borderLeft: ".5px solid var(--hairline-2)",
                }} />
              ))}
            </React.Fragment>
          ))}

          {/* Class blocks (absolute over the grid) */}
          {window.SCHED.map(c => {
            const s = window.subj(c.sid);
            const dayIdx = days.indexOf(c.day);
            if (dayIdx < 0) return null;
            const top = (c.s - hours[0]) * rowH + 4 + 26; // 4px row offset + header height ~26
            const height = (c.e - c.s) * rowH - 4;
            const colWidth = `calc((100% - 32px) / 5)`;
            const left = `calc(32px + ${dayIdx} * ${colWidth} + 2px)`;
            const width = `calc(${colWidth} - 4px)`;
            return (
              <button
                key={c.id}
                onClick={() => onOpenClass(c)}
                style={{
                  position: "absolute", top, left, width, height,
                  background: `linear-gradient(160deg, ${s.color}, ${s.color}aa)`,
                  borderRadius: 8, padding: "4px 6px", textAlign: "left",
                  color: "#fff",
                  boxShadow: `0 4px 10px ${s.color}33`,
                  overflow: "hidden",
                }}
              >
                <p style={{ fontSize: 9.5, fontWeight: 700, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {s.short}
                </p>
                <p style={{ fontSize: 8.5, opacity: 0.85, marginTop: 2, lineHeight: 1.1 }}>
                  {c.room}
                </p>
              </button>
            );
          })}

          {/* "Now" line if applicable */}
          {sim && days.includes(sim.day) && sim.hour >= hours[0] && sim.hour <= hours[hours.length-1]+1 && (
            <div style={{
              position: "absolute",
              left: `calc(32px + ${days.indexOf(sim.day)} * (100% - 32px) / 5 + 2px)`,
              width: `calc((100% - 32px) / 5 - 4px)`,
              top: (sim.hour - hours[0]) * rowH + 4 + 26,
              height: 2,
              background: "var(--danger)",
              boxShadow: "0 0 0 4px rgba(220, 57, 57, 0.1)",
              borderRadius: 999,
              zIndex: 2,
              pointerEvents: "none",
            }}>
              <div style={{
                position: "absolute", left: -3, top: -3, width: 8, height: 8, borderRadius: "50%",
                background: "var(--danger)",
              }} />
            </div>
          )}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// COMING SOON — generic
// ──────────────────────────────────────────────────────────────
function ComingSoonScreen({ onBack, title = "Mapa", subtitle = "Próximamente", description }) {
  return (
    <div className="screen">
      <TopBar title={title} onBack={onBack} />
      <div className="screen-body hs" style={{ padding: "24px 26px 110px", display: "flex", flexDirection: "column" }}>

        {/* Hero glass card */}
        <div className="glass" style={{
          padding: 26, borderRadius: 22, position: "relative", overflow: "hidden",
          minHeight: 280, display: "flex", flexDirection: "column", justifyContent: "flex-end",
        }}>
          {/* Decorative orbit shapes */}
          <svg viewBox="0 0 240 240" style={{ position: "absolute", inset: 0, opacity: 0.4 }}>
            <defs>
              <linearGradient id="cs-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity=".5" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="120" cy="120" r="100" stroke="var(--accent)" strokeWidth="1" fill="none" strokeDasharray="3 5" opacity="0.4" />
            <circle cx="120" cy="120" r="70"  stroke="var(--accent)" strokeWidth="1" fill="none" strokeDasharray="3 5" opacity="0.55" />
            <circle cx="120" cy="120" r="40"  stroke="var(--accent)" strokeWidth="1" fill="none" opacity="0.7" />
            <circle cx="200" cy="70"  r="6"   fill="var(--accent)" />
            <circle cx="60"  cy="160" r="4"   fill="var(--accent)" opacity="0.7" />
            <circle cx="170" cy="170" r="3"   fill="var(--accent)" opacity="0.5" />
          </svg>

          <span className="chip" style={{ alignSelf: "flex-start", background: "var(--accent-tint)", color: "var(--accent)", border: 0, position: "relative" }}>
            <Icon.sparkle size={11} stroke={2.4} /> próximamente
          </span>
          <h2 className="display" style={{ fontSize: 44, marginTop: 14, color: "var(--text)", position: "relative" }}>
            Mapa interactivo del campus
          </h2>
          <p style={{ fontSize: 13.5, color: "var(--text-2)", marginTop: 8, lineHeight: 1.5, position: "relative" }}>
            {description || "Estamos midiendo cada salón. Te avisaremos cuando puedas ubicar tu próxima clase con un tap."}
          </p>
        </div>

        {/* Notify me */}
        <div className="card" style={{ padding: 14, marginTop: 14, display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "var(--accent-tint)", color: "var(--accent)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon.bell size={16} stroke={1.8} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13.5, fontWeight: 600 }}>Avísame cuando esté listo</p>
            <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>Una sola notificación.</p>
          </div>
          <button className="btn btn-primary btn-pill">Activar</button>
        </div>

        {/* What we're building */}
        <p className="eyebrow" style={{ marginTop: 20, marginBottom: 8 }}>QUÉ VIENE</p>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {[
            { icon: Icon.mapPin,  label: "Ubicación exacta de cada salón" },
            { icon: Icon.zap,     label: "Cómo llegar desde donde estás" },
            { icon: Icon.users,   label: "Edificios con más actividad" },
          ].map((it, i) => {
            const IconC = it.icon;
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                borderTop: i ? ".5px solid var(--hairline)" : "none",
              }}>
                <IconC size={16} stroke={1.8} style={{ color: "var(--text-2)" }} />
                <span style={{ fontSize: 13, color: "var(--text-2)" }}>{it.label}</span>
              </div>
            );
          })}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

window.Screens = window.Screens || {};
Object.assign(window.Screens, {
  Login: LoginScreen,
  Tareas: TareasScreen,
  Semana: SemanaScreen,
  ComingSoon: ComingSoonScreen,
});

// Enhanced task manager. Registered after the original demo implementation so
// the rest of this legacy file can stay untouched.
const TASK2_STORAGE_KEY = "horario_tasks_v2";
const TASK2_STATUSES = [
  { id: "todo", label: "Por hacer", hue: "var(--text-3)" },
  { id: "doing", label: "En curso", hue: "var(--accent)" },
  { id: "done", label: "Hecho", hue: "var(--success)" },
];
const TASK2_TYPES = {
  task: { label: "Tarea", icon: Icon.flag },
  project: { label: "Proyecto", icon: Icon.briefcase },
  exam: { label: "Examen", icon: Icon.alert },
};
const TASK2_PRIORITIES = [
  { id: "low", label: "Baja" },
  { id: "normal", label: "Media" },
  { id: "high", label: "Alta" },
];

function task2DateFromToday(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

function task2TodayISO() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

const TASK2_SEED = [
  { id: "t1", title: "Diagrama ER del proyecto", sid: "bases", type: "project", dueDate: task2DateFromToday(1), status: "doing", priority: "high" },
  { id: "t2", title: "Examen 3er parcial", sid: "conta", type: "exam", dueDate: task2DateFromToday(7), status: "todo", priority: "high" },
  { id: "t3", title: "Practica de redes", sid: "comunicaciones", type: "task", dueDate: task2DateFromToday(4), status: "todo", priority: "normal" },
  { id: "t4", title: "Resolver 10 ejercicios cap. 4", sid: "estadistica", type: "task", dueDate: task2DateFromToday(6), status: "doing", priority: "normal" },
  { id: "t5", title: "Leer articulo metodologico", sid: "metodologia", type: "task", dueDate: task2DateFromToday(-1), status: "done", priority: "low" },
  { id: "t6", title: "Entrega 3 - sprint", sid: "construccion", type: "project", dueDate: task2DateFromToday(8), status: "todo", priority: "high" },
  { id: "t7", title: "Repaso compiladores", sid: "teoria", type: "task", dueDate: task2DateFromToday(5), status: "doing", priority: "normal" },
];

function normalizeTask2(t) {
  const status = TASK2_STATUSES.some(s => s.id === t.status) ? t.status : (t.done ? "done" : "todo");
  return {
    id: String(t.id || Date.now()),
    title: t.title || "Sin titulo",
    sid: t.sid || Object.keys(window.SUBJECTS)[0],
    type: TASK2_TYPES[t.type] ? t.type : "task",
    dueDate: t.dueDate || "",
    status,
    done: status === "done",
    priority: t.priority || "normal",
    created: t.created || Date.now(),
    updated: t.updated || Date.now(),
  };
}

function emptyTaskDraft2(status = "todo") {
  return {
    id: null,
    title: "",
    sid: Object.keys(window.SUBJECTS)[0],
    type: "task",
    dueDate: task2TodayISO(),
    status,
    priority: "normal",
  };
}

function formatTaskDue2(t) {
  if (!t.dueDate) return "Sin fecha";
  const d = new Date(t.dueDate + "T12:00:00");
  return new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short" }).format(d);
}

function isTaskOverdue2(t) {
  return t.status !== "done" && t.dueDate && t.dueDate < task2TodayISO();
}

function isTaskToday2(t) {
  return t.status !== "done" && t.dueDate === task2TodayISO();
}

function taskSortValue2(t) {
  return t.dueDate || "9999-12-31";
}

const taskInputBase2 = {
  width: "100%",
  background: "var(--surface-2)",
  border: ".5px solid var(--hairline)",
  borderRadius: 13,
  padding: "11px 12px",
  color: "var(--text)",
  outline: "none",
  fontSize: 14,
};

function TareasScreenV2({ onBack }) {
  const [view, setView] = React.useState("list");
  const [query, setQuery] = React.useState("");
  const [subjectFilter, setSubjectFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("open");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [draft, setDraft] = React.useState(emptyTaskDraft2());
  const [tasks, setTasks] = React.useState(() => {
    try {
      const saved = localStorage.getItem(TASK2_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) return parsed.map(normalizeTask2);
    } catch (err) {}
    return TASK2_SEED.map(normalizeTask2);
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(TASK2_STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {}
  }, [tasks]);

  const counts = {
    todo: tasks.filter(t => t.status === "todo").length,
    doing: tasks.filter(t => t.status === "doing").length,
    done: tasks.filter(t => t.status === "done").length,
    overdue: tasks.filter(isTaskOverdue2).length,
    today: tasks.filter(isTaskToday2).length,
  };

  const subjectIds = Object.keys(window.SUBJECTS);
  const scopedTasks = tasks
    .filter(t => subjectFilter === "all" ? true : t.sid === subjectFilter)
    .filter(t => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      const s = window.subj(t.sid);
      return (t.title + " " + s.name + " " + s.short).toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (a.status === "done" && b.status !== "done") return 1;
      if (a.status !== "done" && b.status === "done") return -1;
      return taskSortValue2(a).localeCompare(taskSortValue2(b)) || a.title.localeCompare(b.title);
    });
  const listTasks = scopedTasks.filter(t => {
    if (statusFilter === "open") return t.status !== "done";
    if (statusFilter === "all") return true;
    return t.status === statusFilter;
  });
  const boardCounts = TASK2_STATUSES.reduce((acc, st) => {
    acc[st.id] = scopedTasks.filter(t => t.status === st.id).length;
    return acc;
  }, {});

  const openComposer = (preset = {}) => {
    setDraft({ ...emptyTaskDraft2(preset.status || "todo"), ...preset });
    setComposerOpen(true);
  };

  const editTask = (task) => {
    setDraft({ ...task });
    setComposerOpen(true);
  };

  const saveTask = () => {
    const title = draft.title.trim();
    if (!title) return;
    if (draft.id) {
      setTasks(prev => prev.map(t => t.id === draft.id ? normalizeTask2({ ...t, ...draft, title, updated: Date.now() }) : t));
    } else {
      setTasks(prev => [normalizeTask2({ ...draft, id: `t${Date.now()}`, title, created: Date.now(), updated: Date.now() }), ...prev]);
    }
    setComposerOpen(false);
  };

  const setTaskStatus = (id, status) =>
    setTasks(prev => prev.map(t => t.id === id ? normalizeTask2({ ...t, status, updated: Date.now() }) : t));

  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? normalizeTask2({ ...t, status: t.status === "done" ? "todo" : "done", updated: Date.now() }) : t));

  const deleteTask = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  return (
    <div className="screen">
      <TopBar
        title="Tareas"
        subtitle={`${tasks.length} registradas`}
        onBack={onBack}
        action={<button className="iconbtn" title="Nueva tarea" onClick={() => openComposer()}><Icon.plus size={18} /></button>}
      />
      <div className="screen-body hs" style={{ padding: "4px 18px 110px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8, marginBottom: 14 }}>
          {[
            { label: "Hoy", value: counts.today, hue: "var(--accent)" },
            { label: "Vencidas", value: counts.overdue, hue: "var(--danger)" },
            { label: "Activas", value: counts.todo + counts.doing, hue: "var(--warn)" },
            { label: "Hechas", value: counts.done, hue: "var(--success)" },
          ].map((it) => (
            <div key={it.label} className="card" style={{ padding: 10, minWidth: 0 }}>
              <span className="display" style={{ fontSize: 28, color: it.hue }}>{it.value}</span>
              <p style={{ fontSize: 9.5, color: "var(--text-3)", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.label}</p>
            </div>
          ))}
        </div>

        <div style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
          borderRadius: 14, background: "var(--surface-2)", border: ".5px solid var(--hairline-2)",
          marginBottom: 10,
        }}>
          <Icon.search size={15} stroke={1.8} style={{ color: "var(--text-3)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tarea o materia..."
            style={{ flex: 1, minWidth: 0, background: "transparent", border: 0, outline: "none", fontSize: 13.5, color: "var(--text)" }}
          />
          {query && <button onClick={() => setQuery("")} style={{ color: "var(--text-3)" }}><Icon.x size={14} /></button>}
        </div>

        <div className="hs" style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 10 }}>
          <button className={subjectFilter === "all" ? "chip chip-accent" : "chip"} onClick={() => setSubjectFilter("all")} style={{ flexShrink: 0 }}>Todas</button>
          {subjectIds.map(sid => {
            const s = window.subj(sid);
            const active = subjectFilter === sid;
            return (
              <button key={sid} className={active ? "chip chip-accent" : "chip"} onClick={() => setSubjectFilter(sid)} style={{ flexShrink: 0 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color }} />
                {s.short}
              </button>
            );
          })}
        </div>

        <div style={{ marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <Segmented
            value={view}
            onChange={setView}
            options={[
              { id: "list", label: "Lista" },
              { id: "kanban", label: "Kanban" },
            ]}
          />
          {view === "list" ? (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ ...taskInputBase2, width: 128, padding: "8px 10px", borderRadius: 11, fontSize: 12.5 }}
            >
              <option value="open">Activas</option>
              <option value="todo">Por hacer</option>
              <option value="doing">En curso</option>
              <option value="done">Hechas</option>
              <option value="all">Todas</option>
            </select>
          ) : (
            <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
              {TASK2_STATUSES.map(st => (
                <span key={st.id} style={{
                  minWidth: 24, height: 24, borderRadius: 999,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  background: "var(--surface-2)", border: ".5px solid var(--hairline)",
                  color: st.hue, fontSize: 11, fontWeight: 800,
                }}>{boardCounts[st.id]}</span>
              ))}
            </div>
          )}
        </div>

        {view === "list" ? (
          <TaskListViewV2 tasks={listTasks} onToggle={toggleTask} onStatus={setTaskStatus} onEdit={editTask} onDelete={deleteTask} onNew={() => openComposer()} />
        ) : (
          <TaskKanbanViewV2 tasks={scopedTasks} onStatus={setTaskStatus} onEdit={editTask} onDelete={deleteTask} onNew={(status) => openComposer({ status })} />
        )}

        <div style={{ height: 24 }} />
      </div>

      <Sheet open={composerOpen} onClose={() => setComposerOpen(false)} title={draft.id ? "Editar tarea" : "Nueva tarea"}>
        <TaskComposerV2 draft={draft} setDraft={setDraft} onSubmit={saveTask} onCancel={() => setComposerOpen(false)} />
      </Sheet>
    </div>
  );
}

function TaskComposerV2({ draft, setDraft, onSubmit, onCancel }) {
  const titleOk = draft.title.trim().length > 0;
  return (
    <div style={{ padding: "0 20px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
      <label>
        <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>TITULO</span>
        <input
          value={draft.title}
          onChange={(e) => setDraft(d => ({ ...d, title: e.target.value }))}
          placeholder="Ej. Entregar practica de redes"
          autoFocus
          style={taskInputBase2}
        />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <label>
          <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>MATERIA</span>
          <select value={draft.sid} onChange={(e) => setDraft(d => ({ ...d, sid: e.target.value }))} style={taskInputBase2}>
            {Object.keys(window.SUBJECTS).map(sid => <option key={sid} value={sid}>{window.subj(sid).short}</option>)}
          </select>
        </label>
        <label>
          <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>TIPO</span>
          <select value={draft.type} onChange={(e) => setDraft(d => ({ ...d, type: e.target.value }))} style={taskInputBase2}>
            {Object.keys(TASK2_TYPES).map(type => <option key={type} value={type}>{TASK2_TYPES[type].label}</option>)}
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <label>
          <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>FECHA LIMITE</span>
          <input type="date" value={draft.dueDate || ""} onChange={(e) => setDraft(d => ({ ...d, dueDate: e.target.value }))} style={taskInputBase2} />
        </label>
        <label>
          <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>PRIORIDAD</span>
          <select value={draft.priority} onChange={(e) => setDraft(d => ({ ...d, priority: e.target.value }))} style={taskInputBase2}>
            {TASK2_PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </label>
      </div>

      <div>
        <span className="eyebrow" style={{ display: "block", marginBottom: 6 }}>ESTADO</span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7 }}>
          {TASK2_STATUSES.map(st => (
            <button
              key={st.id}
              onClick={() => setDraft(d => ({ ...d, status: st.id }))}
              style={{
                height: 38, borderRadius: 12, fontSize: 12.5, fontWeight: 700,
                background: draft.status === st.id ? "var(--accent)" : "var(--surface-2)",
                color: draft.status === st.id ? "var(--text-inverse)" : "var(--text-2)",
                border: draft.status === st.id ? 0 : ".5px solid var(--hairline)",
              }}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 10, marginTop: 6 }}>
        <button className="btn" onClick={onCancel} style={{ height: 44 }}>Cancelar</button>
        <button className="btn btn-primary" disabled={!titleOk} onClick={onSubmit} style={{ height: 44, opacity: titleOk ? 1 : 0.45 }}>
          {draft.id ? "Guardar cambios" : "Agregar tarea"}
        </button>
      </div>
    </div>
  );
}

function TaskListViewV2({ tasks, onToggle, onStatus, onEdit, onDelete, onNew }) {
  const groups = [
    { id: "overdue", label: "Vencidas", test: isTaskOverdue2 },
    { id: "today", label: "Hoy", test: isTaskToday2 },
    { id: "upcoming", label: "Proximas", test: t => t.status !== "done" && !isTaskOverdue2(t) && !isTaskToday2(t) && t.dueDate },
    { id: "nodue", label: "Sin fecha", test: t => t.status !== "done" && !t.dueDate },
    { id: "done", label: "Hechas", test: t => t.status === "done" },
  ].map(g => ({ ...g, tasks: tasks.filter(g.test) })).filter(g => g.tasks.length);

  if (!tasks.length) {
    return (
      <div className="card" style={{ padding: 18, textAlign: "center" }}>
        <Icon.flag size={22} stroke={1.8} style={{ color: "var(--text-3)", marginBottom: 8 }} />
        <h4 style={{ fontSize: 14, marginBottom: 4 }}>No hay tareas con estos filtros</h4>
        <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 12 }}>Crea una nueva o cambia la busqueda.</p>
        <button className="btn btn-primary" onClick={onNew}>Nueva tarea</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {groups.map(group => (
        <div key={group.id}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>{group.label.toUpperCase()}</p>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {group.tasks.map((t, i) => (
              <TaskRowV2 key={t.id} t={t} onToggle={onToggle} onStatus={onStatus} onEdit={onEdit} onDelete={onDelete} divider={i > 0} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TaskRowV2({ t, onToggle, onStatus, onEdit, onDelete, divider }) {
  const s = window.subj(t.sid);
  const meta = TASK2_TYPES[t.type] || TASK2_TYPES.task;
  const TypeIcon = meta.icon;
  const overdue = isTaskOverdue2(t);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10, padding: "12px 12px",
      borderTop: divider ? ".5px solid var(--hairline)" : "none",
    }}>
      <button onClick={() => onToggle(t.id)} title="Marcar hecho" style={{
        width: 22, height: 22, borderRadius: "50%",
        border: t.done ? `1.8px solid ${s.color}` : "1.8px solid var(--mute)",
        background: t.done ? s.color : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, transition: "all .15s ease",
      }}>
        {t.done && <Icon.check size={12} stroke={3} style={{ color: "#fff" }} />}
      </button>
      <div className="stripe" style={{ background: s.color, width: 3, alignSelf: "stretch" }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: 14, fontWeight: 650, letterSpacing: "-0.01em",
          color: "var(--text)", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.55 : 1,
          whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        }}>{t.title}</p>
        <div style={{ display: "flex", gap: 7, alignItems: "center", marginTop: 4, fontSize: 10.8, color: "var(--text-3)", flexWrap: "wrap" }}>
          <span style={{ color: s.color, fontWeight: 700 }}>{s.short}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
            <TypeIcon size={10} stroke={2} /> {meta.label}
          </span>
          <span style={{ color: overdue ? "var(--danger)" : "var(--text-3)", fontWeight: overdue ? 700 : 500 }}>{formatTaskDue2(t)}</span>
        </div>
      </div>
      <select
        value={t.status}
        onChange={(e) => onStatus(t.id, e.target.value)}
        title="Cambiar estado"
        style={{ ...taskInputBase2, width: 92, padding: "7px 8px", borderRadius: 10, fontSize: 11.5, flexShrink: 0 }}
      >
        {TASK2_STATUSES.map(st => <option key={st.id} value={st.id}>{st.label}</option>)}
      </select>
      <button className="iconbtn iconbtn-flat" title="Editar" onClick={() => onEdit(t)}><Icon.edit size={15} /></button>
      <button className="iconbtn iconbtn-flat" title="Eliminar" onClick={() => onDelete(t.id)} style={{ color: "var(--danger)" }}><Icon.trash size={15} /></button>
    </div>
  );
}

function TaskKanbanViewV2({ tasks, onStatus, onEdit, onDelete, onNew }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {TASK2_STATUSES.map(col => {
        const ts = tasks.filter(t => t.status === col.id);
        return (
          <div
            key={col.id}
            className="card-flat"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              if (id) onStatus(id, col.id);
            }}
            style={{ padding: 12, background: "var(--surface-2)", border: ".5px solid var(--hairline-2)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 800, color: col.hue, letterSpacing: "-0.01em" }}>
                <span style={{ width: 7, height: 7, borderRadius: 999, background: col.hue }} />
                {col.label}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 700 }}>{ts.length}</span>
                <button
                  onClick={() => onNew(col.id)}
                  title="Nueva tarea"
                  className="iconbtn iconbtn-flat"
                  style={{ width: 28, height: 28 }}
                >
                  <Icon.plus size={14} />
                </button>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {ts.map(t => (
                <TaskKanbanCardV2 key={t.id} t={t} onStatus={onStatus} onEdit={onEdit} onDelete={onDelete} />
              ))}
              {ts.length === 0 && (
                <button
                  onClick={() => onNew(col.id)}
                  style={{
                    padding: "13px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700,
                    border: "1px dashed var(--hairline)", color: "var(--text-3)",
                    textAlign: "center",
                  }}
                >
                  + Nueva
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TaskKanbanCardV2({ t, onStatus, onEdit, onDelete }) {
  const s = window.subj(t.sid);
  const meta = TASK2_TYPES[t.type] || TASK2_TYPES.task;
  const TypeIcon = meta.icon;
  const idx = TASK2_STATUSES.findIndex(st => st.id === t.status);
  const prev = TASK2_STATUSES[idx - 1];
  const next = TASK2_STATUSES[idx + 1];
  return (
    <div
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", t.id)}
      className="card"
      style={{ padding: 10, fontSize: 12.5, cursor: "grab", borderLeft: `3px solid ${s.color}` }}
    >
      <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 6 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
        <span style={{ fontSize: 9.5, fontWeight: 800, color: s.color, letterSpacing: "0.06em", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.short.toUpperCase()}</span>
        {t.priority === "high" && <span style={{ fontSize: 9, color: "var(--danger)", fontWeight: 800 }}>ALTA</span>}
      </div>
      <p style={{ fontWeight: 650, lineHeight: 1.3, color: "var(--text)", marginBottom: 7 }}>{t.title}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 10.5, marginBottom: 9 }}>
        <TypeIcon size={10} stroke={2} />
        <span>{meta.label}</span>
        <span style={{ marginLeft: "auto", color: isTaskOverdue2(t) ? "var(--danger)" : "var(--text-3)", fontWeight: isTaskOverdue2(t) ? 800 : 500 }}>{formatTaskDue2(t)}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "30px 1fr 30px 30px", gap: 6 }}>
        <button title="Mover atras" disabled={!prev} onClick={() => prev && onStatus(t.id, prev.id)} className="btn" style={{ height: 28, padding: 0, opacity: prev ? 1 : 0.35 }}><Icon.chevL size={13} /></button>
        <button title="Editar" onClick={() => onEdit(t)} className="btn" style={{ height: 28, padding: 0, fontSize: 11 }}>Editar</button>
        <button title="Mover adelante" disabled={!next} onClick={() => next && onStatus(t.id, next.id)} className="btn" style={{ height: 28, padding: 0, opacity: next ? 1 : 0.35 }}><Icon.chevR size={13} /></button>
        <button title="Eliminar" onClick={() => onDelete(t.id)} className="btn" style={{ height: 28, padding: 0, color: "var(--danger)" }}><Icon.trash size={13} /></button>
      </div>
    </div>
  );
}

window.Screens.Tareas = TareasScreenV2;
