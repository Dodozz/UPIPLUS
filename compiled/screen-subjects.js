// Generated from screen-subjects.jsx. Do not edit directly.
(() => {
// horario - Screens: Subjects list + Subject Detail

const {
  Icon,
  Avatar,
  GradeBar,
  TopBar,
  Sparkline,
  Segmented,
  Sheet
} = window;
function SubjectsScreen({
  onOpenSubject
}) {
  const [filter, setFilter] = React.useState("all");
  const [sortBy, setSortBy] = React.useState("name");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const items = Object.keys(window.SUBJECTS);
  const filtered = items.filter(sid => {
    const st = window.SUBJECT_STATE[sid];
    const a = window.avg(st);
    if (filter === "risk") return a != null && a < 6.5 || st.absences >= 3;
    if (filter === "exams") return st.nextEval?.daysNum <= 10 || parseInt(st.nextEval?.in) <= 10;
    if (filter === "pending") return st.pending > 0;
    return true;
  });
  const sorted = [...filtered].sort((a, b) => {
    const sa = window.subj(a),
      sb = window.subj(b);
    const stA = window.SUBJECT_STATE[a],
      stB = window.SUBJECT_STATE[b];
    if (sortBy === "avgDesc") return (window.avg(stB) || 0) - (window.avg(stA) || 0);
    if (sortBy === "avgAsc") return (window.avg(stA) || 0) - (window.avg(stB) || 0);
    if (sortBy === "exam") return (parseInt(stA.nextEval?.in) || 999) - (parseInt(stB.nextEval?.in) || 999);
    if (sortBy === "abs") return (stB.absences || 0) - (stA.absences || 0);
    return sa.name.localeCompare(sb.name);
  });
  const sortOptions = [{
    id: "name",
    label: "Nombre (A-Z)"
  }, {
    id: "avgDesc",
    label: "Promedio (mayor a menor)"
  }, {
    id: "avgAsc",
    label: "Promedio (menor a mayor)"
  }, {
    id: "exam",
    label: "Examen más próximo"
  }, {
    id: "abs",
    label: "Más faltas primero"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Materias",
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: "Filtrar y ordenar",
      onClick: () => setSheetOpen(true)
    }, /*#__PURE__*/React.createElement(Icon.filter, {
      size: 18
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      marginBottom: 14
    }
  }, [{
    id: "all",
    label: "Todas"
  }, {
    id: "exams",
    label: "Próximos exámenes"
  }, {
    id: "pending",
    label: "Con pendientes"
  }, {
    id: "risk",
    label: "En riesgo"
  }].map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => setFilter(f.id),
    className: filter === f.id ? "chip chip-accent" : "chip",
    style: {
      flexShrink: 0
    }
  }, f.label))), sorted.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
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
  }, /*#__PURE__*/React.createElement(Icon.book, {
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
  }, "Sin materias con este filtro"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.5
    }
  }, "Cambia el filtro o el orden de arriba para verlas todas.")) : /*#__PURE__*/React.createElement("div", {
    className: "motion-stagger",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, sorted.map((sid, idx) => /*#__PURE__*/React.createElement("div", {
    key: sid,
    style: {
      "--i": idx
    }
  }, /*#__PURE__*/React.createElement(SubjectRow, {
    sid: sid,
    onClick: () => onOpenSubject(sid)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: sheetOpen,
    onClose: () => setSheetOpen(false),
    title: "Ordenar materias"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 24px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "ORDENAR POR"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, sortOptions.map((opt, i) => /*#__PURE__*/React.createElement("button", {
    key: opt.id,
    onClick: () => {
      setSortBy(opt.id);
      setSheetOpen(false);
    },
    style: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "13px 14px",
      textAlign: "left",
      borderTop: i ? ".5px solid var(--hairline)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13.5,
      color: "var(--text)"
    }
  }, opt.label), sortBy === opt.id && /*#__PURE__*/React.createElement(Icon.check, {
    size: 16,
    stroke: 2.4,
    style: {
      color: "var(--accent)"
    }
  })))))));
}
function SubjectRow({
  sid,
  onClick
}) {
  const s = window.subj(sid);
  const st = window.SUBJECT_STATE[sid];
  const a = window.avg(st);
  const status = a == null ? {
    col: "var(--text-3)",
    txt: "Sin calificaciones"
  } : a < 5 ? {
    col: "var(--danger)",
    txt: "Critico"
  } : a < 6.5 ? {
    col: "var(--warn)",
    txt: "En riesgo"
  } : a < 8 ? {
    col: "var(--text-2)",
    txt: "Estable"
  } : {
    col: "var(--success)",
    txt: "Excelente"
  };
  return /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: onClick,
    style: {
      width: "100%",
      padding: 14,
      display: "flex",
      gap: 12,
      alignItems: "stretch",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stripe",
    style: {
      background: s.color,
      color: s.color
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, s.name), /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 22,
      color: status.col,
      marginLeft: 8
    }
  }, a != null ? a.toFixed(1) : "-")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginBottom: 8
    }
  }, s.prof), /*#__PURE__*/React.createElement(GradeBar, {
    value: a != null ? a.toString() : "",
    height: 4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 8,
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon.alert, {
    size: 11,
    stroke: 2
  }), " ", st.absences, " faltas"), st.pending > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon.flag, {
    size: 11,
    stroke: 2
  }), " ", st.pending, " pend."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      marginLeft: "auto",
      color: status.col,
      fontWeight: 600
    }
  }, status.txt))));
}
function SubjectDetail({
  sid,
  initialTab = "resumen",
  onBack,
  onOpenMap,
  onOpenCalc,
  onNewNote,
  updateSubjectState,
  notify,
  notes
}) {
  const s = window.subj(sid);
  const st = window.SUBJECT_STATE[sid];
  const [tab, setTab] = React.useState(initialTab || "resumen");
  const [sheet, setSheet] = React.useState(null);
  React.useEffect(() => setTab(initialTab || "resumen"), [sid, initialTab]);
  const a = window.avg(st);
  const need = window.needed(st);
  const classes = window.SCHED.filter(c => c.sid === sid);
  const firstClass = classes[0];
  const trend = [parseFloat(st.p1) || 0, parseFloat(st.p2) || 0, ...(st.p3 ? [parseFloat(st.p3)] : [])];
  const setSubjectPatch = patch => updateSubjectState?.(sid, patch);
  const closeAndRun = fn => {
    setSheet(null);
    fn?.();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: s.short,
    subtitle: `${s.code} - ${s.prof.split(" ").slice(0, 2).join(" ")}`,
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: () => setSheet("actions"),
      title: "Acciones"
    }, /*#__PURE__*/React.createElement(Icon.more, {
      size: 18
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      padding: "20px 18px",
      borderRadius: 22,
      marginBottom: 14,
      background: `linear-gradient(140deg, ${s.color}, ${s.color}cc)`,
      color: "#fff",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -50,
      right: -50,
      width: 200,
      height: 200,
      borderRadius: "50%",
      background: "rgba(255,255,255,0.12)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.08em",
      opacity: 0.85,
      marginBottom: 6
    }
  }, "PROMEDIO ACTUAL"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 80,
      color: "#fff"
    }
  }, a != null ? a.toFixed(1) : "-"), /*#__PURE__*/React.createElement(Sparkline, {
    values: trend.length > 1 ? trend : [trend[0], trend[0]],
    color: "rgba(255,255,255,.9)",
    width: 92,
    height: 36
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: "flex",
      gap: 14,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("span", null, s.name)), need != null && need > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      background: "rgba(255,255,255,.15)",
      padding: "8px 12px",
      borderRadius: 12,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.9
    }
  }, "Para aprobar necesitas en el 3ro"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 15
    },
    className: "mono"
  }, need.toFixed(1), " min.")), need === -1 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      background: "rgba(0,0,0,.2)",
      padding: "8px 12px",
      borderRadius: 12,
      fontSize: 12.5,
      fontWeight: 600
    }
  }, "Necesitas mas de 10 en el 3ro.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Segmented, {
    value: tab,
    onChange: setTab,
    options: [{
      id: "resumen",
      label: "Resumen"
    }, {
      id: "parciales",
      label: "Parciales"
    }, {
      id: "asistencia",
      label: "Asistencia"
    }]
  })), tab === "resumen" && /*#__PURE__*/React.createElement(ResumenTab, {
    st: st,
    s: s,
    sid: sid,
    classes: classes,
    onOpenMap: onOpenMap,
    onOpenCalc: onOpenCalc,
    onNewNote: onNewNote,
    onOpenProfessor: () => setSheet("professor"),
    notes: notes
  }), tab === "parciales" && /*#__PURE__*/React.createElement(ParcialesTab, {
    st: st,
    onUpdate: (field, value) => setSubjectPatch({
      [field]: value
    })
  }), tab === "asistencia" && /*#__PURE__*/React.createElement(AsistenciaTab, {
    st: st,
    classes: classes,
    onUpdateAbsences: absences => setSubjectPatch({
      absences
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: !!sheet,
    onClose: () => setSheet(null),
    title: sheet === "professor" ? "Profesor" : "Acciones"
  }, sheet === "professor" ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px",
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 16,
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    initials: s.prof.split(" ").map(w => w[0]).slice(0, 2).join(""),
    color: s.color,
    size: 52
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      lineHeight: 1.2
    }
  }, s.prof), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 3
    }
  }, s.name))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, [{
    label: "Calificacion promedio",
    value: "4.6 / 5"
  }, {
    label: "Grupo",
    value: firstClass?.grp || "Sin grupo"
  }, {
    label: "Clases por semana",
    value: `${classes.length}`
  }].map((row, i) => /*#__PURE__*/React.createElement("div", {
    key: row.label,
    style: {
      padding: "12px 14px",
      display: "flex",
      justifyContent: "space-between",
      gap: 12,
      borderTop: i ? ".5px solid var(--hairline)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-2)"
    }
  }, row.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, row.value)))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => {
      navigator.clipboard?.writeText(s.prof);
      notify?.("Nombre del profesor copiado", "success");
    },
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement(Icon.copy, {
    size: 14
  }), " Copiar nombre")) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px",
      display: "grid",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    style: {
      height: 44
    },
    onClick: () => closeAndRun(onNewNote)
  }, /*#__PURE__*/React.createElement(Icon.pen, {
    size: 15
  }), " Nueva nota"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      height: 44
    },
    onClick: () => closeAndRun(onOpenCalc)
  }, /*#__PURE__*/React.createElement(Icon.zap, {
    size: 15
  }), " Abrir calculadora"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      height: 44
    },
    onClick: () => closeAndRun(() => onOpenMap(firstClass?.bldg))
  }, /*#__PURE__*/React.createElement(Icon.map, {
    size: 15
  }), " Ver edificio"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      height: 44
    },
    onClick: () => closeAndRun(() => setTab("asistencia"))
  }, /*#__PURE__*/React.createElement(Icon.alert, {
    size: 15
  }), " Editar asistencia"))));
}
function ResumenTab({
  st,
  s,
  sid,
  classes,
  onOpenMap,
  onOpenCalc,
  onNewNote,
  onOpenProfessor,
  notes = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, st.nextEval && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 12,
      background: s.color + "22",
      color: s.color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.calendar, {
    size: 20,
    stroke: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "PROXIMA EVALUACION"), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      marginTop: 2
    }
  }, st.nextEval.type), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)"
    }
  }, st.nextEval.date, " - en ", st.nextEval.in))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 10
    }
  }, "HORARIO SEMANAL"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, classes.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      fontSize: 12.5,
      fontWeight: 700
    }
  }, c.day), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12,
      color: "var(--text-2)"
    }
  }, c.s, ":00-", c.e, ":00"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpenMap(c.bldg),
    className: "chip",
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Icon.mapPin, {
    size: 11,
    stroke: 2
  }), " ", c.bldg, " - ", c.room))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "card",
    style: {
      padding: 14,
      textAlign: "left"
    },
    onClick: onOpenCalc
  }, /*#__PURE__*/React.createElement(Icon.zap, {
    size: 18,
    stroke: 1.8,
    style: {
      color: "var(--accent)",
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "Calculadora"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, "Simula tu nota final")), /*#__PURE__*/React.createElement("button", {
    className: "card",
    style: {
      padding: 14,
      textAlign: "left"
    },
    onClick: onNewNote
  }, /*#__PURE__*/React.createElement(Icon.pen, {
    size: 18,
    stroke: 1.8,
    style: {
      color: s.color,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "Nueva nota"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, notes.filter(n => n.sid === sid).length, " apuntes"))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    initials: s.prof.split(" ").map(w => w[0]).slice(0, 2).join(""),
    color: s.color,
    size: 42
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "PROFESOR"), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      marginTop: 1,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, s.prof), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, "4.6 / 5 - 24 calificaciones")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-pill",
    onClick: onOpenProfessor,
    style: {
      background: "var(--accent-tint)",
      color: "var(--accent)",
      border: 0
    }
  }, "Ver")));
}
function ParcialesTab({
  st,
  onUpdate
}) {
  const updatePartial = (field, value) => {
    if (value === "") {
      onUpdate?.(field, "");
      return;
    }
    const n = Number(value);
    if (Number.isNaN(n)) return;
    onUpdate?.(field, String(Math.max(0, Math.min(10, n))));
  };
  const partials = [{
    id: "p1",
    label: "1er Parcial",
    value: st.p1
  }, {
    id: "p2",
    label: "2do Parcial",
    value: st.p2
  }, {
    id: "p3",
    label: "3er Parcial",
    value: st.p3
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 4
    }
  }, partials.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      padding: "14px 16px",
      borderTop: i ? ".5px solid var(--hairline)" : "none",
      display: "flex",
      gap: 14,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      marginBottom: 4
    }
  }, p.label), /*#__PURE__*/React.createElement(GradeBar, {
    value: p.value,
    height: 4
  })), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "0",
    max: "10",
    step: "0.1",
    value: p.value || "",
    onChange: e => updatePartial(p.id, e.target.value),
    placeholder: "-",
    className: "display",
    style: {
      width: 70,
      border: 0,
      outline: "none",
      background: "transparent",
      fontSize: 34,
      color: p.value ? parseFloat(p.value) >= 6 ? "var(--success)" : "var(--warn)" : "var(--text-3)",
      textAlign: "right"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderTop: ".5px solid var(--hairline)",
      background: "var(--surface-2)",
      borderRadius: "0 0 14px 14px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-2)"
    }
  }, "Promedio"), /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 28,
      color: "var(--accent)"
    }
  }, window.avg(st)?.toFixed(2) || "-")));
}
function AsistenciaTab({
  st,
  classes,
  onUpdateAbsences
}) {
  const total = Math.max(1, classes.length * 14);
  const absences = Math.max(0, Math.min(total, st.absences || 0));
  const attended = total - absences;
  const pct = Math.round(attended / total * 100);
  const setAbsences = next => onUpdateAbsences?.(Math.max(0, Math.min(total, next)));
  const dots = Array.from({
    length: 28
  }, (_, i) => {
    if (i < absences) return "miss";
    if (i >= 26) return "future";
    return "ok";
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "ASISTENCIA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 54,
      color: pct >= 80 ? "var(--success)" : "var(--warn)"
    }
  }, pct, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      color: "var(--text-3)"
    }
  }, "%")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-3)"
    }
  }, absences, " / ", total, " faltas")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => setAbsences(absences - 1)
  }, /*#__PURE__*/React.createElement(Icon.chevD, {
    size: 14
  }), " Quitar falta"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => setAbsences(absences + 1)
  }, /*#__PURE__*/React.createElement(Icon.chevU, {
    size: 14
  }), " Agregar falta")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gap: 5
    }
  }, dots.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      aspectRatio: "1",
      borderRadius: 6,
      background: d === "ok" ? "var(--success)" : d === "miss" ? "var(--danger)" : "var(--surface-2)",
      opacity: d === "future" ? 0.5 : 1,
      border: d === "future" ? ".5px dashed var(--hairline)" : "none"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      marginTop: 12,
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 2,
      background: "var(--success)"
    }
  }), " Asistencia"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 2,
      background: "var(--danger)"
    }
  }), " Falta"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 2,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)"
    }
  }), " Por venir"))), absences >= 3 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      borderColor: "var(--warn)",
      background: "rgba(217, 119, 6, 0.05)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: "var(--warn)",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement(Icon.alert, {
    size: 16,
    stroke: 2
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      color: "var(--warn)"
    }
  }, "ATENCION")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-2)",
      lineHeight: 1.5
    }
  }, "Estas cerca del limite de faltas (max. ", Math.floor(total * 0.2), "). Una mas y pierdes derecho a examen.")));
}
window.Screens = window.Screens || {};
window.Screens.Subjects = SubjectsScreen;
window.Screens.SubjectDetail = SubjectDetail;
})();
