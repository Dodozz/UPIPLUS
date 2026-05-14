// horario — Screens: Subjects list + Subject Detail

const { Icon, Avatar, GradeBar, TopBar, Sparkline, Segmented } = window;

// ──────────────────────────────────────────────────────────────
// SUBJECTS LIST
// ──────────────────────────────────────────────────────────────
function SubjectsScreen({ onOpenSubject }) {
  const [filter, setFilter] = React.useState("all");
  const items = Object.keys(window.SUBJECTS);
  const filtered = items.filter(sid => {
    const st = window.SUBJECT_STATE[sid];
    const a = window.avg(st);
    if (filter === "risk")    return (a != null && a < 6.5) || st.absences >= 3;
    if (filter === "exams")   return st.nextEval?.daysNum <= 10 || parseInt(st.nextEval?.in) <= 10;
    if (filter === "pending") return st.pending > 0;
    return true;
  });

  return (
    <div className="screen">
      <TopBar
        title="Materias"
        action={
          <button className="iconbtn" title="Filtrar"><Icon.filter size={18} /></button>
        }
      />
      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>
        {/* Filter chips */}
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          {[
            { id: "all",     label: "Todas" },
            { id: "exams",   label: "Próximos exámenes" },
            { id: "pending", label: "Con pendientes" },
            { id: "risk",    label: "En riesgo" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={filter === f.id ? "chip chip-accent" : "chip"}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(sid => (
            <SubjectRow key={sid} sid={sid} onClick={() => onOpenSubject(sid)} />
          ))}
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function SubjectRow({ sid, onClick }) {
  const s   = window.subj(sid);
  const st  = window.SUBJECT_STATE[sid];
  const a   = window.avg(st);
  const need = window.needed(st);
  const status =
    a == null       ? { col: "var(--text-3)", txt: "Sin calificaciones" } :
    a < 5           ? { col: "var(--danger)", txt: "Crítico" } :
    a < 6.5         ? { col: "var(--warn)",   txt: "En riesgo" } :
    a < 8           ? { col: "var(--text-2)", txt: "Estable" } :
                      { col: "var(--success)",txt: "Excelente" };

  return (
    <button className="card" onClick={onClick} style={{
      padding: 14, display: "flex", gap: 12, alignItems: "stretch", textAlign: "left",
    }}>
      <div className="stripe" style={{ background: s.color, width: 3 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.015em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {s.name}
          </h4>
          <span className="display" style={{ fontSize: 22, color: status.col, marginLeft: 8 }}>
            {a != null ? a.toFixed(1) : "—"}
          </span>
        </div>
        <p style={{ fontSize: 11.5, color: "var(--text-3)", marginBottom: 8 }}>
          {s.prof}
        </p>
        <GradeBar value={a != null ? a.toString() : ""} height={4} />
        <div style={{ display: "flex", gap: 10, marginTop: 8, fontSize: 11, color: "var(--text-3)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Icon.alert size={11} stroke={2} /> {st.absences} faltas
          </span>
          {st.pending > 0 && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon.flag size={11} stroke={2} /> {st.pending} pend.
            </span>
          )}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, marginLeft: "auto", color: status.col, fontWeight: 600 }}>
            {status.txt}
          </span>
        </div>
      </div>
    </button>
  );
}

// ──────────────────────────────────────────────────────────────
// SUBJECT DETAIL
// ──────────────────────────────────────────────────────────────
function SubjectDetail({ sid, onBack, onOpenMap, onOpenCalc, onNewNote, notes }) {
  const s  = window.subj(sid);
  const st = window.SUBJECT_STATE[sid];
  const [tab, setTab] = React.useState("resumen");
  const a    = window.avg(st);
  const need = window.needed(st);
  const classes = window.SCHED.filter(c => c.sid === sid);
  const trend = [
    parseFloat(st.p1)||0,
    parseFloat(st.p2)||0,
    ...(st.p3 ? [parseFloat(st.p3)] : []),
  ];

  return (
    <div className="screen">
      <TopBar
        title={s.short}
        subtitle={`${s.code} · ${s.prof.split(" ").slice(0,2).join(" ")}`}
        onBack={onBack}
        action={<button className="iconbtn"><Icon.more size={18} /></button>}
      />
      <div className="screen-body hs" style={{ padding: "0 18px 110px" }}>

        {/* Hero — big number + color */}
        <div style={{
          position: "relative", padding: "20px 18px", borderRadius: 22, marginBottom: 14,
          background: `linear-gradient(140deg, ${s.color}, ${s.color}cc)`,
          color: "#fff", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%",
            background: "rgba(255,255,255,0.12)", pointerEvents: "none",
          }} />
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", opacity: 0.85, marginBottom: 6 }}>
            PROMEDIO ACTUAL
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span className="display" style={{ fontSize: 80, color: "#fff" }}>{a != null ? a.toFixed(1) : "—"}</span>
            <Sparkline values={trend.length > 1 ? trend : [trend[0], trend[0]]} color="rgba(255,255,255,.9)" width={92} height={36} />
          </div>
          <div style={{ marginTop: 10, display: "flex", gap: 14, fontSize: 12 }}>
            <span>{s.name}</span>
          </div>
          {need != null && need > 0 && (
            <div style={{ marginTop: 12, background: "rgba(255,255,255,.15)", padding: "8px 12px", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12.5 }}>
              <span style={{ opacity: 0.9 }}>Para aprobar necesitas en el 3°</span>
              <span style={{ fontWeight: 700, fontSize: 15 }} className="mono">{need.toFixed(1)} mín.</span>
            </div>
          )}
          {need === -1 && (
            <div style={{ marginTop: 12, background: "rgba(0,0,0,.2)", padding: "8px 12px", borderRadius: 12, fontSize: 12.5, fontWeight: 600 }}>
              ⚠️ Necesitas más de 10 en el 3° — repruebas.
            </div>
          )}
        </div>

        {/* Tabs */}
        <div style={{ marginBottom: 14 }}>
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { id: "resumen",     label: "Resumen" },
              { id: "parciales",   label: "Parciales" },
              { id: "asistencia",  label: "Asistencia" },
            ]}
          />
        </div>

        {tab === "resumen" && (
          <ResumenTab st={st} s={s} sid={sid} classes={classes} onOpenMap={onOpenMap} onOpenCalc={onOpenCalc} onNewNote={onNewNote} notes={notes} />
        )}
        {tab === "parciales" && (
          <ParcialesTab st={st} s={s} />
        )}
        {tab === "asistencia" && (
          <AsistenciaTab st={st} s={s} classes={classes} />
        )}

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function ResumenTab({ st, s, sid, classes, onOpenMap, onOpenCalc, onNewNote, notes = [] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Next eval banner */}
      <div className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: s.color + "22", color: s.color,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon.calendar size={20} stroke={2} />
        </div>
        <div style={{ flex: 1 }}>
          <p className="eyebrow">PRÓXIMA EVALUACIÓN</p>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{st.nextEval.type}</h4>
          <p style={{ fontSize: 12, color: "var(--text-3)" }}>{st.nextEval.date} · en {st.nextEval.in}</p>
        </div>
      </div>

      {/* Horario semanal de la materia */}
      <div className="card" style={{ padding: 14 }}>
        <p className="eyebrow" style={{ marginBottom: 10 }}>HORARIO SEMANAL</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {classes.map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 38, fontSize: 12.5, fontWeight: 700 }}>{c.day}</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{c.s}:00–{c.e}:00</span>
              <span style={{ flex: 1 }} />
              <button onClick={() => onOpenMap(c.bldg)} className="chip" style={{ cursor: "pointer" }}>
                <Icon.mapPin size={11} stroke={2} /> {c.bldg} · {c.room}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <button className="card" style={{ padding: 14, textAlign: "left" }} onClick={onOpenCalc}>
          <Icon.calendar size={18} stroke={1.8} style={{ color: "var(--accent)", marginBottom: 8 }} />
          <h5 style={{ fontSize: 13, fontWeight: 700 }}>Calculadora</h5>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>Simula tu nota final</p>
        </button>
        <button className="card" style={{ padding: 14, textAlign: "left" }} onClick={onNewNote}>
          <Icon.pen size={18} stroke={1.8} style={{ color: s.color, marginBottom: 8 }} />
          <h5 style={{ fontSize: 13, fontWeight: 700 }}>Nueva nota</h5>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>{notes.filter(n => n.sid === sid).length} apuntes</p>
        </button>
      </div>

      {/* Profesor */}
      <div className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar initials={s.prof.split(" ").map(w=>w[0]).slice(0,2).join("")} color={s.color} size={42} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="eyebrow">PROFESOR</p>
          <h4 style={{ fontSize: 13.5, fontWeight: 700, marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.prof}</h4>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>4.6 ★ · 24 calificaciones</p>
        </div>
        <button className="btn btn-pill" style={{ background: "var(--accent-tint)", color: "var(--accent)", border: 0 }}>
          Ver
        </button>
      </div>
    </div>
  );
}

function ParcialesTab({ st, s }) {
  const partials = [
    { id: "p1", label: "1º Parcial", value: st.p1, weight: "33%" },
    { id: "p2", label: "2º Parcial", value: st.p2, weight: "33%" },
    { id: "p3", label: "3º Parcial", value: st.p3, weight: "33%" },
  ];
  return (
    <div className="card" style={{ padding: 4 }}>
      {partials.map((p, i) => (
        <div key={p.id} style={{
          padding: "14px 16px",
          borderTop: i ? ".5px solid var(--hairline)" : "none",
          display: "flex", gap: 14, alignItems: "center",
        }}>
          <div style={{ flex: 1 }}>
            <h5 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>{p.label}</h5>
            <GradeBar value={p.value} height={4} />
          </div>
          <span className="display" style={{
            fontSize: 36, color: p.value ? (parseFloat(p.value)>=6 ? "var(--success)" : "var(--warn)") : "var(--text-3)",
            minWidth: 56, textAlign: "right",
          }}>
            {p.value || "—"}
          </span>
        </div>
      ))}
      <div style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: ".5px solid var(--hairline)", background: "var(--surface-2)", borderRadius: "0 0 14px 14px" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)" }}>Promedio</span>
        <span className="display" style={{ fontSize: 28, color: "var(--accent)" }}>
          {window.avg(st)?.toFixed(2) || "—"}
        </span>
      </div>
    </div>
  );
}

function AsistenciaTab({ st, s, classes }) {
  const total = classes.length * 14; // 14 weeks estimate per class slot
  const attended = total - st.absences;
  const pct = Math.round((attended / total) * 100);
  // Build a small calendar-style attendance grid
  const dots = Array.from({ length: 28 }, (_, i) => {
    // mark absences as failed
    if (i === 4 || i === 11 || (st.absences >= 2 && i === 17) || (st.absences >= 3 && i === 22)) return "miss";
    if (i >= 26) return "future";
    return "ok";
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="card" style={{ padding: 16 }}>
        <p className="eyebrow">ASISTENCIA</p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
          <span className="display" style={{ fontSize: 54, color: pct >= 80 ? "var(--success)" : "var(--warn)" }}>{pct}<span style={{ fontSize: 22, color: "var(--text-3)" }}>%</span></span>
          <span style={{ fontSize: 13, color: "var(--text-3)" }}>{st.absences} / {total} faltas</span>
        </div>
        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
          {dots.map((d, i) => (
            <div key={i} style={{
              aspectRatio: "1", borderRadius: 6,
              background: d === "ok" ? "var(--success)" : d === "miss" ? "var(--danger)" : "var(--surface-2)",
              opacity: d === "future" ? 0.5 : 1,
              border: d === "future" ? ".5px dashed var(--hairline)" : "none",
            }} />
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 12, fontSize: 11, color: "var(--text-3)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--success)" }} /> Asistencia
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--danger)" }} /> Falta
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--surface-2)", border: ".5px solid var(--hairline)" }} /> Por venir
          </span>
        </div>
      </div>

      {st.absences >= 3 && (
        <div className="card" style={{ padding: 14, borderColor: "var(--warn)", background: "rgba(217, 119, 6, 0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--warn)", marginBottom: 4 }}>
            <Icon.alert size={16} stroke={2} />
            <span className="eyebrow" style={{ color: "var(--warn)" }}>ATENCIÓN</span>
          </div>
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.5 }}>
            Estás cerca del límite de faltas (máx. {Math.floor(total*0.2)}). Una más y pierdes derecho a examen.
          </p>
        </div>
      )}
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Subjects = SubjectsScreen;
window.Screens.SubjectDetail = SubjectDetail;
