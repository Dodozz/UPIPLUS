// Generated from screen-grades.jsx. Do not edit directly.
(() => {
// horario — Calificaciones (breakdown completo con promedio ponderado).
// Lee window.SUBJECT_STATE[sid].evaluations[]. Persiste ediciones inline en localStorage.

const {
  Icon: GrIcon,
  TopBar: GrTopBar
} = window;
const GR_STORAGE_KEY = "horario_grades_v1";
const GR_PASSING = 6.0;
const GR_ASSUME = 7; // for projection of missing scores

const grFmtScore = v => v == null || !Number.isFinite(parseFloat(v)) ? "—" : parseFloat(v).toFixed(1);
const grColorFor = avg => {
  if (avg == null) return "var(--text-3)";
  if (avg >= 9) return "#16a34a"; // green
  if (avg >= 8) return "var(--accent)";
  if (avg >= 7) return "#0ea5e9";
  if (avg >= GR_PASSING) return "var(--warn)";
  return "var(--danger)";
};
function GradesScreen({
  onBack,
  onOpenSubject,
  onOpenCalc,
  notify
}) {
  // We let evaluations be edited inline. Overrides persist in localStorage and
  // shadow the seed in SUBJECT_STATE without mutating the global.
  const [overrides, setOverrides] = React.useState(() => {
    try {
      const saved = localStorage.getItem(GR_STORAGE_KEY);
      if (saved) return JSON.parse(saved) || {};
    } catch (err) {}
    return {};
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(GR_STORAGE_KEY, JSON.stringify(overrides));
    } catch (err) {}
  }, [overrides]);
  const [filter, setFilter] = React.useState("all"); // all | risk | pending | top
  const [expanded, setExpanded] = React.useState(null);
  const [editing, setEditing] = React.useState(null); // `${sid}::${evalId}`
  const [editValue, setEditValue] = React.useState("");
  const subjectIds = Object.keys(window.SUBJECTS);

  // Merge seed + overrides into actual evaluations
  const evalsFor = sid => {
    const seedEvals = window.SUBJECT_STATE[sid]?.evaluations || [];
    const over = overrides[sid] || {};
    return seedEvals.map(e => ({
      ...e,
      score: e.id in over ? over[e.id] : e.score
    }));
  };
  const stats = React.useMemo(() => {
    const out = {};
    subjectIds.forEach(sid => {
      const evals = evalsFor(sid);
      const current = window.weightedAvg(evals);
      const projected = window.projectedAvg(evals, GR_ASSUME);
      const pending = evals.filter(e => e.score == null || !Number.isFinite(parseFloat(e.score))).length;
      const scoredWeight = evals.filter(e => e.score != null && Number.isFinite(parseFloat(e.score))).reduce((acc, e) => acc + (parseFloat(e.weight) || 0), 0);
      out[sid] = {
        evals,
        current,
        projected,
        pending,
        scoredPct: Math.round(scoredWeight * 100)
      };
    });
    return out;
  }, [overrides]);

  // Global GPA: average of each subject's current weighted average (skipping null)
  const globalGpa = (() => {
    const vals = subjectIds.map(sid => stats[sid].current).filter(v => v != null);
    if (!vals.length) return null;
    return +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
  })();
  const projectedGpa = (() => {
    const vals = subjectIds.map(sid => stats[sid].projected).filter(v => v != null);
    if (!vals.length) return null;
    return +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
  })();
  const riskCount = subjectIds.filter(sid => stats[sid].current != null && stats[sid].current < GR_PASSING).length;
  const topCount = subjectIds.filter(sid => stats[sid].current != null && stats[sid].current >= 9).length;
  const visibleSubjects = subjectIds.filter(sid => {
    const st = stats[sid];
    if (filter === "all") return true;
    if (filter === "risk") return st.current != null && st.current < GR_PASSING;
    if (filter === "pending") return st.pending > 0;
    if (filter === "top") return st.current != null && st.current >= 9;
    return true;
  }).sort((a, b) => {
    // Risk first when 'risk' selected, otherwise highest first
    const av = stats[a].current ?? -1;
    const bv = stats[b].current ?? -1;
    return filter === "risk" ? av - bv : bv - av;
  });
  const startEdit = (sid, evalId, currentScore) => {
    setEditing(`${sid}::${evalId}`);
    setEditValue(currentScore == null ? "" : String(currentScore));
  };
  const saveEdit = (sid, evalId) => {
    const raw = editValue.trim();
    let next = null;
    if (raw !== "") {
      const num = parseFloat(raw.replace(",", "."));
      if (!Number.isFinite(num) || num < 0 || num > 10) {
        notify?.("Calificación debe ser 0–10", "error");
        return;
      }
      next = +num.toFixed(1);
    }
    setOverrides(prev => {
      const subj = {
        ...(prev[sid] || {})
      };
      if (next == null) delete subj[evalId];else subj[evalId] = next;
      return {
        ...prev,
        [sid]: subj
      };
    });
    window.BackendAPI?.updateGrade?.(sid, evalId, next);
    setEditing(null);
    notify?.("Guardado", "success");
  };
  const cancelEdit = () => setEditing(null);
  const clearOverride = (sid, evalId) => {
    setOverrides(prev => {
      const subj = {
        ...(prev[sid] || {})
      };
      delete subj[evalId];
      return {
        ...prev,
        [sid]: subj
      };
    });
    window.BackendAPI?.updateGrade?.(sid, evalId, null);
    notify?.("Reestablecido", "info");
  };
  const hasOverride = (sid, evalId) => overrides[sid] && evalId in overrides[sid];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(GrTopBar, {
    title: "Calificaciones",
    subtitle: "DESGLOSE PONDERADO",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs",
    style: {
      padding: "8px 0 var(--tabbar-reserved)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "0 18px 12px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 6
    }
  }, "PROMEDIO GENERAL"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 56,
      lineHeight: 1,
      color: grColorFor(globalGpa),
      fontVariantNumeric: "tabular-nums"
    }
  }, globalGpa == null ? "—" : globalGpa.toFixed(2)), projectedGpa != null && globalGpa != null && Math.abs(projectedGpa - globalGpa) > 0.05 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      fontWeight: 600
    }
  }, "Proy. ", projectedGpa.toFixed(2), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      marginLeft: 4
    }
  }, "(asume ", GR_ASSUME, " en pendientes)"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.45
    }
  }, riskCount > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--danger)"
    }
  }, riskCount, " en riesgo"), topCount > 0 ? " · " : ""), topCount > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--success)"
    }
  }, topCount, " sobresalientes")), riskCount === 0 && topCount === 0 && "Todas las materias dentro de aprobación.")), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      margin: "0 18px 12px"
    }
  }, [{
    id: "all",
    label: "Todas"
  }, {
    id: "risk",
    label: "En riesgo"
  }, {
    id: "pending",
    label: "Con pendientes"
  }, {
    id: "top",
    label: "Sobresalientes"
  }].map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => setFilter(f.id),
    className: filter === f.id ? "chip chip-accent" : "chip",
    style: {
      flexShrink: 0
    }
  }, f.label))), visibleSubjects.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      margin: "0 18px",
      padding: 28,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 16,
      background: "var(--accent-tint)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(GrIcon.award, {
    size: 26,
    stroke: 1.6,
    style: {
      color: "var(--accent)"
    }
  })), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "Sin coincidencias"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.5
    }
  }, "Cambia el filtro de arriba.")) : /*#__PURE__*/React.createElement("div", {
    className: "motion-stagger",
    style: {
      margin: "0 18px",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, visibleSubjects.map((sid, idx) => {
    const ss = window.subj(sid);
    const st = stats[sid];
    const isOpen = expanded === sid;
    const grade = st.current;
    const color = grColorFor(grade);
    return /*#__PURE__*/React.createElement("div", {
      key: sid,
      className: "card",
      style: {
        padding: 0,
        overflow: "hidden",
        "--i": idx
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setExpanded(isOpen ? null : sid),
      style: {
        width: "100%",
        padding: 14,
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        background: "transparent"
      },
      "aria-expanded": isOpen
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        alignItems: "center",
        width: "100%"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 11,
        background: ss.color + "22",
        color: ss.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontWeight: 800,
        fontSize: 13
      }
    }, ss.code), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("h5", {
      style: {
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: "-0.01em",
        marginBottom: 2
      }
    }, ss.short), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)"
      }
    }, st.scoredPct, "% evaluado \xB7 ", st.pending, " pendiente", st.pending === 1 ? "" : "s")), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "right",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "display",
      style: {
        fontSize: 26,
        lineHeight: 1,
        color,
        fontVariantNumeric: "tabular-nums"
      }
    }, grade == null ? "—" : grade.toFixed(1)), grade != null && grade < GR_PASSING && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9.5,
        fontWeight: 800,
        color: "var(--danger)",
        letterSpacing: "0.08em",
        marginTop: 0
      }
    }, "BAJO 6")), /*#__PURE__*/React.createElement(GrIcon.chevD, {
      size: 16,
      stroke: 1.6,
      style: {
        color: "var(--text-3)",
        flexShrink: 0,
        transition: "transform .18s",
        transform: isOpen ? "rotate(-180deg)" : "none"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        height: 5,
        borderRadius: 999,
        background: "var(--surface-2)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${st.scoredPct}%`,
        height: "100%",
        background: color,
        transition: "width .25s ease"
      }
    }))), isOpen && /*#__PURE__*/React.createElement("div", {
      className: "fade-in",
      style: {
        padding: "0 14px 14px",
        borderTop: ".5px solid var(--hairline)"
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "eyebrow",
      style: {
        padding: "12px 0 8px"
      }
    }, "EVALUACIONES"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, st.evals.map(ev => {
      const key = `${sid}::${ev.id}`;
      const isEditing = editing === key;
      const overridden = hasOverride(sid, ev.id);
      const pct = Math.round((parseFloat(ev.weight) || 0) * 100);
      return /*#__PURE__*/React.createElement("div", {
        key: ev.id,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 4px"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 13,
          fontWeight: 600,
          color: "var(--text)"
        }
      }, ev.label, overridden && /*#__PURE__*/React.createElement("span", {
        style: {
          marginLeft: 6,
          padding: "1px 5px",
          borderRadius: 4,
          background: "var(--accent-tint)",
          color: "var(--accent)",
          fontSize: 9,
          fontWeight: 800,
          letterSpacing: "0.06em"
        }
      }, "EDITADO")), /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 11,
          color: "var(--text-3)",
          fontVariantNumeric: "tabular-nums"
        }
      }, pct, "% del total")), isEditing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
        type: "number",
        inputMode: "decimal",
        step: "0.1",
        min: "0",
        max: "10",
        value: editValue,
        onChange: e => setEditValue(e.target.value),
        onKeyDown: e => {
          if (e.key === "Enter") saveEdit(sid, ev.id);
          if (e.key === "Escape") cancelEdit();
        },
        autoFocus: true,
        placeholder: "\u2014",
        style: {
          width: 64,
          padding: "6px 8px",
          borderRadius: 8,
          background: "var(--surface-solid)",
          border: ".5px solid var(--accent)",
          fontSize: 14,
          fontWeight: 700,
          color: "var(--text)",
          outline: "none",
          textAlign: "center",
          fontVariantNumeric: "tabular-nums"
        }
      }), /*#__PURE__*/React.createElement("button", {
        onClick: () => saveEdit(sid, ev.id),
        className: "iconbtn-flat",
        "aria-label": "Guardar"
      }, /*#__PURE__*/React.createElement(GrIcon.check, {
        size: 16,
        stroke: 2,
        style: {
          color: "var(--success)"
        }
      })), /*#__PURE__*/React.createElement("button", {
        onClick: cancelEdit,
        className: "iconbtn-flat",
        "aria-label": "Cancelar"
      }, /*#__PURE__*/React.createElement(GrIcon.x, {
        size: 16,
        stroke: 2,
        style: {
          color: "var(--text-3)"
        }
      }))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
        onClick: () => startEdit(sid, ev.id, ev.score),
        style: {
          minWidth: 56,
          padding: "6px 10px",
          borderRadius: 9,
          background: ev.score == null ? "var(--surface-2)" : grColorFor(parseFloat(ev.score)) + "16",
          color: ev.score == null ? "var(--text-3)" : grColorFor(parseFloat(ev.score)),
          fontSize: 14,
          fontWeight: 800,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.01em"
        },
        "aria-label": `Editar calificación de ${ev.label}`
      }, grFmtScore(ev.score)), overridden && /*#__PURE__*/React.createElement("button", {
        onClick: () => clearOverride(sid, ev.id),
        className: "iconbtn-flat",
        "aria-label": "Reestablecer al valor original",
        title: "Reestablecer"
      }, /*#__PURE__*/React.createElement(GrIcon.reload, {
        size: 13,
        stroke: 1.6,
        style: {
          color: "var(--text-3)"
        }
      }))));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        padding: "10px 12px",
        borderRadius: 12,
        background: "var(--surface-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0,
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "eyebrow",
      style: {
        fontSize: 9.5,
        marginBottom: 2
      }
    }, "PROYECCI\xD3N"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12.5,
        color: "var(--text-2)",
        fontVariantNumeric: "tabular-nums"
      }
    }, "Si todo pendiente saca ", /*#__PURE__*/React.createElement("strong", null, GR_ASSUME), ": final \u2248 ", /*#__PURE__*/React.createElement("strong", {
      style: {
        color: grColorFor(st.projected)
      }
    }, st.projected == null ? "—" : st.projected.toFixed(2)))), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        onOpenCalc?.(sid);
      },
      className: "chip chip-accent",
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(GrIcon.zap, {
      size: 12,
      stroke: 2.2
    }), "Simular")), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        onOpenSubject?.(sid);
      },
      style: {
        width: "100%",
        marginTop: 10,
        padding: "9px 12px",
        background: "transparent",
        fontSize: 12.5,
        fontWeight: 600,
        color: "var(--text-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        border: ".5px solid var(--hairline)",
        borderRadius: 10
      }
    }, "Abrir ", ss.short, /*#__PURE__*/React.createElement(GrIcon.chevR, {
      size: 14,
      stroke: 1.8
    }))));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })));
}
window.Screens = window.Screens || {};
window.Screens.Grades = GradesScreen;
})();
