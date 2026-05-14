// horario — Screens: More hub, Calculator, Map, Social, Settings, Share, Profile

const { Icon, Avatar, TopBar, Segmented, Sparkline, Sheet, GradeBar } = window;

// ──────────────────────────────────────────────────────────────
// MORE HUB — entry to secondary screens
// ──────────────────────────────────────────────────────────────
function MoreScreen({ onGo, onProfile, brand = "orbita" }) {
  const sections = [
    {
      title: "Académico",
      items: [
        { id: "tasks",   label: "Tareas",                  icon: Icon.flag,     hue: "var(--warn)",    desc: "Lista · Kanban" },
        { id: "calc",    label: "Calculadora",             icon: Icon.calendar, hue: "var(--accent)",  desc: "Simula tu promedio" },
        { id: "week",    label: "Vista semanal",           icon: Icon.grid,     hue: "var(--success)", desc: "Todo tu horario" },
      ],
    },
    {
      title: "Campus",
      items: [
        { id: "map",     label: "Mapa de UPIICSA",         icon: Icon.map,      hue: "#10b981",        desc: "Próximamente" },
        { id: "social",  label: "Compañeros",              icon: Icon.users,    hue: "#ec4899",        desc: "Quién tiene clase ahora" },
        { id: "share",   label: "Compartir horario",       icon: Icon.share,    hue: "#a855f7",        desc: "Link · QR" },
      ],
    },
    {
      title: "Cuenta",
      items: [
        { id: "themes",  label: "Apariencia",              icon: Icon.palette,  hue: "#0ea5e9",        desc: "Tema y color" },
        { id: "profile", label: "Mi perfil",               icon: Icon.user,     hue: "var(--text-2)",  desc: window.STUDENT.handle },
        { id: "logout",  label: "Cerrar sesión",           icon: Icon.x,        hue: "var(--danger)",  desc: "" },
      ],
    },
  ];

  return (
    <div className="screen">
      <TopBar title="Más" subtitle={`${window.STUDENT.career} · SEM ${window.STUDENT.semester}`}
        action={
          <button onClick={onProfile} style={{ background: "transparent", border: 0 }}>
            <Avatar initials={window.STUDENT.initials} color="var(--accent)" size={38} />
          </button>
        }
      />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>
        {sections.map((sec, idx) => (
          <div key={idx} style={{ marginBottom: 18 }}>
            <p className="eyebrow" style={{ marginBottom: 8 }}>{sec.title.toUpperCase()}</p>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              {sec.items.map((it, i) => {
                const IconC = it.icon;
                return (
                  <button
                    key={it.id}
                    onClick={() => it.id === "profile" ? onProfile() : onGo(it.id)}
                    style={{
                      width: "100%", display: "flex", gap: 12, alignItems: "center",
                      padding: "12px 14px", textAlign: "left",
                      borderTop: i ? ".5px solid var(--hairline)" : "none",
                    }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: it.hue, color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, boxShadow: `0 4px 10px ${it.hue}33`,
                    }}>
                      <IconC size={17} stroke={2} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h5 style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: "var(--text)" }}>{it.label}</h5>
                      <p style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.desc}</p>
                    </div>
                    <Icon.chevR size={16} stroke={1.5} style={{ color: "var(--text-3)" }} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-3)", marginTop: 16 }}>
          horario · v2 · hecho con 🥶 para UPIICSA
        </p>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// CALCULATOR — "What if I get X on the 3rd partial?"
// ──────────────────────────────────────────────────────────────
function CalcScreen({ onBack, defaultSid }) {
  const [sid, setSid] = React.useState(defaultSid || "bases");
  const st  = window.SUBJECT_STATE[sid];
  const s   = window.subj(sid);
  const p1  = parseFloat(st.p1) || 0;
  const p2  = parseFloat(st.p2) || 0;
  const [p3, setP3] = React.useState(7);

  const final = ((p1 + p2 + p3) / 3);
  const passes = final >= 6;
  const need = window.needed(st);

  return (
    <div className="screen">
      <TopBar title="Calculadora" subtitle="SIMULACIÓN DE CALIFICACIÓN" onBack={onBack} />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>

        {/* Subject picker */}
        <div className="hs" style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 14 }}>
          {Object.keys(window.SUBJECTS).map(k => {
            const ss = window.subj(k);
            const on = sid === k;
            return (
              <button
                key={k}
                onClick={() => setSid(k)}
                className={on ? "chip chip-accent" : "chip"}
                style={{ flexShrink: 0, ...(on ? { background: ss.color + "22", color: ss.color } : {}) }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 2, background: ss.color }} />
                {ss.short}
              </button>
            );
          })}
        </div>

        {/* Hero — final grade ticker */}
        <div className="card" style={{ padding: 22, position: "relative", overflow: "hidden" }}>
          <div style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(80% 80% at 100% 0%, ${passes ? "var(--success)" : "var(--danger)"}11, transparent 60%)`,
            pointerEvents: "none",
          }} />
          <p className="eyebrow" style={{ marginBottom: 4 }}>NOTA FINAL ESTIMADA</p>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span className="display" style={{
              fontSize: 96, color: passes ? "var(--success)" : "var(--danger)", lineHeight: 0.85,
            }}>{final.toFixed(1)}</span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: passes ? "var(--success)" : "var(--danger)" }}>
                {passes ? "Apruebas" : "Repruebas"}
              </span>
              <span style={{ fontSize: 11, color: "var(--text-3)" }}>
                Mínimo: 6.0
              </span>
            </div>
          </div>
          {need != null && need > 0 && (
            <div style={{
              marginTop: 14, padding: "8px 12px", borderRadius: 10,
              background: "var(--surface-2)", fontSize: 12.5,
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ color: "var(--text-2)" }}>Para aprobar necesitas mínimo</span>
              <span className="mono" style={{ fontWeight: 700, color: "var(--accent)" }}>{need.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Existing partials */}
        <div className="card" style={{ padding: 14, marginTop: 14 }}>
          <p className="eyebrow" style={{ marginBottom: 12 }}>HISTORIAL</p>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: "var(--text-2)" }}>1° Parcial</span>
            <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{st.p1 || "—"}</span>
          </div>
          <GradeBar value={st.p1} height={3} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: "var(--text-2)" }}>2° Parcial</span>
            <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>{st.p2 || "—"}</span>
          </div>
          <GradeBar value={st.p2} height={3} />
        </div>

        {/* Slider for P3 */}
        <div className="card" style={{ padding: 18, marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
            <p className="eyebrow">SI SACAS EN EL 3°…</p>
            <span className="display" style={{ fontSize: 36, color: s.color }}>{p3.toFixed(1)}</span>
          </div>
          <input
            type="range" min="0" max="10" step="0.1"
            value={p3} onChange={(e) => setP3(parseFloat(e.target.value))}
            style={{
              width: "100%", height: 32, accentColor: s.color, marginTop: 8,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-3)", marginTop: -4 }}>
            <span>0.0</span><span>5.0</span><span>10.0</span>
          </div>
        </div>

        {/* Scenario buttons */}
        <p className="eyebrow" style={{ marginTop: 18, marginBottom: 8 }}>ESCENARIOS</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            { v: need != null && need > 0 ? need : 6, label: "Pasa raspando" },
            { v: 8, label: "Bien" },
            { v: 10, label: "Perfecto" },
          ].map((sc, i) => {
            const fin = ((p1 + p2 + sc.v) / 3);
            return (
              <button key={i} onClick={() => setP3(sc.v)} className="card" style={{ padding: 12, textAlign: "left" }}>
                <p style={{ fontSize: 10.5, color: "var(--text-3)", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{sc.label}</p>
                <span className="display" style={{ fontSize: 28, color: fin >= 6 ? "var(--success)" : "var(--danger)" }}>{fin.toFixed(1)}</span>
                <p style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>3° = {sc.v.toFixed(1)}</p>
              </button>
            );
          })}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// MAP — interactive UPIICSA campus
// ──────────────────────────────────────────────────────────────
function MapScreen({ onBack, highlight }) {
  const [sel, setSel] = React.useState(highlight || "CI");
  const bldg = window.BUILDINGS.find(b => b.id === sel) || window.BUILDINGS[0];
  // classes in that building today
  const classes = window.SCHED.filter(c => c.bldg === sel);

  return (
    <div className="screen">
      <TopBar title="Campus" subtitle="UPIICSA" onBack={onBack} action={
        <button className="iconbtn"><Icon.search size={18} /></button>
      } />

      <div className="screen-body hs" style={{ padding: "8px 0 110px" }}>

        {/* Map canvas */}
        <div style={{
          position: "relative", margin: "0 18px",
          aspectRatio: "1", borderRadius: 22, overflow: "hidden",
          background: `
            radial-gradient(120% 80% at 30% 20%, rgba(91,158,255,.15), transparent 60%),
            radial-gradient(120% 80% at 80% 80%, rgba(16,185,129,.10), transparent 60%),
            var(--surface-solid)`,
          border: ".5px solid var(--hairline)",
          boxShadow: "var(--shadow)",
        }}>
          {/* Roads — sketched SVG */}
          <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }} preserveAspectRatio="none">
            <defs>
              <pattern id="g" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M 6 0 L 0 0 0 6" fill="none" stroke="currentColor" strokeWidth=".3" opacity="0.05" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#g)" style={{ color: "var(--text-3)" }} />
            {/* Main paths */}
            <path d="M 0 50 L 100 50" stroke="var(--hairline)" strokeWidth="3" />
            <path d="M 50 0 L 50 100" stroke="var(--hairline)" strokeWidth="3" />
            <path d="M 20 20 L 80 80" stroke="var(--hairline)" strokeWidth="1.5" opacity="0.5" />
            {/* Green areas */}
            <circle cx="15" cy="15" r="9" fill="var(--surface-2)" opacity="0.7" />
            <circle cx="85" cy="85" r="11" fill="var(--surface-2)" opacity="0.7" />
            <circle cx="85" cy="15" r="6" fill="var(--surface-2)" opacity="0.5" />
          </svg>

          {/* Building pins */}
          {window.BUILDINGS.map(b => {
            const on = sel === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setSel(b.id)}
                style={{
                  position: "absolute", left: `${b.x}%`, top: `${b.y}%`,
                  transform: "translate(-50%, -50%)",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                }}
              >
                <div style={{
                  padding: "5px 9px", borderRadius: 999,
                  background: on ? b.hue : "var(--surface-solid)",
                  color: on ? "#fff" : "var(--text-2)",
                  border: on ? `2px solid #fff` : ".5px solid var(--hairline)",
                  fontSize: 11, fontWeight: 700,
                  boxShadow: on ? `0 6px 14px ${b.hue}55` : "var(--shadow-sm)",
                  transition: "all .15s ease",
                  letterSpacing: "0.02em",
                }}>
                  {b.id}
                </div>
                {on && (
                  <div style={{
                    width: 12, height: 12, borderRadius: "50%",
                    background: b.hue, border: "2px solid #fff",
                    boxShadow: `0 0 0 6px ${b.hue}33`,
                  }} />
                )}
              </button>
            );
          })}

          {/* "You are here" */}
          <div style={{
            position: "absolute", left: "44%", top: "48%", transform: "translate(-50%, -50%)",
          }}>
            <div className="live-dot" style={{ width: 12, height: 12 }} />
          </div>
        </div>

        {/* Selected building info */}
        <div className="card fade-in" key={sel} style={{
          margin: "16px 18px 0", padding: 16,
        }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: bldg.hue, color: "#fff", fontWeight: 700, fontSize: 17,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 6px 12px ${bldg.hue}33`,
            }}>
              {bldg.id}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.02em" }}>{bldg.name}</h3>
              <p style={{ fontSize: 12, color: "var(--text-3)" }}>
                {classes.length} clases tuyas esta semana
              </p>
            </div>
            <button className="btn btn-primary btn-pill">
              <Icon.zap size={14} stroke={2.2} />
              Ir
            </button>
          </div>

          {classes.length > 0 && (
            <>
              <div style={{ height: 1, background: "var(--hairline)", margin: "10px 0" }} />
              <p className="eyebrow" style={{ marginBottom: 8 }}>TUS CLASES AQUÍ</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {classes.slice(0, 4).map(c => {
                  const ss = window.subj(c.sid);
                  return (
                    <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: ss.color }} />
                      <span style={{ flex: 1, color: "var(--text)", fontWeight: 500 }}>{ss.short}</span>
                      <span style={{ color: "var(--text-3)" }}>{c.day} · {c.s}:00 · {c.room}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Building list */}
        <p className="eyebrow" style={{ margin: "18px 18px 8px" }}>EDIFICIOS</p>
        <div style={{ margin: "0 18px", display: "flex", flexDirection: "column", gap: 6 }}>
          {window.BUILDINGS.map(b => (
            <button key={b.id} onClick={() => setSel(b.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
              borderRadius: 12, background: sel === b.id ? "var(--surface-2)" : "transparent",
              textAlign: "left",
            }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: b.hue, color: "#fff", fontWeight: 700, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {b.id}
              </div>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{b.name}</span>
              <Icon.chevR size={14} stroke={1.5} style={{ color: "var(--text-3)" }} />
            </button>
          ))}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SOCIAL — peers list
// ──────────────────────────────────────────────────────────────
function SocialScreen({ onBack, sim }) {
  const [filter, setFilter] = React.useState("all");
  const filtered = window.FRIENDS.filter(f => filter === "all" ? true : filter === "now" ? f.online : f.career === window.STUDENT.career);

  return (
    <div className="screen">
      <TopBar title="Compañeros" subtitle={`${window.FRIENDS.length} contactos`} onBack={onBack} action={
        <button className="iconbtn"><Icon.search size={18} /></button>
      } />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>
        <div style={{ marginBottom: 14 }}>
          <Segmented
            value={filter}
            onChange={setFilter}
            options={[
              { id: "all",    label: "Todos" },
              { id: "now",    label: "En línea" },
              { id: "career", label: `Mismo ${window.STUDENT.career}` },
            ]}
          />
        </div>

        {/* Spotlight: peers in the same class right now */}
        <div className="card" style={{ padding: 14, marginBottom: 16, background: "var(--accent-tint)", borderColor: "transparent" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <Icon.sparkle size={14} stroke={2.4} style={{ color: "var(--accent)" }} />
            <p className="eyebrow" style={{ color: "var(--accent)" }}>EN CLASE CONTIGO AHORA</p>
          </div>
          <div style={{ display: "flex", gap: -10 }}>
            {window.FRIENDS.slice(0, 4).map((f, i) => (
              <div key={f.id} style={{ marginLeft: i ? -10 : 0 }}>
                <Avatar initials={f.initials} color={f.color} size={32} ring />
              </div>
            ))}
            <div style={{ marginLeft: 8, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <p style={{ fontSize: 13, fontWeight: 700 }}>4 compañeros</p>
              <p style={{ fontSize: 11, color: "var(--text-2)" }}>Diseño de Bases · 215, CI</p>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(f => (
            <div key={f.id} className="card" style={{ padding: 12, display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar initials={f.initials} color={f.color} size={44} online={f.online} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <h5 style={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</h5>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>{f.handle}</span>
                </div>
                <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>
                  {f.career} · Sem {f.sem} · GPA <span className="mono">{f.gpa.toFixed(1)}</span>
                </p>
                <div style={{ display: "flex", gap: 4, marginTop: 5 }}>
                  {f.shared.slice(0, 3).map(sid => {
                    const ss = window.subj(sid);
                    return (
                      <span key={sid} style={{
                        fontSize: 10, padding: "2px 6px", borderRadius: 6,
                        background: ss.color + "22", color: ss.color, fontWeight: 600,
                      }}>{ss.short}</span>
                    );
                  })}
                </div>
              </div>
              <button className="btn btn-pill" style={{ background: "var(--accent-tint)", color: "var(--accent)", border: 0 }}>
                Ver
              </button>
            </div>
          ))}
        </div>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SHARE — schedule as public link
// ──────────────────────────────────────────────────────────────
function ShareSheetContent({ onClose }) {
  const link = "horario.app/bramen-4cv40-2026a";
  return (
    <div style={{ padding: "0 22px 28px" }}>
      <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", marginBottom: 6 }}>
        Compartir mi horario
      </h3>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 16 }}>
        Genera un link público o un QR para que tus compañeros sincronicen su semana con la tuya.
      </p>

      {/* QR */}
      <div className="card" style={{ padding: 22, marginBottom: 14, alignItems: "center", display: "flex", flexDirection: "column" }}>
        <div style={{
          width: 188, height: 188, padding: 12,
          background: "var(--surface-solid)", borderRadius: 16,
        }}>
          <svg viewBox="0 0 21 21" width="100%" height="100%" style={{ color: "var(--text)" }}>
            {/* Generated pseudo QR — just decorative */}
            {Array.from({ length: 21 }).map((_, r) =>
              Array.from({ length: 21 }).map((__, c) => {
                // 3 corner anchors
                const corner = (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
                const inner = (r === 0 || r === 6 || c === 0 || c === 6) && r < 7 && c < 7;
                const inner2 = (r === 0 || r === 6 || c === 14 || c === 20) && r < 7 && c > 13;
                const inner3 = (r === 14 || r === 20 || c === 0 || c === 6) && r > 13 && c < 7;
                const fill = corner ? (inner || inner2 || inner3 || (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= 16 && c <= 18) || (r >= 16 && r <= 18 && c >= 2 && c <= 4)) : (((r * 7 + c * 13 + r * c) % 3) === 0);
                if (!fill) return null;
                return <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="currentColor" />;
              })
            )}
          </svg>
        </div>
        <p style={{ fontSize: 12.5, fontWeight: 600, marginTop: 12, color: "var(--text-2)" }}>{link}</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button className="btn" style={{ flex: 1 }}>
          <Icon.copy size={14} /> Copiar link
        </button>
        <button className="btn btn-primary" style={{ flex: 1 }}>
          <Icon.share size={14} /> Compartir
        </button>
      </div>

      {/* Options */}
      <p className="eyebrow" style={{ marginBottom: 8 }}>INCLUIR</p>
      <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
        {[
          { label: "Horario semanal", on: true },
          { label: "Salones y edificios", on: true },
          { label: "Calificaciones", on: false },
          { label: "Faltas", on: false },
        ].map((row, i) => (
          <div key={i} style={{
            padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center",
            borderTop: i ? ".5px solid var(--hairline)" : "none",
          }}>
            <span style={{ fontSize: 13.5 }}>{row.label}</span>
            <span style={{
              width: 36, height: 22, borderRadius: 999,
              background: row.on ? "var(--accent)" : "var(--mute)",
              position: "relative", transition: "background .15s",
            }}>
              <span style={{
                position: "absolute", top: 2, left: row.on ? 16 : 2,
                width: 18, height: 18, borderRadius: "50%", background: "#fff",
                transition: "left .15s",
              }} />
            </span>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11.5, color: "var(--text-3)", textAlign: "center" }}>
        El link caduca en 30 días · Solo lectura
      </p>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SETTINGS — themes & appearance
// ──────────────────────────────────────────────────────────────
function ThemesScreen({ onBack, theme, setTheme }) {
  const themes = [
    { id: "glacier", name: "Claro", desc: "Vidrio frío sobre blanco hielo" },
    { id: "onyx",    name: "Onyx",  desc: "Oscuro de contraste alto" },
  ];
  return (
    <div className="screen">
      <TopBar title="Apariencia" onBack={onBack} />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>
        <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 16 }}>
          3 temas curados, inspirados en Apple e Igloo. Cada uno cuida tipografía, contraste y profundidad.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {themes.map(t => {
            const on = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className="card"
                style={{
                  padding: 0, display: "flex", flexDirection: "column", overflow: "hidden",
                  textAlign: "left", border: on ? `1px solid var(--accent)` : ".5px solid var(--hairline)",
                }}
              >
                <ThemePreview themeId={t.id} />
                <div style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 700 }}>{t.name}</h4>
                    <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>{t.desc}</p>
                  </div>
                  {on ? (
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      background: "var(--accent)", color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon.check size={14} stroke={3} />
                    </div>
                  ) : (
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      border: "1.5px solid var(--hairline)",
                    }} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Accessibility section */}
        <p className="eyebrow" style={{ marginTop: 20, marginBottom: 8 }}>ACCESIBILIDAD</p>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {[
            { label: "Texto más grande", on: false },
            { label: "Reducir transparencias", on: false },
            { label: "Reducir movimiento", on: false },
          ].map((r, i) => (
            <div key={i} style={{
              padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center",
              borderTop: i ? ".5px solid var(--hairline)" : "none",
            }}>
              <span style={{ fontSize: 13.5 }}>{r.label}</span>
              <span style={{
                width: 36, height: 22, borderRadius: 999, background: r.on ? "var(--accent)" : "var(--mute)",
                position: "relative",
              }}>
                <span style={{ position: "absolute", top: 2, left: r.on ? 16 : 2, width: 18, height: 18, borderRadius: "50%", background: "#fff" }} />
              </span>
            </div>
          ))}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

// Theme preview — a stylized strip with sample chrome
function ThemePreview({ themeId }) {
  const bg = themeId === "glacier" ? "linear-gradient(140deg, #f7f9fc, #dde4ee)" :
                                     "linear-gradient(140deg, #15191f, #07090d)";
  const text = themeId === "glacier" ? "#0b1018" : "#f0f3f8";
  const accent = themeId === "glacier" ? "#1f6feb" : "#5b9eff";
  const surface = themeId === "glacier" ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.06)";
  return (
    <div style={{ background: bg, padding: 16, position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: -30, right: -20, width: 120, height: 120,
        background: `radial-gradient(closest-side, ${accent}44, transparent)`,
      }} />
      <div style={{
        background: surface, backdropFilter: "blur(12px)", border: ".5px solid rgba(255,255,255,0.1)",
        borderRadius: 12, padding: 10, marginBottom: 6,
      }}>
        <p style={{ fontSize: 9, color: text, opacity: 0.55, fontWeight: 600, letterSpacing: "0.06em", marginBottom: 2 }}>EN CLASE · 12 MIN</p>
        <p style={{ fontSize: 13, color: text, fontWeight: 700 }}>Diseño de Bases</p>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <span style={{ padding: "3px 8px", borderRadius: 999, background: accent, color: themeId === "glacier" ? "#fff" : "#000", fontSize: 9, fontWeight: 700 }}>Hoy</span>
        <span style={{ padding: "3px 8px", borderRadius: 999, background: surface, color: text, fontSize: 9, fontWeight: 600 }}>Mañana</span>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// PROFILE
// ──────────────────────────────────────────────────────────────
function ProfileScreen({ onBack }) {
  const u = window.STUDENT;
  return (
    <div className="screen">
      <TopBar title="Perfil" onBack={onBack} action={<button className="iconbtn"><Icon.edit size={18} /></button>} />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 0 22px" }}>
          <Avatar initials={u.initials} color="var(--accent)" size={92} />
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", marginTop: 14 }}>{u.name}</h2>
          <p style={{ fontSize: 13, color: "var(--text-3)" }}>{u.handle} · {u.email}</p>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <span className="chip"><Icon.book size={11} stroke={2} /> {u.career}</span>
            <span className="chip"><Icon.layers size={11} stroke={2} /> Sem {u.semester}</span>
            <span className="chip"><Icon.users size={11} stroke={2} /> {u.group}</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
          {[
            { v: u.gpa.toFixed(1), l: "Promedio" },
            { v: "9",     l: "Materias" },
            { v: "12",    l: "Racha" },
          ].map((it, i) => (
            <div key={i} className="card" style={{ padding: 12, textAlign: "center" }}>
              <span className="display" style={{ fontSize: 28, color: "var(--accent)" }}>{it.v}</span>
              <p style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{it.l}</p>
            </div>
          ))}
        </div>

        <p className="eyebrow" style={{ marginBottom: 8 }}>TRAYECTORIA</p>
        <div className="card" style={{ padding: 14, marginBottom: 18 }}>
          <Sparkline values={[7.2, 7.5, 7.8, 8.0, 7.9, 8.2]} color="var(--accent)" width={300} height={48} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10.5, color: "var(--text-3)" }}>
            <span>S1</span><span>S2</span><span>S3</span><span>S4</span><span>S5</span><span>S6</span>
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {[
            { icon: Icon.award,     l: "Logros",          v: "12" },
            { icon: Icon.bookmark,  l: "Notas guardadas", v: "47" },
            { icon: Icon.bell,      l: "Notificaciones",  v: "" },
            { icon: Icon.settings,  l: "Configuración",   v: "" },
          ].map((it, i) => {
            const IconC = it.icon;
            return (
              <button key={i} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 12,
                padding: "12px 14px", textAlign: "left",
                borderTop: i ? ".5px solid var(--hairline)" : "none",
              }}>
                <IconC size={18} stroke={1.8} style={{ color: "var(--text-2)" }} />
                <span style={{ flex: 1, fontSize: 13.5 }}>{it.l}</span>
                {it.v && <span style={{ fontSize: 12, color: "var(--text-3)" }}>{it.v}</span>}
                <Icon.chevR size={14} stroke={1.5} style={{ color: "var(--text-3)" }} />
              </button>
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
  More: MoreScreen,
  Calc: CalcScreen,
  Map: MapScreen,
  Social: SocialScreen,
  ShareSheetContent: ShareSheetContent,
  Themes: ThemesScreen,
  Profile: ProfileScreen,
});
