// horario — Asistencia (log de faltas por materia con alertas hacia el NA).
// Lee window.ATTENDANCE + window.SUBJECTS. Persiste en localStorage para que
// el alumno pueda registrar nuevas faltas localmente sin tocar la data seed.

const { Icon: AttIcon, TopBar: AttTopBar } = window;

const ATT_STATUS_META = {
  absent:    { label: "Falta",      icon: "x",     color: "#d63939" },
  late:      { label: "Retardo",    icon: "clock", color: "#f59e0b" },
  justified: { label: "Justificada",icon: "check", color: "#16a34a" },
  present:   { label: "Asistencia", icon: "check", color: "#16a34a" },
};

const ATT_STORAGE_KEY = "horario_attendance_v1";

const attFmtDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  return new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short" }).format(d);
};

const attTodayISO = () => {
  const d = new Date(2026, 4, 16); // sim today, aligned with the rest of the app
  return d.toISOString().slice(0, 10);
};

const attDaysSince = (iso) => {
  if (!iso) return null;
  const a = new Date(iso + "T12:00:00");
  const b = new Date(attTodayISO() + "T12:00:00");
  return Math.round((b - a) / 86400000);
};

function AttendanceScreen({ onBack, onOpenSubject, notify }) {
  const seed = window.ATTENDANCE || {};

  const [attendance, setAttendance] = React.useState(() => {
    try {
      const saved = localStorage.getItem(ATT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") return { ...seed, ...parsed };
      }
    } catch (err) {}
    return { ...seed };
  });

  React.useEffect(() => {
    try { localStorage.setItem(ATT_STORAGE_KEY, JSON.stringify(attendance)); } catch (err) {}
  }, [attendance]);

  const [filter, setFilter] = React.useState("all");       // all | risk | justified | clean
  const [expanded, setExpanded] = React.useState(null);    // sid currently expanded
  const [composerFor, setComposerFor] = React.useState(null); // sid → open inline composer
  const [draft, setDraft] = React.useState({ date: attTodayISO(), status: "absent", reason: "" });

  const subjectIds = Object.keys(window.SUBJECTS);

  // Per-subject computed stats
  const stats = React.useMemo(() => {
    const out = {};
    subjectIds.forEach(sid => {
      const log = (attendance[sid] || []).slice().sort((a, b) => b.date.localeCompare(a.date));
      const counts = window.countAbsences(log);
      const last = log.find(e => e.status !== "present");
      out[sid] = {
        log,
        counts,
        last,
        atRisk: counts.unjustified >= window.ABSENCE_LIMIT - 1,
        failed: counts.unjustified >= window.ABSENCE_LIMIT,
      };
    });
    return out;
  }, [attendance]);

  const totals = subjectIds.reduce((acc, sid) => {
    const s = stats[sid];
    acc.unjustified += s.counts.unjustified;
    acc.justified   += s.counts.justified;
    acc.late        += s.counts.late;
    if (s.failed) acc.failedCount += 1;
    if (s.atRisk && !s.failed) acc.riskCount += 1;
    return acc;
  }, { unjustified: 0, justified: 0, late: 0, failedCount: 0, riskCount: 0 });

  const visibleSubjects = subjectIds.filter(sid => {
    const s = stats[sid];
    if (filter === "all")       return true;
    if (filter === "risk")      return s.atRisk;
    if (filter === "justified") return s.counts.justified > 0;
    if (filter === "clean")     return s.counts.unjustified === 0 && s.counts.late === 0;
    return true;
  }).sort((a, b) => {
    // Higher risk first
    return stats[b].counts.unjustified - stats[a].counts.unjustified;
  });

  const openComposer = (sid) => {
    setComposerFor(sid);
    setExpanded(sid);
    setDraft({ date: attTodayISO(), status: "absent", reason: "" });
  };

  const saveEntry = (sid) => {
    if (!draft.date) {
      notify?.("Necesitas una fecha", "error");
      return;
    }
    const entry = { ...draft };
    setAttendance(prev => {
      const list = prev[sid] || [];
      // Replace existing entry for same date, or append
      const filtered = list.filter(e => e.date !== entry.date);
      return { ...prev, [sid]: [entry, ...filtered] };
    });
    window.BackendAPI?.saveAttendance?.(sid, entry);
    setComposerFor(null);
    notify?.(`Registro guardado en ${window.subj(sid).short}`, "success");
  };

  const deleteEntry = (sid, date) => {
    setAttendance(prev => ({
      ...prev,
      [sid]: (prev[sid] || []).filter(e => e.date !== date),
    }));
    window.BackendAPI?.deleteAttendance?.(sid, date);
    notify?.("Eliminado", "info");
  };

  return (
    <div className="screen">
      <AttTopBar
        title="Asistencia"
        subtitle="POR MATERIA"
        onBack={onBack}
      />

      <div className="screen-body hs" style={{ padding: "8px 0 var(--tabbar-reserved)" }}>
        {/* Hero header */}
        <div style={{ margin: "0 18px 12px" }}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>CONTROL DE FALTAS</p>
          <h2 style={{ fontSize: "var(--text-h2)", lineHeight: 1.05, letterSpacing: "-0.035em", marginBottom: 7 }}>
            Tus faltas y retardos
          </h2>
          <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.45 }}>
            UPIICSA: 3 faltas no justificadas dan NA. Cuida tus parciales.
          </p>
        </div>

        {/* Summary card */}
        <div className="card" style={{ margin: "0 18px 12px", padding: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            <div>
              <p className="eyebrow" style={{ fontSize: 9.5, marginBottom: 3 }}>NO JUSTIF.</p>
              <strong style={{ fontSize: 22, color: totals.unjustified > 0 ? "var(--danger)" : "var(--text)", fontVariantNumeric: "tabular-nums" }}>
                {totals.unjustified}
              </strong>
            </div>
            <div>
              <p className="eyebrow" style={{ fontSize: 9.5, marginBottom: 3 }}>JUSTIFIC.</p>
              <strong style={{ fontSize: 22, color: "var(--success)", fontVariantNumeric: "tabular-nums" }}>
                {totals.justified}
              </strong>
            </div>
            <div>
              <p className="eyebrow" style={{ fontSize: 9.5, marginBottom: 3 }}>RETARDOS</p>
              <strong style={{ fontSize: 22, color: "var(--warn)", fontVariantNumeric: "tabular-nums" }}>
                {totals.late}
              </strong>
            </div>
          </div>
          {(totals.failedCount > 0 || totals.riskCount > 0) && (
            <div style={{
              marginTop: 12, padding: "10px 12px", borderRadius: 12,
              background: totals.failedCount > 0 ? "rgba(214,57,57,.10)" : "rgba(245,158,11,.12)",
              border: `.5px solid ${totals.failedCount > 0 ? "rgba(214,57,57,.28)" : "rgba(245,158,11,.32)"}`,
              display: "flex", gap: 10, alignItems: "center",
            }}>
              <AttIcon.alert size={16} stroke={2} style={{ color: totals.failedCount > 0 ? "var(--danger)" : "var(--warn)", flexShrink: 0 }} />
              <p style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 600, lineHeight: 1.4 }}>
                {totals.failedCount > 0 && (
                  <><strong style={{ color: "var(--danger)" }}>{totals.failedCount} materia{totals.failedCount === 1 ? "" : "s"} con NA</strong> · </>
                )}
                {totals.riskCount > 0 && (
                  <><strong style={{ color: "var(--warn)" }}>{totals.riskCount} en riesgo</strong> (2 faltas)</>
                )}
              </p>
            </div>
          )}
        </div>

        {/* Filter chips */}
        <div className="hs scroll-row" style={{ margin: "0 18px 12px" }}>
          {[
            { id: "all",       label: "Todas" },
            { id: "risk",      label: "En riesgo" },
            { id: "justified", label: "Con justificadas" },
            { id: "clean",     label: "Sin faltas" },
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

        {/* Subject rows */}
        {visibleSubjects.length === 0 ? (
          <div className="card" style={{ margin: "0 18px", padding: 28, textAlign: "center" }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "var(--accent-tint)",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              <AttIcon.check size={26} stroke={1.6} style={{ color: "var(--accent)" }} />
            </div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Sin coincidencias</h4>
            <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.5 }}>
              Cambia el filtro para ver más materias.
            </p>
          </div>
        ) : (
          <div className="motion-stagger" style={{ margin: "0 18px", display: "flex", flexDirection: "column", gap: 10 }}>
            {visibleSubjects.map((sid, idx) => {
              const ss = window.subj(sid);
              const s = stats[sid];
              const isOpen = expanded === sid;
              const unjust = s.counts.unjustified;
              const progressColor = s.failed ? "var(--danger)" : unjust === 2 ? "var(--warn)" : unjust === 1 ? "var(--accent)" : "var(--success)";
              const progressPct = Math.min(unjust / window.ABSENCE_LIMIT, 1) * 100;

              return (
                <div key={sid} className="card" style={{ padding: 0, overflow: "hidden", "--i": idx }}>
                  <button
                    onClick={() => setExpanded(isOpen ? null : sid)}
                    style={{
                      width: "100%", padding: 14, textAlign: "left",
                      display: "flex", flexDirection: "column", gap: 10,
                      background: "transparent",
                    }}
                    aria-expanded={isOpen}
                  >
                    <div style={{ display: "flex", gap: 12, alignItems: "center", width: "100%" }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: 11,
                        background: ss.color + "22", color: ss.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, fontWeight: 800, fontSize: 13,
                      }}>{ss.code}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h5 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 2 }}>
                          {ss.short}
                        </h5>
                        <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>
                          {s.last
                            ? `Última: ${attFmtDate(s.last.date)} · hace ${attDaysSince(s.last.date)} d`
                            : "Sin faltas registradas"}
                        </p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <span style={{
                          fontSize: 22, fontWeight: 800,
                          color: progressColor,
                          fontVariantNumeric: "tabular-nums",
                          letterSpacing: "-0.02em",
                        }}>
                          {unjust}<span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 600 }}>/{window.ABSENCE_LIMIT}</span>
                        </span>
                        {s.failed && (
                          <div style={{ fontSize: 9.5, fontWeight: 800, color: "var(--danger)", letterSpacing: "0.08em", marginTop: -2 }}>NA</div>
                        )}
                      </div>
                      <AttIcon.chevD
                        size={16} stroke={1.6}
                        style={{
                          color: "var(--text-3)", flexShrink: 0,
                          transition: "transform .18s",
                          transform: isOpen ? "rotate(-180deg)" : "none",
                        }}
                      />
                    </div>

                    {/* Progress bar */}
                    <div style={{
                      width: "100%", height: 6, borderRadius: 999,
                      background: "var(--surface-2)", overflow: "hidden",
                    }}>
                      <div style={{
                        width: `${progressPct}%`, height: "100%",
                        background: progressColor,
                        transition: "width .25s ease, background .2s ease",
                      }} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="fade-in" style={{ padding: "0 14px 14px", borderTop: ".5px solid var(--hairline)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0 8px" }}>
                        <p className="eyebrow">REGISTRO ({s.log.length})</p>
                        <button
                          onClick={(e) => { e.stopPropagation(); openComposer(sid); }}
                          className="chip chip-accent"
                          style={{ paddingLeft: 8, paddingRight: 10 }}
                        >
                          <AttIcon.plus size={12} stroke={2.2} />
                          Registrar
                        </button>
                      </div>

                      {composerFor === sid && (
                        <div className="fade-in" style={{
                          background: "var(--surface-2)", padding: 12, borderRadius: 12,
                          marginBottom: 10, display: "flex", flexDirection: "column", gap: 8,
                        }}>
                          <div style={{ display: "flex", gap: 8 }}>
                            <input
                              type="date"
                              value={draft.date}
                              onChange={(e) => setDraft(d => ({ ...d, date: e.target.value }))}
                              style={{
                                flex: 1, background: "var(--surface-solid)", border: ".5px solid var(--hairline)",
                                borderRadius: 10, padding: "8px 10px", fontSize: 13, color: "var(--text)", outline: "none",
                              }}
                            />
                            <select
                              value={draft.status}
                              onChange={(e) => setDraft(d => ({ ...d, status: e.target.value }))}
                              style={{
                                background: "var(--surface-solid)", border: ".5px solid var(--hairline)",
                                borderRadius: 10, padding: "8px 10px", fontSize: 13, color: "var(--text)", outline: "none",
                              }}
                            >
                              <option value="absent">Falta</option>
                              <option value="late">Retardo</option>
                              <option value="justified">Justificada</option>
                              <option value="present">Asistencia</option>
                            </select>
                          </div>
                          {(draft.status === "justified" || draft.status === "late") && (
                            <input
                              type="text"
                              placeholder="Motivo (opcional)"
                              value={draft.reason}
                              onChange={(e) => setDraft(d => ({ ...d, reason: e.target.value }))}
                              style={{
                                background: "var(--surface-solid)", border: ".5px solid var(--hairline)",
                                borderRadius: 10, padding: "8px 10px", fontSize: 13, color: "var(--text)", outline: "none",
                              }}
                            />
                          )}
                          <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                            <button
                              onClick={() => setComposerFor(null)}
                              style={{ flex: 1, padding: "8px 12px", borderRadius: 10, background: "transparent", fontSize: 13, fontWeight: 600, color: "var(--text-3)" }}
                            >Cancelar</button>
                            <button
                              onClick={() => saveEntry(sid)}
                              className="btn btn-primary"
                              style={{ flex: 1, padding: "8px 12px", borderRadius: 10, fontSize: 13 }}
                            >Guardar</button>
                          </div>
                        </div>
                      )}

                      {s.log.length === 0 ? (
                        <p style={{ fontSize: 12.5, color: "var(--text-3)", padding: "8px 0" }}>
                          Sin registros. Tu asistencia está limpia.
                        </p>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          {s.log.map((entry, i) => {
                            const meta = ATT_STATUS_META[entry.status] || ATT_STATUS_META.absent;
                            const IconC = AttIcon[meta.icon] || AttIcon.x;
                            return (
                              <div
                                key={entry.date + i}
                                style={{
                                  display: "flex", gap: 10, alignItems: "center",
                                  padding: "8px 4px",
                                }}
                              >
                                <div style={{
                                  width: 28, height: 28, borderRadius: 9,
                                  background: meta.color + "1f", color: meta.color,
                                  display: "flex", alignItems: "center", justifyContent: "center",
                                  flexShrink: 0,
                                }}>
                                  <IconC size={14} stroke={2.2} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
                                    {meta.label} · <span style={{ color: "var(--text-3)", fontWeight: 500 }}>{attFmtDate(entry.date)}</span>
                                  </p>
                                  {entry.reason && (
                                    <p style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.4 }}>
                                      {entry.reason}
                                    </p>
                                  )}
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); deleteEntry(sid, entry.date); }}
                                  className="iconbtn-flat"
                                  aria-label="Eliminar"
                                  style={{ flexShrink: 0, padding: 6 }}
                                >
                                  <AttIcon.trash size={14} stroke={1.6} style={{ color: "var(--text-3)" }} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <button
                        onClick={(e) => { e.stopPropagation(); onOpenSubject?.(sid); }}
                        style={{
                          width: "100%", marginTop: 10, padding: "9px 12px",
                          background: "var(--surface-2)", borderRadius: 10,
                          fontSize: 12.5, fontWeight: 600, color: "var(--text-2)",
                          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                        }}
                      >
                        Abrir {ss.short}
                        <AttIcon.chevR size={14} stroke={1.8} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Attendance = AttendanceScreen;
