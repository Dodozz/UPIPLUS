// horario - Screens: Subjects list + Subject Detail

const { Icon, Avatar, GradeBar, TopBar, Sparkline, Segmented, Sheet } = window;

function SubjectsScreen({ onOpenSubject }) {
  const [filter, setFilter] = React.useState("all");
  const [sortBy, setSortBy] = React.useState("name");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const items = Object.keys(window.SUBJECTS);
  const filtered = items.filter(sid => {
    const st = window.SUBJECT_STATE[sid];
    const a = window.avg(st);
    if (filter === "risk") return (a != null && a < 6.5) || st.absences >= 3;
    if (filter === "exams") return st.nextEval?.daysNum <= 10 || parseInt(st.nextEval?.in) <= 10;
    if (filter === "pending") return st.pending > 0;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const sa = window.subj(a), sb = window.subj(b);
    const stA = window.SUBJECT_STATE[a], stB = window.SUBJECT_STATE[b];
    if (sortBy === "avgDesc") return (window.avg(stB) || 0) - (window.avg(stA) || 0);
    if (sortBy === "avgAsc") return (window.avg(stA) || 0) - (window.avg(stB) || 0);
    if (sortBy === "exam") return (parseInt(stA.nextEval?.in) || 999) - (parseInt(stB.nextEval?.in) || 999);
    if (sortBy === "abs") return (stB.absences || 0) - (stA.absences || 0);
    return sa.name.localeCompare(sb.name);
  });

  const sortOptions = [
    { id: "name", label: "Nombre (A-Z)" },
    { id: "avgDesc", label: "Promedio (mayor a menor)" },
    { id: "avgAsc", label: "Promedio (menor a mayor)" },
    { id: "exam", label: "Examen más próximo" },
    { id: "abs", label: "Más faltas primero" },
  ];

  return (
    <div className="screen">
      <TopBar
        title="Materias"
        action={
          <button className="iconbtn" title="Filtrar y ordenar" onClick={() => setSheetOpen(true)}>
            <Icon.filter size={18} />
          </button>
        }
      />
      <div className="screen-body hs screen-pad" style={{ paddingTop: 8 }}>
        <div className="hs scroll-row" style={{ marginBottom: 14 }}>
          {[
            { id: "all", label: "Todas" },
            { id: "exams", label: "Próximos exámenes" },
            { id: "pending", label: "Con pendientes" },
            { id: "risk", label: "En riesgo" },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={filter === f.id ? "chip chip-accent" : "chip"}
              style={{ flexShrink: 0 }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {sorted.length === 0 ? (
          <div className="card" style={{ padding: 28, textAlign: "center" }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "var(--accent-tint)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              <Icon.book size={26} stroke={1.6} style={{ color: "var(--accent)" }} />
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Sin materias con este filtro</h4>
            <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.5 }}>
              Cambia el filtro o el orden de arriba para verlas todas.
            </p>
          </div>
        ) : (
          <div className="motion-stagger" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sorted.map((sid, idx) => (
              <div key={sid} style={{ "--i": idx }}>
                <SubjectRow sid={sid} onClick={() => onOpenSubject(sid)} />
              </div>
            ))}
          </div>
        )}

        <div style={{ height: 8 }} />
      </div>

      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Ordenar materias">
        <div style={{ padding: "0 22px 24px" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>ORDENAR POR</p>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {sortOptions.map((opt, i) => (
              <button
                key={opt.id}
                onClick={() => { setSortBy(opt.id); setSheetOpen(false); }}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "13px 14px", textAlign: "left",
                  borderTop: i ? ".5px solid var(--hairline)" : "none",
                }}
              >
                <span style={{ flex: 1, fontSize: 13.5, color: "var(--text)" }}>{opt.label}</span>
                {sortBy === opt.id && (
                  <Icon.check size={16} stroke={2.4} style={{ color: "var(--accent)" }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </div>
  );
}

function SubjectRow({ sid, onClick }) {
  const s = window.subj(sid);
  const st = window.SUBJECT_STATE[sid];
  const a = window.avg(st);
  const status =
    a == null ? { col: "var(--text-3)", txt: "Sin calificaciones" } :
    a < 5 ? { col: "var(--danger)", txt: "Critico" } :
    a < 6.5 ? { col: "var(--warn)", txt: "En riesgo" } :
    a < 8 ? { col: "var(--text-2)", txt: "Estable" } :
    { col: "var(--success)", txt: "Excelente" };

  return (
    <button className="card" onClick={onClick} style={{
      width: "100%",
      padding: 14, display: "flex", gap: 12, alignItems: "stretch", textAlign: "left",
    }}>
      <div className="stripe" style={{ background: s.color, color: s.color }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.015em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {s.name}
          </h4>
          <span className="display" style={{ fontSize: 22, color: status.col, marginLeft: 8 }}>
            {a != null ? a.toFixed(1) : "-"}
          </span>
        </div>
        <p style={{ fontSize: 11.5, color: "var(--text-3)", marginBottom: 8 }}>{s.prof}</p>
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

function SubjectDetail({ sid, initialTab = "resumen", onBack, onOpenMap, onOpenCalc, onNewNote, updateSubjectState, notify, notes }) {
  const s = window.subj(sid);
  const st = window.SUBJECT_STATE[sid];
  const [tab, setTab] = React.useState(initialTab || "resumen");
  const [sheet, setSheet] = React.useState(null);

  React.useEffect(() => setTab(initialTab || "resumen"), [sid, initialTab]);

  const a = window.avg(st);
  const need = window.needed(st);
  const classes = window.SCHED.filter(c => c.sid === sid);
  const firstClass = classes[0];
  const trend = [
    parseFloat(st.p1) || 0,
    parseFloat(st.p2) || 0,
    ...(st.p3 ? [parseFloat(st.p3)] : []),
  ];
  const setSubjectPatch = (patch) => updateSubjectState?.(sid, patch);
  const closeAndRun = (fn) => {
    setSheet(null);
    fn?.();
  };

  return (
    <div className="screen">
      <TopBar
        title={s.short}
        subtitle={`${s.code} - ${s.prof.split(" ").slice(0, 2).join(" ")}`}
        onBack={onBack}
        action={<button className="iconbtn" onClick={() => setSheet("actions")} title="Acciones"><Icon.more size={18} /></button>}
      />
      <div className="screen-body hs screen-pad" style={{ paddingTop: 0 }}>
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
            <span className="display" style={{ fontSize: 80, color: "#fff" }}>{a != null ? a.toFixed(1) : "-"}</span>
            <Sparkline values={trend.length > 1 ? trend : [trend[0], trend[0]]} color="rgba(255,255,255,.9)" width={92} height={36} />
          </div>
          <div style={{ marginTop: 10, display: "flex", gap: 14, fontSize: 12 }}>
            <span>{s.name}</span>
          </div>
          {need != null && need > 0 && (
            <div style={{ marginTop: 12, background: "rgba(255,255,255,.15)", padding: "8px 12px", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12.5 }}>
              <span style={{ opacity: 0.9 }}>Para aprobar necesitas en el 3ro</span>
              <span style={{ fontWeight: 700, fontSize: 15 }} className="mono">{need.toFixed(1)} min.</span>
            </div>
          )}
          {need === -1 && (
            <div style={{ marginTop: 12, background: "rgba(0,0,0,.2)", padding: "8px 12px", borderRadius: 12, fontSize: 12.5, fontWeight: 600 }}>
              Necesitas mas de 10 en el 3ro.
            </div>
          )}
        </div>

        <div style={{ marginBottom: 14 }}>
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { id: "resumen", label: "Resumen" },
              { id: "parciales", label: "Parciales" },
              { id: "asistencia", label: "Asistencia" },
            ]}
          />
        </div>

        {tab === "resumen" && (
          <ResumenTab
            st={st}
            s={s}
            sid={sid}
            classes={classes}
            onOpenMap={onOpenMap}
            onOpenCalc={onOpenCalc}
            onNewNote={onNewNote}
            onOpenProfessor={() => setSheet("professor")}
            notes={notes}
          />
        )}
        {tab === "parciales" && (
          <ParcialesTab st={st} onUpdate={(field, value) => setSubjectPatch({ [field]: value })} />
        )}
        {tab === "asistencia" && (
          <AsistenciaTab
            st={st}
            classes={classes}
            onUpdateAbsences={(absences) => setSubjectPatch({ absences })}
          />
        )}

        <div style={{ height: 8 }} />
      </div>

      <Sheet
        open={!!sheet}
        onClose={() => setSheet(null)}
        title={sheet === "professor" ? "Profesor" : "Acciones"}
      >
        {sheet === "professor" ? (
          <div style={{ padding: "0 22px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="card" style={{ padding: 16, display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar initials={s.prof.split(" ").map(w => w[0]).slice(0, 2).join("")} color={s.color} size={52} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>{s.prof}</h3>
                <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3 }}>{s.name}</p>
              </div>
            </div>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              {[
                { label: "Calificacion promedio", value: "4.6 / 5" },
                { label: "Grupo", value: firstClass?.grp || "Sin grupo" },
                { label: "Clases por semana", value: `${classes.length}` },
              ].map((row, i) => (
                <div key={row.label} style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", gap: 12, borderTop: i ? ".5px solid var(--hairline)" : "none" }}>
                  <span style={{ fontSize: 13, color: "var(--text-2)" }}>{row.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{row.value}</span>
                </div>
              ))}
            </div>
            <button
              className="btn btn-primary"
              onClick={() => {
                navigator.clipboard?.writeText(s.prof);
                notify?.("Nombre del profesor copiado", "success");
              }}
              style={{ height: 44 }}
            >
              <Icon.copy size={14} /> Copiar nombre
            </button>
          </div>
        ) : (
          <div style={{ padding: "0 22px 26px", display: "grid", gap: 10 }}>
            <button className="btn btn-primary" style={{ height: 44 }} onClick={() => closeAndRun(onNewNote)}>
              <Icon.pen size={15} /> Nueva nota
            </button>
            <button className="btn" style={{ height: 44 }} onClick={() => closeAndRun(onOpenCalc)}>
              <Icon.zap size={15} /> Abrir calculadora
            </button>
            <button className="btn" style={{ height: 44 }} onClick={() => closeAndRun(() => onOpenMap(firstClass?.bldg))}>
              <Icon.map size={15} /> Ver edificio
            </button>
            <button className="btn" style={{ height: 44 }} onClick={() => closeAndRun(() => setTab("asistencia"))}>
              <Icon.alert size={15} /> Editar asistencia
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}

function ResumenTab({ st, s, sid, classes, onOpenMap, onOpenCalc, onNewNote, onOpenProfessor, notes = [] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {st.nextEval && (
        <div className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{
            width: 46, height: 46, borderRadius: 12,
            background: s.color + "22", color: s.color,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon.calendar size={20} stroke={2} />
          </div>
          <div style={{ flex: 1 }}>
            <p className="eyebrow">PROXIMA EVALUACION</p>
            <h4 style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{st.nextEval.type}</h4>
            <p style={{ fontSize: 12, color: "var(--text-3)" }}>{st.nextEval.date} - en {st.nextEval.in}</p>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 14 }}>
        <p className="eyebrow" style={{ marginBottom: 10 }}>HORARIO SEMANAL</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {classes.map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 38, fontSize: 12.5, fontWeight: 700 }}>{c.day}</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--text-2)" }}>{c.s}:00-{c.e}:00</span>
              <span style={{ flex: 1 }} />
              <button onClick={() => onOpenMap(c.bldg)} className="chip" style={{ cursor: "pointer" }}>
                <Icon.mapPin size={11} stroke={2} /> {c.bldg} - {c.room}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <button className="card" style={{ padding: 14, textAlign: "left" }} onClick={onOpenCalc}>
          <Icon.zap size={18} stroke={1.8} style={{ color: "var(--accent)", marginBottom: 8 }} />
          <h5 style={{ fontSize: 13, fontWeight: 700 }}>Calculadora</h5>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>Simula tu nota final</p>
        </button>
        <button className="card" style={{ padding: 14, textAlign: "left" }} onClick={onNewNote}>
          <Icon.pen size={18} stroke={1.8} style={{ color: s.color, marginBottom: 8 }} />
          <h5 style={{ fontSize: 13, fontWeight: 700 }}>Nueva nota</h5>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>{notes.filter(n => n.sid === sid).length} apuntes</p>
        </button>
      </div>

      <div className="card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar initials={s.prof.split(" ").map(w => w[0]).slice(0, 2).join("")} color={s.color} size={42} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="eyebrow">PROFESOR</p>
          <h4 style={{ fontSize: 13.5, fontWeight: 700, marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.prof}</h4>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>4.6 / 5 - 24 calificaciones</p>
        </div>
        <button className="btn btn-pill" onClick={onOpenProfessor} style={{ background: "var(--accent-tint)", color: "var(--accent)", border: 0 }}>
          Ver
        </button>
      </div>
    </div>
  );
}

function ParcialesTab({ st, onUpdate }) {
  const updatePartial = (field, value) => {
    if (value === "") {
      onUpdate?.(field, "");
      return;
    }
    const n = Number(value);
    if (Number.isNaN(n)) return;
    onUpdate?.(field, String(Math.max(0, Math.min(10, n))));
  };
  const partials = [
    { id: "p1", label: "1er Parcial", value: st.p1 },
    { id: "p2", label: "2do Parcial", value: st.p2 },
    { id: "p3", label: "3er Parcial", value: st.p3 },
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
          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={p.value || ""}
            onChange={(e) => updatePartial(p.id, e.target.value)}
            placeholder="-"
            className="display"
            style={{
              width: 70,
              border: 0,
              outline: "none",
              background: "transparent",
              fontSize: 34,
              color: p.value ? (parseFloat(p.value) >= 6 ? "var(--success)" : "var(--warn)") : "var(--text-3)",
              textAlign: "right",
            }}
          />
        </div>
      ))}
      <div style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: ".5px solid var(--hairline)", background: "var(--surface-2)", borderRadius: "0 0 14px 14px" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)" }}>Promedio</span>
        <span className="display" style={{ fontSize: 28, color: "var(--accent)" }}>
          {window.avg(st)?.toFixed(2) || "-"}
        </span>
      </div>
    </div>
  );
}

function AsistenciaTab({ st, classes, onUpdateAbsences }) {
  const total = Math.max(1, classes.length * 14);
  const absences = Math.max(0, Math.min(total, st.absences || 0));
  const attended = total - absences;
  const pct = Math.round((attended / total) * 100);
  const setAbsences = (next) => onUpdateAbsences?.(Math.max(0, Math.min(total, next)));
  const dots = Array.from({ length: 28 }, (_, i) => {
    if (i < absences) return "miss";
    if (i >= 26) return "future";
    return "ok";
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="card" style={{ padding: 16 }}>
        <p className="eyebrow">ASISTENCIA</p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 4 }}>
          <span className="display" style={{ fontSize: 54, color: pct >= 80 ? "var(--success)" : "var(--warn)" }}>{pct}<span style={{ fontSize: 22, color: "var(--text-3)" }}>%</span></span>
          <span style={{ fontSize: 13, color: "var(--text-3)" }}>{absences} / {total} faltas</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
          <button className="btn" onClick={() => setAbsences(absences - 1)}>
            <Icon.chevD size={14} /> Quitar falta
          </button>
          <button className="btn" onClick={() => setAbsences(absences + 1)}>
            <Icon.chevU size={14} /> Agregar falta
          </button>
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

      {absences >= 3 && (
        <div className="card" style={{ padding: 14, borderColor: "var(--warn)", background: "rgba(217, 119, 6, 0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--warn)", marginBottom: 4 }}>
            <Icon.alert size={16} stroke={2} />
            <span className="eyebrow" style={{ color: "var(--warn)" }}>ATENCION</span>
          </div>
          <p style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.5 }}>
            Estas cerca del limite de faltas (max. {Math.floor(total * 0.2)}). Una mas y pierdes derecho a examen.
          </p>
        </div>
      )}
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Subjects = SubjectsScreen;
window.Screens.SubjectDetail = SubjectDetail;
