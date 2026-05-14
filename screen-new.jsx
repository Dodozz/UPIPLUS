// horario — Screens: Login, Tareas, Semana, ComingSoon

const { Icon, Avatar, TopBar, Segmented, Wordmark, BrandMark, GradeBar } = window;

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
