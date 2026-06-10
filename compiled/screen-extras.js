// Generated from screen-extras.jsx. Do not edit directly.
(() => {
// horario - Screens: More hub, Calculator, Map, Social, Settings, Share, Profile

const {
  Icon,
  Avatar,
  TopBar,
  Segmented,
  Sparkline,
  Sheet,
  GradeBar
} = window;
const formInputStyle = {
  width: "100%",
  background: "var(--surface-2)",
  border: ".5px solid var(--hairline)",
  borderRadius: 13,
  padding: "11px 12px",
  color: "var(--text)",
  outline: "none",
  fontSize: 14
};
function readStoredArray(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    return fallback;
  }
}
function formatCampusClock(h) {
  const hour = Math.floor(h);
  const min = Math.round((h - hour) * 60);
  const hh = hour % 12 || 12;
  return `${hh}:${String(min).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}
function SwitchRow({
  label,
  description,
  on,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("button", {
    role: "switch",
    "aria-checked": on,
    onClick: onToggle,
    style: {
      width: "100%",
      padding: "12px 14px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 12,
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 13.5,
      color: "var(--text)"
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 11.5,
      color: "var(--text-3)",
      marginTop: 1
    }
  }, description)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 22,
      borderRadius: 999,
      background: on ? "var(--accent)" : "var(--mute)",
      position: "relative",
      transition: "background .15s",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 2,
      left: on ? 18 : 2,
      width: 18,
      height: 18,
      borderRadius: "50%",
      background: "#fff",
      transition: "left .15s"
    }
  })));
}
function MoreScreen({
  onGo,
  onProfile,
  brand = "orbita"
}) {
  const notifCount = window.Notifications?.count?.() || 0;
  const achievements = window.Achievements?.list?.() || [];
  const unlocked = achievements.filter(a => a.unlocked).length;
  const sections = [{
    title: "Académico",
    items: [{
      id: "calendar",
      label: "Calendario",
      icon: Icon.calendar,
      hue: "#ef4444",
      desc: "Parciales, finales, entregas"
    }, {
      id: "grades",
      label: "Calificaciones",
      icon: Icon.award,
      hue: "#16a34a",
      desc: "Desglose ponderado por materia"
    }, {
      id: "attendance",
      label: "Asistencia",
      icon: Icon.check,
      hue: "#0ea5e9",
      desc: "Faltas, retardos y justificadas"
    }, {
      id: "notes",
      label: "Notas",
      icon: Icon.pen,
      hue: "var(--accent)",
      desc: "Apuntes por materia"
    }, {
      id: "calc",
      label: "Calculadora",
      icon: Icon.zap,
      hue: "#7c3aed",
      desc: "Simula tu promedio"
    }, {
      id: "week",
      label: "Vista semanal",
      icon: Icon.grid,
      hue: "#f59e0b",
      desc: "Todo tu horario"
    }, {
      id: "achievements",
      label: "Logros",
      icon: Icon.star,
      hue: "#a855f7",
      desc: `${unlocked} de ${achievements.length} desbloqueados`
    }]
  }, {
    title: "Campus",
    items: [{
      id: "map",
      label: "Mapa de UPIICSA",
      icon: Icon.map,
      hue: "#10b981",
      desc: "Edificios, salones y clases"
    }, {
      id: "share",
      label: "Compartir horario",
      icon: Icon.share,
      hue: "#a855f7",
      desc: "Link y QR"
    }]
  }, {
    title: "Cuenta",
    items: [{
      id: "notifications",
      label: "Notificaciones",
      icon: Icon.bell,
      hue: "#ef4444",
      desc: notifCount ? `${notifCount} pendientes` : "Sin pendientes"
    }, {
      id: "themes",
      label: "Apariencia",
      icon: Icon.palette,
      hue: "#0ea5e9",
      desc: "Tema y accesibilidad"
    }, {
      id: "profile",
      label: "Mi perfil",
      icon: Icon.user,
      hue: "var(--text-2)",
      desc: window.STUDENT.handle
    }]
  }, {
    title: "Sistema",
    items: [{
      id: "reset",
      label: "Restaurar demo",
      icon: Icon.reload,
      hue: "var(--danger)",
      desc: "Borra datos locales"
    }, {
      id: "logout",
      label: "Cerrar sesión",
      icon: Icon.x,
      hue: "var(--danger)",
      desc: ""
    }]
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "M\xE1s",
    subtitle: `${window.STUDENT.career} - SEM ${window.STUDENT.semester}`,
    action: /*#__PURE__*/React.createElement("button", {
      onClick: onProfile,
      style: {
        background: "transparent",
        border: 0
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      initials: window.STUDENT.initials,
      color: "var(--accent)",
      size: 38
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, sections.map((sec, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, sec.title.toUpperCase()), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, sec.items.map((it, i) => {
    const IconC = it.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => it.id === "profile" ? onProfile() : onGo(it.id),
      style: {
        width: "100%",
        display: "flex",
        gap: 12,
        alignItems: "center",
        padding: "12px 14px",
        textAlign: "left",
        borderTop: i ? ".5px solid var(--hairline)" : "none",
        background: it.id === "reset" ? "rgba(214,57,57,.06)" : "transparent"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: it.hue,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: `0 4px 10px ${it.hue}33`
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 17,
      stroke: 2
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("h5", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        color: "var(--text)"
      }
    }, it.label), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)",
        marginTop: 1,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, it.desc)), /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 16,
      stroke: 1.5,
      style: {
        color: "var(--text-3)"
      }
    }));
  })))), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 16
    }
  }, brand.toUpperCase(), " - v2.0.0 - para estudiantes UPIICSA")));
}
function CalcScreen({
  onBack,
  defaultSid,
  updateSubjectState,
  notify
}) {
  const [sid, setSid] = React.useState(defaultSid || "bases");
  React.useEffect(() => {
    if (defaultSid) setSid(defaultSid);
  }, [defaultSid]);
  const st = window.SUBJECT_STATE[sid];
  const s = window.subj(sid);
  const p1 = parseFloat(st.p1) || 0;
  const p2 = parseFloat(st.p2) || 0;
  const [p3, setP3] = React.useState(() => {
    const existing = parseFloat(st.p3);
    return Number.isFinite(existing) ? existing : 7;
  });
  React.useEffect(() => {
    const existing = parseFloat(window.SUBJECT_STATE[sid]?.p3);
    setP3(Number.isFinite(existing) ? existing : 7);
  }, [sid]);
  const final = (p1 + p2 + p3) / 3;
  const passes = final >= 6;
  const need = window.needed(st);
  const savedP3 = parseFloat(st.p3);
  const isDirty = !Number.isFinite(savedP3) || Math.abs(savedP3 - p3) > 0.05;
  const applyP3 = () => {
    if (!updateSubjectState) return;
    updateSubjectState(sid, {
      p3: p3.toFixed(1)
    });
    notify?.(`3er parcial guardado: ${p3.toFixed(1)}`, "success");
  };
  const clearP3 = () => {
    if (!updateSubjectState) return;
    updateSubjectState(sid, {
      p3: ""
    });
    setP3(7);
    notify?.("3er parcial limpiado", "info");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Calculadora",
    subtitle: "SIMULACI\xD3N DE CALIFICACI\xD3N",
    onBack: onBack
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
  }, Object.keys(window.SUBJECTS).map(k => {
    const ss = window.subj(k);
    const on = sid === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => setSid(k),
      className: on ? "chip chip-accent" : "chip",
      style: {
        flexShrink: 0,
        ...(on ? {
          background: ss.color + "22",
          color: ss.color
        } : {})
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: 2,
        background: ss.color
      }
    }), ss.short);
  })), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 22,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: `radial-gradient(80% 80% at 100% 0%, ${passes ? "var(--success)" : "var(--danger)"}11, transparent 60%)`,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 4
    }
  }, "NOTA FINAL ESTIMADA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 96,
      color: passes ? "var(--success)" : "var(--danger)",
      lineHeight: 0.85
    }
  }, final.toFixed(1)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: passes ? "var(--success)" : "var(--danger)"
    }
  }, passes ? "Apruebas" : "Repruebas"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, "M\xEDnimo: 6.0"))), need != null && need > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "8px 12px",
      borderRadius: 10,
      background: "var(--surface-2)",
      fontSize: 12.5,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-2)"
    }
  }, "Para aprobar necesitas minimo"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontWeight: 700,
      color: "var(--accent)"
    }
  }, need.toFixed(1)))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 12
    }
  }, "HISTORIAL"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-2)"
    }
  }, "1er Parcial"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, st.p1 || "-")), /*#__PURE__*/React.createElement(GradeBar, {
    value: st.p1,
    height: 3
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 14,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-2)"
    }
  }, "2do Parcial"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, st.p2 || "-")), /*#__PURE__*/React.createElement(GradeBar, {
    value: st.p2,
    height: 3
  })), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "SI SACAS EN EL 3RO"), /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 36,
      color: s.color
    }
  }, p3.toFixed(1))), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0",
    max: "10",
    step: "0.1",
    value: p3,
    onChange: e => setP3(parseFloat(e.target.value)),
    style: {
      width: "100%",
      height: 32,
      accentColor: s.color,
      marginTop: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: -4
    }
  }, /*#__PURE__*/React.createElement("span", null, "0.0"), /*#__PURE__*/React.createElement("span", null, "5.0"), /*#__PURE__*/React.createElement("span", null, "10.0")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: Number.isFinite(savedP3) ? "1fr 1.5fr" : "1fr",
      gap: 8,
      marginTop: 14
    }
  }, Number.isFinite(savedP3) && /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: clearP3,
    style: {
      height: 42
    }
  }, /*#__PURE__*/React.createElement(Icon.reload, {
    size: 14
  }), " Limpiar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: applyP3,
    disabled: !isDirty,
    style: {
      height: 42,
      opacity: isDirty ? 1 : 0.5,
      background: isDirty ? s.color : "var(--mute)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement(Icon.check, {
    size: 14,
    stroke: 2.4
  }), Number.isFinite(savedP3) ? "Guardar 3ro" : "Aplicar al 3er parcial")), Number.isFinite(savedP3) && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 8,
      textAlign: "center"
    }
  }, "Guardado actual: ", /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontWeight: 700,
      color: "var(--text-2)"
    }
  }, savedP3.toFixed(1)))), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginTop: 18,
      marginBottom: 8
    }
  }, "ESCENARIOS"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8
    }
  }, [{
    v: need != null && need > 0 ? need : 6,
    label: "Pasa raspando"
  }, {
    v: 8,
    label: "Bien"
  }, {
    v: 10,
    label: "Perfecto"
  }].map((sc, i) => {
    const fin = (p1 + p2 + sc.v) / 3;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => setP3(sc.v),
      className: "card",
      style: {
        padding: 12,
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 10.5,
        color: "var(--text-3)",
        fontWeight: 600,
        marginBottom: 4,
        textTransform: "uppercase",
        letterSpacing: "0.06em"
      }
    }, sc.label), /*#__PURE__*/React.createElement("span", {
      className: "display",
      style: {
        fontSize: 28,
        color: fin >= 6 ? "var(--success)" : "var(--danger)"
      }
    }, fin.toFixed(1)), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 10,
        color: "var(--text-3)",
        marginTop: 2
      }
    }, "3ro = ", sc.v.toFixed(1)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })));
}

// Building footprints on the stylized 100×100 campus map. Centered on each
// building's (x, y) from data.js. Sizes mirror real UPIICSA proportions:
// long horizontal blocks along Canela (Ligeros, Sociales), narrow vertical
// strip for Pesados, biggest plate for Ingeniería at the south.
const CAMPUS_FOOTPRINTS = {
  LL: {
    w: 16,
    h: 7
  },
  CS: {
    w: 22,
    h: 8
  },
  CB: {
    w: 12,
    h: 8
  },
  GOB: {
    w: 13,
    h: 11
  },
  AC: {
    w: 13,
    h: 9
  },
  CI: {
    w: 22,
    h: 14
  },
  PES: {
    w: 8,
    h: 18
  },
  GIM: {
    w: 10,
    h: 12
  }
};

// Real UPIICSA campus silhouette, traced from the Google Maps perimeter.
// 11 vertices clockwise from the NW chaflán (Resina/Canela), east along
// Canela, gym jut, east along Av. Té / C. Trigo, SE corner, then the long
// Eje 4 Sur diagonal back NW to Resina.
const CAMPUS_OUTLINE = "M 4 6 L 8 2 L 90 3 L 97 8 L 97 28 L 94 50 L 94 75 L 88 92 L 44 92 L 4 42 L 4 12 Z";
function CampusVectorMap({
  selected,
  onSelect
}) {
  // Decorative tree dots clustered in the real green zones of the campus.
  const trees = React.useMemo(() => {
    const pts = [];
    let s = 1779033703;
    const rng = () => {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      return Math.abs(s) / 0x7fffffff;
    };
    const zones = [{
      cx: 50,
      cy: 24,
      r: 16,
      n: 7
    },
    // banda norte (entre Canela y Ligeros/Sociales)
    {
      cx: 50,
      cy: 55,
      r: 10,
      n: 5
    },
    // patio central
    {
      cx: 22,
      cy: 60,
      r: 9,
      n: 5
    },
    // jardín suroeste
    {
      cx: 78,
      cy: 80,
      r: 7,
      n: 4
    } // jardín sureste
    ];
    zones.forEach(z => {
      for (let i = 0; i < z.n; i++) {
        const a = rng() * Math.PI * 2;
        const r = Math.sqrt(rng()) * z.r;
        pts.push({
          cx: z.cx + Math.cos(a) * r,
          cy: z.cy + Math.sin(a) * r,
          r: 0.65 + rng() * 0.5
        });
      }
    });
    return pts;
  }, []);
  const selBldg = window.BUILDINGS.find(b => b.id === selected);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 22,
      overflow: "hidden",
      background: "#e9eef4",
      border: ".5px solid var(--hairline)",
      boxShadow: "var(--shadow)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    preserveAspectRatio: "xMidYMid meet",
    style: {
      display: "block",
      width: "100%",
      height: "auto"
    },
    role: "img",
    "aria-label": "Mapa del campus UPIICSA"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "campus-grass",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#dde8d0"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#c7d8b1"
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: "bldg-surface",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#ffffff"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#f3f5f9"
  })), /*#__PURE__*/React.createElement("filter", {
    id: "bldg-shadow",
    x: "-25%",
    y: "-25%",
    width: "150%",
    height: "150%"
  }, /*#__PURE__*/React.createElement("feGaussianBlur", {
    in: "SourceAlpha",
    stdDeviation: "0.35"
  }), /*#__PURE__*/React.createElement("feOffset", {
    dx: "0",
    dy: "0.45",
    result: "off"
  }), /*#__PURE__*/React.createElement("feComponentTransfer", null, /*#__PURE__*/React.createElement("feFuncA", {
    type: "linear",
    slope: "0.32"
  })), /*#__PURE__*/React.createElement("feMerge", null, /*#__PURE__*/React.createElement("feMergeNode", null), /*#__PURE__*/React.createElement("feMergeNode", {
    in: "SourceGraphic"
  }))), /*#__PURE__*/React.createElement("clipPath", {
    id: "campus-clip"
  }, /*#__PURE__*/React.createElement("path", {
    d: CAMPUS_OUTLINE
  }))), /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    width: "100",
    height: "100",
    fill: "#e9eef4"
  }), /*#__PURE__*/React.createElement("path", {
    d: CAMPUS_OUTLINE,
    fill: "none",
    stroke: "#cfd6e0",
    strokeWidth: "0.22",
    strokeDasharray: "0.9 1.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: CAMPUS_OUTLINE,
    fill: "url(#campus-grass)",
    stroke: "#9bb47e",
    strokeWidth: "0.32",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("g", {
    clipPath: "url(#campus-clip)",
    opacity: "0.55"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 30 13 L 30 28 L 40 44 L 62 46 L 62 68 L 88 62",
    stroke: "#ece2c7",
    strokeWidth: "2.4",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 60 14 L 62 46",
    stroke: "#ece2c7",
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 62 46 L 87 18",
    stroke: "#ece2c7",
    strokeWidth: "1.8",
    fill: "none",
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("g", {
    clipPath: "url(#campus-clip)"
  }, trees.map((t, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: t.cx,
    cy: t.cy,
    r: t.r,
    fill: "#86a967",
    opacity: "0.6"
  }))), /*#__PURE__*/React.createElement("text", {
    x: "50",
    y: "1.5",
    fontSize: "1.45",
    textAnchor: "middle",
    fill: "#8a93a3",
    fontWeight: "700",
    letterSpacing: "0.18"
  }, "CALLE  CANELA"), /*#__PURE__*/React.createElement("text", {
    x: "2",
    y: "22",
    fontSize: "1.4",
    fontWeight: "700",
    fill: "#8a93a3",
    letterSpacing: "0.18",
    transform: "rotate(-90 2 22)"
  }, "CALLE  RESINA"), /*#__PURE__*/React.createElement("text", {
    x: "98.6",
    y: "55",
    fontSize: "1.4",
    fontWeight: "700",
    fill: "#8a93a3",
    letterSpacing: "0.18",
    textAnchor: "middle",
    transform: "rotate(90 98.6 55)"
  }, "AV.  T\xC9  /  C.  TRIGO"), /*#__PURE__*/React.createElement("text", {
    x: "20",
    y: "75",
    fontSize: "1.4",
    fontWeight: "700",
    fill: "#8a93a3",
    letterSpacing: "0.18",
    textAnchor: "middle",
    transform: "rotate(-51 20 75)"
  }, "EJE  4  SUR"), window.BUILDINGS.map(b => {
    const fp = CAMPUS_FOOTPRINTS[b.id] || {
      w: 14,
      h: 10
    };
    const x = b.x - fp.w / 2;
    const y = b.y - fp.h / 2;
    const isSel = selected === b.id;
    const badge = b.id === "GOB" ? "G" : b.id === "GIM" ? "M" : b.id === "PES" ? "P" : b.id;
    // Adaptive label size so long names don't overflow narrow footprints
    const labelSize = Math.min(2.55, fp.w / Math.max(b.short.length, 5) * 1.45);
    // For very narrow vertical buildings (Pesados), rotate the label
    const rotateLabel = fp.h > fp.w * 1.6;
    return /*#__PURE__*/React.createElement("g", {
      key: b.id,
      style: {
        cursor: "pointer",
        transition: "transform .18s"
      },
      onClick: () => onSelect(b.id),
      "aria-label": `Seleccionar ${b.name}`,
      filter: "url(#bldg-shadow)"
    }, /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: fp.w,
      height: fp.h,
      rx: "1.2",
      fill: "url(#bldg-surface)",
      stroke: isSel ? b.hue : "rgba(15,20,30,0.22)",
      strokeWidth: isSel ? "0.55" : "0.3"
    }), /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: 1.1,
      height: fp.h,
      fill: b.hue,
      opacity: isSel ? "1" : "0.88"
    }), /*#__PURE__*/React.createElement("rect", {
      x: x + fp.w - 3.4,
      y: y + 0.55,
      width: 2.8,
      height: 2.1,
      rx: "0.5",
      fill: b.hue,
      opacity: "0.95"
    }), /*#__PURE__*/React.createElement("text", {
      x: x + fp.w - 2,
      y: y + 2.2,
      fontSize: "1.45",
      textAnchor: "middle",
      fontWeight: "800",
      fill: "#fff",
      fontFamily: "'Geist Mono', monospace"
    }, badge), /*#__PURE__*/React.createElement("text", {
      x: x + fp.w / 2,
      y: y + fp.h / 2 + labelSize * 0.36,
      fontSize: labelSize,
      textAnchor: "middle",
      fontWeight: "700",
      fill: "#23303f",
      letterSpacing: "-0.04",
      transform: rotateLabel ? `rotate(-90 ${x + fp.w / 2} ${y + fp.h / 2 + labelSize * 0.36})` : undefined
    }, b.short));
  }), selBldg && (() => {
    const fp = CAMPUS_FOOTPRINTS[selBldg.id] || {
      w: 14,
      h: 10
    };
    const px = selBldg.x;
    const py = selBldg.y - fp.h / 2 - 0.6;
    return /*#__PURE__*/React.createElement("g", {
      style: {
        pointerEvents: "none"
      }
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: px,
      cy: py + 0.35,
      rx: "1.7",
      ry: "0.55",
      fill: "rgba(15,20,30,0.28)"
    }), /*#__PURE__*/React.createElement("path", {
      d: `M ${px} ${py} C ${px - 2.4} ${py - 2.4} ${px - 2.4} ${py - 5.8} ${px} ${py - 5.8} C ${px + 2.4} ${py - 5.8} ${px + 2.4} ${py - 2.4} ${px} ${py} Z`,
      fill: selBldg.hue,
      stroke: "#ffffff",
      strokeWidth: "0.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: px,
      cy: py - 4,
      r: "1.05",
      fill: "#ffffff"
    }));
  })(), /*#__PURE__*/React.createElement("g", {
    transform: "translate(94.5 96)"
  }, /*#__PURE__*/React.createElement("circle", {
    r: "2.6",
    fill: "white",
    stroke: "#cfd6e0",
    strokeWidth: "0.22"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0 -1.8 L0.7 0.3 L0 -0.3 L-0.7 0.3 Z",
    fill: "#d63939"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0 1.8 L0.7 -0.3 L0 0.3 L-0.7 -0.3 Z",
    fill: "#8a93a3",
    opacity: "0.6"
  }), /*#__PURE__*/React.createElement("text", {
    y: "-3",
    fontSize: "1.4",
    textAnchor: "middle",
    fontWeight: "800",
    fill: "#8a93a3"
  }, "N")), /*#__PURE__*/React.createElement("g", {
    transform: "translate(8 97.5)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "14",
    height: "0.55",
    fill: "#8a93a3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    width: "3.5",
    height: "0.55",
    fill: "#0b1018"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "7",
    y: "0",
    width: "3.5",
    height: "0.55",
    fill: "#0b1018"
  }), /*#__PURE__*/React.createElement("text", {
    x: "0",
    y: "-0.7",
    fontSize: "1.3",
    fill: "#8a93a3",
    fontWeight: "700"
  }, "0"), /*#__PURE__*/React.createElement("text", {
    x: "14",
    y: "-0.7",
    fontSize: "1.3",
    fill: "#8a93a3",
    fontWeight: "700",
    textAnchor: "end"
  }, "100m"))));
}

// Pseudo-route generator: builds plausible step-by-step directions between
// two buildings using their x/y positions on the campus map. Not GPS — it's a
// stylized walking guide that names landmarks the user can recognize.
function buildRouteSteps(from, to) {
  const steps = [];
  if (!from) {
    steps.push({
      icon: "mapPin",
      label: `Sales del patio central`,
      detail: "Punto de partida sugerido"
    });
  } else {
    steps.push({
      icon: "mapPin",
      label: `Sales de ${from.short}`,
      detail: from.access
    });
  }
  if (from && from.id === to.id) {
    steps.push({
      icon: "checkCircle",
      label: `Ya estás en ${to.short}`,
      detail: "Sin recorrido necesario"
    });
    return steps;
  }
  const dx = to.x - (from?.x ?? 50);
  const dy = to.y - (from?.y ?? 50);
  const distance = Math.round(Math.sqrt(dx * dx + dy * dy) * 8); // ~8m per % cell
  const eta = Math.max(1, Math.round(distance / 60)); // walking ~60m/min
  if (Math.abs(dx) > 5) {
    steps.push({
      icon: dx > 0 ? "arrowR" : "chevL",
      label: dx > 0 ? "Avanza hacia el oriente" : "Avanza hacia el poniente",
      detail: `Aprox. ${Math.abs(Math.round(dx))} % del campus en horizontal`
    });
  }
  if (Math.abs(dy) > 5) {
    steps.push({
      icon: dy > 0 ? "chevD" : "chevU",
      label: dy > 0 ? "Continúa hacia el sur" : "Continúa hacia el norte",
      detail: `Aprox. ${Math.abs(Math.round(dy))} % del campus en vertical`
    });
  }
  steps.push({
    icon: "target",
    label: `Llegas a ${to.short}`,
    detail: to.access
  });
  return [{
    icon: "zap",
    label: `~${distance} m · ${eta} min a pie`,
    detail: "Estimación dentro del campus"
  }, ...steps];
}
function MapScreen({
  onBack,
  highlight,
  onOpenClass,
  notify
}) {
  const [sel, setSel] = React.useState(highlight || "CI");
  const [query, setQuery] = React.useState("");
  const [routeSheet, setRouteSheet] = React.useState(null);
  const [floorId, setFloorId] = React.useState("");
  const searchRef = React.useRef(null);
  React.useEffect(() => {
    if (highlight) setSel(highlight);
  }, [highlight]);
  const bldg = window.BUILDINGS.find(b => b.id === sel) || window.BUILDINGS[0];
  const floors = bldg?.floors || [];
  const selectedFloor = floors.find(f => f.id === floorId) || floors[0];
  const classes = window.SCHED.filter(c => c.bldg === sel);
  const q = query.trim().toLowerCase();
  const fold = value => String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const searchable = b => [b.id, b.short, b.name, b.category, b.access, ...(b.aliases || []), ...(b.areas || []), ...(b.floors || []).flatMap(f => [f.label, ...(f.highlights || [])])].join(" ");
  const buildings = window.BUILDINGS.filter(b => {
    if (!q) return true;
    return fold(searchable(b)).includes(fold(q));
  });
  const classMatches = q ? window.SCHED.filter(c => {
    const ss = window.subj(c.sid);
    return fold(`${ss.name} ${ss.short} ${ss.code} ${c.room} ${c.bldg} ${c.grp} ${c.day}`).includes(fold(q));
  }).slice(0, 6) : [];
  const categories = Array.from(new Set(window.BUILDINGS.map(b => b.category)));
  const classSummary = classes.length ? `${classes.length} clase${classes.length === 1 ? "" : "s"} tuya${classes.length === 1 ? "" : "s"} esta semana` : "Sin clases tuyas registradas aqui";
  React.useEffect(() => {
    setFloorId((bldg?.floors || [])[0]?.id || "");
  }, [sel]);
  const selectBuilding = id => {
    setSel(id);
    setRouteSheet(null);
  };
  const startRoute = () => {
    const steps = buildRouteSteps(null, bldg);
    setRouteSheet({
      to: bldg,
      steps,
      nextClass: classes[0] || null
    });
    notify?.("Ruta calculada", "success");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Campus",
    subtitle: "UPIICSA",
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: "Buscar en mapa",
      onClick: () => searchRef.current?.focus()
    }, /*#__PURE__*/React.createElement(Icon.search, {
      size: 18
    }))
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
  }, "MAPA INTERACTIVO"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 22,
      lineHeight: 1.05,
      letterSpacing: "-0.035em",
      marginBottom: 7
    }
  }, "Edificios, servicios y planos por piso"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.45
    }
  }, "Basado en el mapa de inducci\xF3n UPIICSA y los planos PDF por edificio.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 14px",
      borderRadius: 14,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline-2)",
      margin: "0 18px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon.search, {
    size: 16,
    stroke: 1.8,
    style: {
      color: "var(--text-3)"
    }
  }), /*#__PURE__*/React.createElement("input", {
    ref: searchRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Buscar edificio, sal\xF3n o servicio...",
    style: {
      flex: 1,
      background: "transparent",
      border: 0,
      outline: "none",
      fontSize: 14,
      color: "var(--text)"
    }
  }), query && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQuery(""),
    style: {
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon.x, {
    size: 14
  }))), q && classMatches.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      margin: "0 18px 12px",
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "CLASES QUE COINCIDEN"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, classMatches.map(c => {
    const ss = window.subj(c.sid);
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => {
        selectBuilding(c.bldg);
        onOpenClass?.(c);
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 6px",
        textAlign: "left",
        borderRadius: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: ss.color,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 13,
        fontWeight: 600,
        color: "var(--text)"
      }
    }, ss.short), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 11,
        color: "var(--text-3)"
      }
    }, c.day, " \xB7 ", formatCampusClock(c.s)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 600,
        color: ss.color
      }
    }, c.bldg, "\xB7", c.room));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      margin: "0 18px 12px"
    }
  }, categories.map(cat => /*#__PURE__*/React.createElement("span", {
    key: cat,
    className: "chip",
    style: {
      flexShrink: 0
    }
  }, cat)), /*#__PURE__*/React.createElement("span", {
    className: "chip chip-accent",
    style: {
      flexShrink: 0
    }
  }, window.BUILDINGS.length, " edificios")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "0 18px"
    }
  }, /*#__PURE__*/React.createElement(CampusVectorMap, {
    selected: sel,
    onSelect: selectBuilding
  })), /*#__PURE__*/React.createElement("div", {
    className: "card fade-in",
    key: sel,
    style: {
      margin: "16px 18px 0",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: bldg.hue,
      color: "#fff",
      fontWeight: 700,
      fontSize: 17,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: `0 6px 12px ${bldg.hue}33`
    }
  }, bldg.id), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden"
    }
  }, bldg.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden"
    }
  }, bldg.category, " \xB7 ", classSummary)), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-pill",
    onClick: startRoute
  }, /*#__PURE__*/React.createElement(Icon.zap, {
    size: 14,
    stroke: 2.2
  }), "Ir")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tile",
    style: {
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      fontSize: 9.5,
      marginBottom: 4
    }
  }, "PISOS"), /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: 18
    }
  }, floors.length)), /*#__PURE__*/React.createElement("div", {
    className: "tile",
    style: {
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      fontSize: 9.5,
      marginBottom: 4
    }
  }, "AREAS"), /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: 18
    }
  }, bldg.areas?.length || 0))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      marginBottom: 10
    }
  }, (bldg.areas || []).slice(0, 10).map(area => /*#__PURE__*/React.createElement("span", {
    key: area,
    className: "chip",
    style: {
      height: "auto",
      minHeight: 26,
      paddingTop: 5,
      paddingBottom: 5
    }
  }, area))), classes.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "var(--hairline)",
      margin: "10px 0"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "TUS CLASES AQUI"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, classes.map(c => {
    const ss = window.subj(c.sid);
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => onOpenClass?.(c),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 12.5,
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: ss.color
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        color: "var(--text)",
        fontWeight: 500
      }
    }, ss.short), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-3)"
      }
    }, c.day, " - ", formatCampusClock(c.s), " - ", c.room), /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 14,
      stroke: 1.5,
      style: {
        color: "var(--text-3)"
      }
    }));
  })))), selectedFloor && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      margin: "12px 18px 0",
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 10,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 3
    }
  }, "PLANO PDF"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 15,
      fontWeight: 800
    }
  }, selectedFloor.label)), /*#__PURE__*/React.createElement(Icon.map, {
    size: 18,
    stroke: 1.8,
    style: {
      color: bldg.hue
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      marginBottom: 10
    }
  }, floors.map(f => {
    const on = selectedFloor.id === f.id;
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      onClick: () => setFloorId(f.id),
      className: on ? "chip chip-accent" : "chip",
      style: {
        flexShrink: 0
      }
    }, f.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 14,
      border: ".5px solid var(--hairline)",
      overflow: "hidden",
      minHeight: 170,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: selectedFloor.plan,
    alt: `${bldg.name} - ${selectedFloor.label}`,
    style: {
      width: "100%",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 10
    }
  }, (selectedFloor.highlights || []).map(item => /*#__PURE__*/React.createElement("span", {
    key: item,
    className: "chip",
    style: {
      height: "auto",
      minHeight: 26,
      paddingTop: 5,
      paddingBottom: 5
    }
  }, item)))), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      margin: "18px 18px 8px"
    }
  }, "EDIFICIOS"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "0 18px",
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, buildings.map(b => /*#__PURE__*/React.createElement("button", {
    key: b.id,
    onClick: () => selectBuilding(b.id),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 12px",
      borderRadius: 12,
      background: sel === b.id ? "var(--surface-2)" : "transparent",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: b.hue,
      color: "#fff",
      fontWeight: 700,
      fontSize: 11,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, b.id), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 13,
      fontWeight: 650,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, b.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 1
    }
  }, b.category, " \xB7 ", (b.floors || []).length, " pisos")), /*#__PURE__*/React.createElement(Icon.chevR, {
    size: 14,
    stroke: 1.5,
    style: {
      color: "var(--text-3)"
    }
  }))), buildings.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      textAlign: "center",
      color: "var(--text-3)",
      fontSize: 12
    }
  }, "Sin edificios para esa b\xFAsqueda.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: !!routeSheet,
    onClose: () => setRouteSheet(null),
    title: routeSheet ? `Ruta a ${routeSheet.to.short}` : "Ruta"
  }, routeSheet && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginBottom: 14,
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 12,
      background: routeSheet.to.hue,
      color: "#fff",
      fontWeight: 700,
      fontSize: 16,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: `0 4px 10px ${routeSheet.to.hue}33`
    }
  }, routeSheet.to.id), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 14.5,
      fontWeight: 800,
      lineHeight: 1.2
    }
  }, routeSheet.to.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginTop: 2
    }
  }, routeSheet.to.category))), routeSheet.nextClass && (() => {
    const c = routeSheet.nextClass;
    const ss = window.subj(c.sid);
    return /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        padding: 12,
        marginBottom: 14,
        borderColor: ss.color + "40",
        borderLeftWidth: 3,
        borderLeftStyle: "solid"
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "eyebrow",
      style: {
        marginBottom: 4
      }
    }, "TU PR\xD3XIMA CLASE AQU\xCD"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: "var(--text)"
      }
    }, ss.short, " \xB7 ", c.room), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11,
        color: "var(--text-3)",
        marginTop: 2
      }
    }, c.day, " \xB7 ", formatCampusClock(c.s), " \u2014 ", formatCampusClock(c.e), " \xB7 ", c.grp));
  })(), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "INDICACIONES"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, routeSheet.steps.map((step, i) => {
    const IconC = Icon[step.icon] || Icon.mapPin;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        padding: "12px 14px",
        borderTop: i ? ".5px solid var(--hairline)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 28,
        height: 28,
        borderRadius: 8,
        flexShrink: 0,
        background: i === 0 ? "var(--accent-tint)" : "var(--surface-2)",
        color: i === 0 ? "var(--accent)" : "var(--text-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 15,
      stroke: 2
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: "var(--text)"
      }
    }, step.label), step.detail && /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11,
        color: "var(--text-3)",
        marginTop: 2,
        lineHeight: 1.4
      }
    }, step.detail)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.5fr",
      gap: 10,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => setRouteSheet(null),
    style: {
      height: 44
    }
  }, "Cerrar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => {
      navigator.clipboard?.writeText(`${routeSheet.to.name} · ${routeSheet.to.access}`);
      notify?.("Ruta copiada", "success");
    },
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement(Icon.copy, {
    size: 14
  }), " Copiar ruta")))));
}
function QrPreview({
  text,
  size = 25
}) {
  // Deterministic, decorative QR-like grid derived from a hash of the input.
  // Renders real QR finder squares at the corners + a pseudo-random data area.
  // Not a scannable QR — a styled visual stand-in for the share link.
  const SIZE = size;
  const hash = React.useMemo(() => {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h = (h ^ text.charCodeAt(i)) >>> 0;
      h = h * 16777619 >>> 0;
    }
    return h;
  }, [text]);
  // 32-bit xorshift seeded from the hash; deterministic per link.
  const rand = React.useMemo(() => {
    let s = hash || 1;
    return () => {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      return (s >>> 0) / 0xffffffff;
    };
  }, [hash]);
  const isFinder = (r, c) => r < 7 && c < 7 || r < 7 && c > SIZE - 8 || r > SIZE - 8 && c < 7;
  const drawFinder = (r0, c0) => {
    const cells = [];
    for (let r = r0; r < r0 + 7; r++) {
      for (let c = c0; c < c0 + 7; c++) {
        const on = r === r0 || r === r0 + 6 || c === c0 || c === c0 + 6 || r >= r0 + 2 && r <= r0 + 4 && c >= c0 + 2 && c <= c0 + 4;
        if (on) cells.push(/*#__PURE__*/React.createElement("rect", {
          key: `f-${r}-${c}`,
          x: c,
          y: r,
          width: "1",
          height: "1",
          fill: "currentColor"
        }));
      }
    }
    return cells;
  };
  const cells = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (isFinder(r, c)) continue;
      // Alignment dot at lower-right.
      if (r >= SIZE - 9 && r <= SIZE - 5 && c >= SIZE - 9 && c <= SIZE - 5) {
        const on = r === SIZE - 9 || r === SIZE - 5 || c === SIZE - 9 || c === SIZE - 5 || r === SIZE - 7 && c === SIZE - 7;
        if (on) cells.push(/*#__PURE__*/React.createElement("rect", {
          key: `a-${r}-${c}`,
          x: c,
          y: r,
          width: "1",
          height: "1",
          fill: "currentColor"
        }));
        continue;
      }
      if (rand() > 0.52) {
        cells.push(/*#__PURE__*/React.createElement("rect", {
          key: `d-${r}-${c}`,
          x: c,
          y: r,
          width: "1",
          height: "1",
          fill: "currentColor"
        }));
      }
    }
  }
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${SIZE} ${SIZE}`,
    width: "100%",
    height: "100%",
    style: {
      color: "var(--text)"
    },
    "aria-label": "QR del horario"
  }, drawFinder(0, 0), drawFinder(0, SIZE - 7), drawFinder(SIZE - 7, 0), cells);
}
window.QrPreview = QrPreview;
function ShareSheetContent({
  onClose,
  notify
}) {
  const [include, setInclude] = React.useState({
    schedule: true,
    rooms: true,
    grades: false,
    attendance: false
  });
  const slug = `${(window.STUDENT.handle || "@upi").replace("@", "")}-${String(window.STUDENT.group || "grupo").toLowerCase()}`;
  const link = `https://upi.plus/horario/${slug}`;
  const included = Object.entries(include).filter(([, on]) => on).map(([k]) => k).join(",");
  const shareText = `${link}?include=${included}`;
  const copyLink = async () => {
    try {
      await navigator.clipboard?.writeText(shareText);
      notify?.("Enlace copiado", "success");
    } catch (err) {
      notify?.("No se pudo copiar automáticamente", "error");
    }
  };
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mi horario UPI+",
          text: "Te comparto mi horario.",
          url: shareText
        });
        notify?.("Horario compartido", "success");
        onClose?.();
      } catch (err) {}
      return;
    }
    await copyLink();
  };
  const toggle = key => setInclude(prev => ({
    ...prev,
    [key]: !prev[key]
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 28px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.025em"
    }
  }, "Compartir mi horario"), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn iconbtn-flat",
    onClick: onClose,
    title: "Cerrar",
    style: {
      marginTop: -6
    }
  }, /*#__PURE__*/React.createElement(Icon.x, {
    size: 18
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-2)",
      marginBottom: 16
    }
  }, "Genera un enlace p\xFAblico o un QR para que tus compa\xF1eros sincronicen su semana con la tuya."), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 22,
      marginBottom: 14,
      alignItems: "center",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 188,
      height: 188,
      padding: 12,
      background: "var(--surface-solid)",
      borderRadius: 16
    }
  }, /*#__PURE__*/React.createElement(QrPreview, {
    text: shareText
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      marginTop: 12,
      color: "var(--text-2)"
    }
  }, link.replace("https://", ""))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: copyLink,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Icon.copy, {
    size: 14
  }), " Copiar enlace"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: share,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Icon.share, {
    size: 14
  }), " Compartir")), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "INCLUIR"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden",
      marginBottom: 16
    }
  }, [{
    key: "schedule",
    label: "Horario semanal"
  }, {
    key: "rooms",
    label: "Salones y edificios"
  }, {
    key: "grades",
    label: "Calificaciones"
  }, {
    key: "attendance",
    label: "Faltas"
  }].map((row, i) => /*#__PURE__*/React.createElement("div", {
    key: row.key,
    style: {
      borderTop: i ? ".5px solid var(--hairline)" : "none"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: row.label,
    on: include[row.key],
    onToggle: () => toggle(row.key)
  })))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      textAlign: "center"
    }
  }, "El enlace caduca en 30 d\xEDas - Solo lectura"));
}
function ThemesScreen({
  onBack,
  theme,
  setTheme,
  accessibility = {},
  setAccessibility,
  notify
}) {
  const themes = [{
    id: "glacier",
    name: "Claro",
    desc: "Vidrio frio sobre blanco hielo"
  }, {
    id: "dark",
    name: "Dark",
    desc: "Oscuro de contraste alto"
  }];
  const updateAcc = key => {
    setAccessibility?.(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    notify?.("Preferencia actualizada", "success");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Apariencia",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-2)",
      marginBottom: 16
    }
  }, "Temas y ajustes de lectura aplicados a toda la app."), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "TEMA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, themes.map(t => {
    const on = theme === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => {
        setTheme(t.id);
        notify?.(`Tema ${t.name} aplicado`, "success");
      },
      className: "card",
      style: {
        padding: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        textAlign: "left",
        border: on ? "1px solid var(--accent)" : ".5px solid var(--hairline)"
      }
    }, /*#__PURE__*/React.createElement(ThemePreview, {
      themeId: t.id
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "12px 14px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
      style: {
        fontSize: 15,
        fontWeight: 700
      }
    }, t.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)"
      }
    }, t.desc)), on ? /*#__PURE__*/React.createElement("div", {
      style: {
        width: 24,
        height: 24,
        borderRadius: "50%",
        background: "var(--accent)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon.check, {
      size: 14,
      stroke: 3
    })) : /*#__PURE__*/React.createElement("div", {
      style: {
        width: 24,
        height: 24,
        borderRadius: "50%",
        border: "1.5px solid var(--hairline)"
      }
    })));
  })), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginTop: 20,
      marginBottom: 8
    }
  }, "ACCESIBILIDAD"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, [{
    key: "largeText",
    label: "Texto más grande",
    description: "Aumenta tamaños base y lectura."
  }, {
    key: "reduceTransparency",
    label: "Reducir transparencias",
    description: "Usa superficies sólidas."
  }, {
    key: "reduceMotion",
    label: "Reducir movimiento",
    description: "Desactiva animaciones decorativas."
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.key,
    style: {
      borderTop: i ? ".5px solid var(--hairline)" : "none"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: r.label,
    description: r.description,
    on: !!accessibility[r.key],
    onToggle: () => updateAcc(r.key)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })));
}
function ThemePreview({
  themeId
}) {
  const bg = themeId === "glacier" ? "linear-gradient(140deg, #f7f9fc, #dde4ee)" : "linear-gradient(140deg, #15191f, #07090d)";
  const text = themeId === "glacier" ? "#0b1018" : "#f0f3f8";
  const accent = themeId === "glacier" ? "#1f6feb" : "#5b9eff";
  const surface = themeId === "glacier" ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.06)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      padding: 16,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -30,
      right: -20,
      width: 120,
      height: 120,
      background: `radial-gradient(closest-side, ${accent}44, transparent)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: surface,
      backdropFilter: "blur(12px)",
      border: ".5px solid rgba(255,255,255,0.1)",
      borderRadius: 12,
      padding: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 9,
      color: text,
      opacity: 0.55,
      fontWeight: 600,
      letterSpacing: "0.06em",
      marginBottom: 2
    }
  }, "EN CLASE - 12 MIN"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: text,
      fontWeight: 700
    }
  }, "Dise\xF1o de Bases")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "3px 8px",
      borderRadius: 999,
      background: accent,
      color: themeId === "glacier" ? "#fff" : "#000",
      fontSize: 9,
      fontWeight: 700
    }
  }, "Hoy"), /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "3px 8px",
      borderRadius: 999,
      background: surface,
      color: text,
      fontSize: 9,
      fontWeight: 600
    }
  }, "Manana")));
}
function ProfileScreen({
  onBack,
  profile,
  onSaveProfile,
  onOpenSettings,
  onOpenAchievements,
  onOpenNotifications,
  onOpenNotes,
  notify
}) {
  const u = profile || window.STUDENT;
  const [editOpen, setEditOpen] = React.useState(false);
  const [draft, setDraft] = React.useState(u);
  React.useEffect(() => setDraft(u), [u]);
  const notes = readStoredArray("horario_notes_v1", window.NOTES || []);
  const tasks = readStoredArray(window.TaskData?.storageKey || "horario_tasks_v2", window.TaskData?.seed || []);
  const doneTasks = tasks.filter(t => (window.TaskData?.normalize ? window.TaskData.normalize(t).status : t.status) === "done").length;
  const avgValues = Object.values(window.SUBJECT_STATE).map(st => window.avg(st)).filter(v => v != null);
  const gpa = avgValues.length ? avgValues.reduce((a, b) => a + b, 0) / avgValues.length : u.gpa;
  const achievements = window.Achievements?.list?.() || [];
  const unlocked = achievements.filter(a => a.unlocked).length;
  const notifCount = window.Notifications?.count?.() || 0;
  const saveProfile = () => {
    const name = draft.name.trim() || u.name;
    const initials = name.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
    onSaveProfile?.({
      ...u,
      ...draft,
      name,
      initials,
      semester: Number(draft.semester) || u.semester,
      gpa
    });
    setEditOpen(false);
  };
  const profileRows = [{
    id: "achievements",
    icon: Icon.award,
    l: "Logros",
    v: `${unlocked}/${achievements.length}`
  }, {
    id: "notes",
    icon: Icon.bookmark,
    l: "Notas guardadas",
    v: `${notes.length}`
  }, {
    id: "notifications",
    icon: Icon.bell,
    l: "Notificaciones",
    v: notifCount ? `${notifCount}` : ""
  }, {
    id: "settings",
    icon: Icon.settings,
    l: "Configuración",
    v: ""
  }];
  const handleRow = id => {
    if (id === "settings") return onOpenSettings?.();
    if (id === "achievements") return onOpenAchievements?.();
    if (id === "notifications") return onOpenNotifications?.();
    if (id === "notes") return onOpenNotes?.();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Perfil",
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: () => setEditOpen(true)
    }, /*#__PURE__*/React.createElement(Icon.edit, {
      size: 18
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "12px 0 22px"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    initials: u.initials,
    color: "var(--accent)",
    size: 92
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      marginTop: 14
    }
  }, u.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-3)"
    }
  }, u.handle, " - ", u.email), u.bio && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-2)",
      marginTop: 8,
      textAlign: "center",
      lineHeight: 1.45
    }
  }, u.bio), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 14,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(Icon.book, {
    size: 11,
    stroke: 2
  }), " ", u.career), /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(Icon.layers, {
    size: 11,
    stroke: 2
  }), " Sem ", u.semester), /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(Icon.users, {
    size: 11,
    stroke: 2
  }), " ", u.group))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      marginBottom: 16
    }
  }, [{
    v: gpa.toFixed(1),
    l: "Promedio"
  }, {
    v: `${Object.keys(window.SUBJECTS).length}`,
    l: "Materias"
  }, {
    v: `${Math.max(1, doneTasks)}`,
    l: "Hechas"
  }].map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card",
    style: {
      padding: 12,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 28,
      color: "var(--accent)"
    }
  }, it.v), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10.5,
      color: "var(--text-3)",
      marginTop: 2,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 600
    }
  }, it.l)))), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "TRAYECTORIA"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Sparkline, {
    values: [7.2, 7.5, 7.8, 8.0, 7.9, gpa],
    color: "var(--accent)",
    width: 300,
    height: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 8,
      fontSize: 10.5,
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "S1"), /*#__PURE__*/React.createElement("span", null, "S2"), /*#__PURE__*/React.createElement("span", null, "S3"), /*#__PURE__*/React.createElement("span", null, "S4"), /*#__PURE__*/React.createElement("span", null, "S5"), /*#__PURE__*/React.createElement("span", null, "S6"))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, profileRows.map((it, i) => {
    const IconC = it.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => handleRow(it.id),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        textAlign: "left",
        borderTop: i ? ".5px solid var(--hairline)" : "none"
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 18,
      stroke: 1.8,
      style: {
        color: "var(--text-2)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 13.5
      }
    }, it.l), it.v && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: "var(--text-3)"
      }
    }, it.v), /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 14,
      stroke: 1.5,
      style: {
        color: "var(--text-3)"
      }
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: editOpen,
    onClose: () => setEditOpen(false),
    title: "Editar perfil"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "NOMBRE"), /*#__PURE__*/React.createElement("input", {
    value: draft.name || "",
    onChange: e => setDraft(d => ({
      ...d,
      name: e.target.value
    })),
    style: formInputStyle
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "USUARIO"), /*#__PURE__*/React.createElement("input", {
    value: draft.handle || "",
    onChange: e => setDraft(d => ({
      ...d,
      handle: e.target.value
    })),
    style: formInputStyle
  })), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "GRUPO"), /*#__PURE__*/React.createElement("input", {
    value: draft.group || "",
    onChange: e => setDraft(d => ({
      ...d,
      group: e.target.value
    })),
    style: formInputStyle
  }))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "CORREO"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: draft.email || "",
    onChange: e => setDraft(d => ({
      ...d,
      email: e.target.value
    })),
    style: formInputStyle
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "CARRERA"), /*#__PURE__*/React.createElement("input", {
    value: draft.career || "",
    onChange: e => setDraft(d => ({
      ...d,
      career: e.target.value
    })),
    style: formInputStyle
  })), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "SEMESTRE"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    max: "12",
    value: draft.semester || "",
    onChange: e => setDraft(d => ({
      ...d,
      semester: e.target.value
    })),
    style: formInputStyle
  }))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "BIO"), /*#__PURE__*/React.createElement("textarea", {
    value: draft.bio || "",
    onChange: e => setDraft(d => ({
      ...d,
      bio: e.target.value
    })),
    rows: 3,
    style: {
      ...formInputStyle,
      resize: "vertical"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.5fr",
      gap: 10,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => setEditOpen(false),
    style: {
      height: 44
    }
  }, "Cancelar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: saveProfile,
    style: {
      height: 44
    }
  }, "Guardar perfil")))));
}
window.Screens = window.Screens || {};
Object.assign(window.Screens, {
  More: MoreScreen,
  Calc: CalcScreen,
  Map: MapScreen,
  ShareSheetContent: ShareSheetContent,
  Themes: ThemesScreen,
  Profile: ProfileScreen
});

// ──────────────────────────────────────────────────────────────
// Derived data: notifications & achievements computed from real state.
// Exposed via window so Home top bar (bell badge) can also read them.
// ──────────────────────────────────────────────────────────────
const NOTIF_DISMISS_KEY = "horario_notif_dismiss_v1";
const NOTIF_PREFS_KEY = "horario_notif_prefs_v1";
const NOTIF_PREF_DEFAULTS = {
  tasks: true,
  // overdue + today
  risk: true,
  // grade < 6
  exams: true,
  // eval in 5d
  attendance: true // ≥ 3 faltas
};
function readDismissedNotifs() {
  try {
    const raw = localStorage.getItem(NOTIF_DISMISS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}
function writeDismissedNotifs(ids) {
  try {
    localStorage.setItem(NOTIF_DISMISS_KEY, JSON.stringify(ids));
  } catch (err) {}
  window.BackendAPI?.setNotificationDismissals?.(ids);
}
function readNotifPrefs() {
  try {
    const raw = localStorage.getItem(NOTIF_PREFS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      ...NOTIF_PREF_DEFAULTS,
      ...(parsed || {})
    };
  } catch (err) {
    return {
      ...NOTIF_PREF_DEFAULTS
    };
  }
}
function writeNotifPrefs(prefs) {
  try {
    localStorage.setItem(NOTIF_PREFS_KEY, JSON.stringify(prefs));
  } catch (err) {}
  window.BackendAPI?.updateNotificationPrefs?.(prefs);
}
function computeNotifications() {
  const prefs = readNotifPrefs();
  const list = [];
  const taskApi = window.TaskData || {};
  const tasks = readStoredArray(taskApi.storageKey || "horario_tasks_v2", taskApi.seed || []).map(taskApi.normalize || (t => t));
  const isOverdue = taskApi.isOverdue || (() => false);
  const isToday = taskApi.isToday || (() => false);
  if (prefs.tasks) {
    tasks.filter(isOverdue).forEach(t => {
      const s = window.subj(t.sid);
      list.push({
        id: `task-overdue-${t.id}`,
        type: "overdue",
        icon: "alert",
        tone: "var(--danger)",
        title: `Vencida · ${t.title}`,
        body: `${s.short} · estaba para ${t.dueDate || "?"}`,
        action: {
          kind: "tasks"
        },
        ts: Date.parse(t.dueDate || "") || Date.now()
      });
    });
    tasks.filter(isToday).forEach(t => {
      const s = window.subj(t.sid);
      list.push({
        id: `task-today-${t.id}`,
        type: "today",
        icon: "flag",
        tone: "var(--accent)",
        title: `Hoy · ${t.title}`,
        body: `${s.short} · termina hoy`,
        action: {
          kind: "tasks"
        },
        ts: Date.now()
      });
    });
  }
  Object.entries(window.SUBJECT_STATE).forEach(([sid, st]) => {
    const days = parseInt(st.nextEval?.in);
    if (prefs.exams && Number.isFinite(days) && days <= 5) {
      const s = window.subj(sid);
      list.push({
        id: `eval-${sid}`,
        type: "eval",
        icon: "calendar",
        tone: "var(--warn)",
        title: `${st.nextEval.type} en ${days}d · ${s.short}`,
        body: st.nextEval.date,
        action: {
          kind: "subject",
          sid
        },
        ts: Date.now() + days * 86400000
      });
    }
    const av = window.avg(st);
    if (prefs.risk && av != null && av < 6) {
      const s = window.subj(sid);
      list.push({
        id: `risk-${sid}`,
        type: "risk",
        icon: "flame",
        tone: "var(--danger)",
        title: `${s.short} en riesgo`,
        body: `Promedio ${av.toFixed(1)} · necesitas ${(window.needed(st) || 0).toFixed(1)} en el 3ro`,
        action: {
          kind: "subject",
          sid
        },
        ts: Date.now()
      });
    }
    if (prefs.attendance && (st.absences || 0) >= 3) {
      const s = window.subj(sid);
      list.push({
        id: `attendance-${sid}`,
        type: "attendance",
        icon: "alert",
        tone: "var(--warn)",
        title: `${st.absences} faltas · ${s.short}`,
        body: "Una más y pierdes derecho a examen.",
        action: {
          kind: "subject",
          sid,
          tab: "asistencia"
        },
        ts: Date.now()
      });
    }
  });
  const dismissed = new Set(readDismissedNotifs());
  return list.filter(n => !dismissed.has(n.id)).sort((a, b) => a.ts - b.ts);
}
window.Notifications = {
  list: computeNotifications,
  dismiss: id => {
    const cur = new Set(readDismissedNotifs());
    cur.add(id);
    writeDismissedNotifs(Array.from(cur));
  },
  restoreAll: () => writeDismissedNotifs([]),
  clearAll: () => {
    const all = computeNotifications().map(n => n.id);
    writeDismissedNotifs(all);
  },
  count: () => computeNotifications().length,
  prefs: {
    read: readNotifPrefs,
    write: writeNotifPrefs,
    defaults: NOTIF_PREF_DEFAULTS
  }
};
function NotificationsScreen({
  onBack,
  notify,
  onOpenSubject,
  onOpenTasks
}) {
  const [items, setItems] = React.useState(() => computeNotifications());
  const [prefs, setPrefs] = React.useState(() => readNotifPrefs());
  const refresh = () => setItems(computeNotifications());
  const handleAction = n => {
    if (n.action?.kind === "tasks") onOpenTasks?.();
    if (n.action?.kind === "subject") onOpenSubject?.(n.action.sid, n.action.tab);
  };
  const dismiss = id => {
    window.Notifications.dismiss(id);
    refresh();
  };
  const clearAll = () => {
    window.Notifications.clearAll();
    refresh();
    notify?.("Sin notificaciones pendientes", "success");
  };
  const togglePref = key => {
    const next = {
      ...prefs,
      [key]: !prefs[key]
    };
    setPrefs(next);
    writeNotifPrefs(next);
    refresh();
    notify?.(next[key] ? "Activado" : "Silenciado", "success");
  };
  const restoreDismissed = () => {
    window.Notifications.restoreAll();
    refresh();
    notify?.("Notificaciones restauradas", "info");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Notificaciones",
    subtitle: `${items.length} pendientes`,
    onBack: onBack,
    action: items.length > 0 ? /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: "Marcar todas como vistas",
      onClick: clearAll
    }, /*#__PURE__*/React.createElement(Icon.check, {
      size: 18
    })) : null
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 28,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 16,
      margin: "0 auto 12px",
      background: "var(--accent-tint)",
      color: "var(--accent)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.checkCircle, {
    size: 28,
    stroke: 1.8
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "Todo en orden"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.5
    }
  }, "No tienes alertas. Cuando algo vence, sube de riesgo o se acerca un examen lo ver\xE1s aqu\xED.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, items.map(n => {
    const IconC = Icon[n.icon] || Icon.bell;
    return /*#__PURE__*/React.createElement("div", {
      key: n.id,
      className: "card",
      style: {
        padding: 12,
        display: "flex",
        gap: 10,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 11,
        flexShrink: 0,
        background: `${n.tone}1a`,
        color: n.tone,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 17,
      stroke: 2
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => handleAction(n),
      style: {
        flex: 1,
        minWidth: 0,
        textAlign: "left",
        background: "transparent",
        border: 0,
        padding: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        color: "var(--text)",
        letterSpacing: "-0.01em"
      }
    }, n.title), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)",
        marginTop: 2,
        lineHeight: 1.4
      }
    }, n.body)), /*#__PURE__*/React.createElement("button", {
      className: "iconbtn iconbtn-flat",
      title: "Descartar",
      onClick: () => dismiss(n.id),
      style: {
        flexShrink: 0,
        color: "var(--text-3)"
      }
    }, /*#__PURE__*/React.createElement(Icon.x, {
      size: 14
    })));
  })), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginTop: 22,
      marginBottom: 8
    }
  }, "PREFERENCIAS"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: "Recordatorios de tareas",
    description: "Vencidas y entregas de hoy.",
    on: prefs.tasks,
    onToggle: () => togglePref("tasks")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: "Materias en riesgo",
    description: "Promedio abajo de 6.0",
    on: prefs.risk,
    onToggle: () => togglePref("risk")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: "Pr\xF3ximos ex\xE1menes",
    description: "Aviso 5 d\xEDas antes de cada parcial.",
    on: prefs.exams,
    onToggle: () => togglePref("exams")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement(SwitchRow, {
    label: "Alertas de faltas",
    description: "Al pasar 3 faltas en una materia.",
    on: prefs.attendance,
    onToggle: () => togglePref("attendance")
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: restoreDismissed,
    className: "btn",
    style: {
      width: "100%",
      height: 42,
      marginTop: 14,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon.reload, {
    size: 13
  }), " Restaurar descartadas"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })));
}

// ──────────────────────────────────────────────────────────────
// Achievements (Logros)
// ──────────────────────────────────────────────────────────────
function computeAchievements() {
  const taskApi = window.TaskData || {};
  const tasks = readStoredArray(taskApi.storageKey || "horario_tasks_v2", taskApi.seed || []).map(taskApi.normalize || (t => t));
  const notes = readStoredArray("horario_notes_v1", window.NOTES || []);
  const states = Object.values(window.SUBJECT_STATE || {});
  const avgs = states.map(s => window.avg(s)).filter(v => v != null);
  const done = tasks.filter(t => t.status === "done").length;
  const overall = avgs.length ? avgs.reduce((a, b) => a + b, 0) / avgs.length : 0;
  return [{
    id: "first-step",
    icon: "sparkle",
    hue: "#10b981",
    title: "Primer paso",
    desc: "Abriste UPIICSA+",
    progress: 1,
    target: 1,
    unlocked: true
  }, {
    id: "scholar",
    icon: "trend",
    hue: "#1f6feb",
    title: "Promedio sólido",
    desc: "Lleva un promedio general ≥ 8.0",
    progress: Math.min(1, overall / 8),
    target: 8,
    value: overall,
    unit: "GPA",
    unlocked: overall >= 8
  }, {
    id: "excellence",
    icon: "star",
    hue: "#f59e0b",
    title: "Excelencia",
    desc: "3 materias con promedio ≥ 9.0",
    progress: Math.min(1, avgs.filter(v => v >= 9).length / 3),
    target: 3,
    value: avgs.filter(v => v >= 9).length,
    unit: "materias",
    unlocked: avgs.filter(v => v >= 9).length >= 3
  }, {
    id: "no-fail",
    icon: "checkCircle",
    hue: "#16a34a",
    title: "Sin reprobadas",
    desc: "Ninguna materia abajo de 6.0",
    progress: avgs.every(v => v >= 6) ? 1 : 0,
    target: 1,
    unlocked: avgs.length > 0 && avgs.every(v => v >= 6)
  }, {
    id: "consistent",
    icon: "target",
    hue: "#a855f7",
    title: "Constante",
    desc: "Completaste 5 tareas",
    progress: Math.min(1, done / 5),
    target: 5,
    value: done,
    unit: "tareas",
    unlocked: done >= 5
  }, {
    id: "marathon",
    icon: "flame",
    hue: "#ef4444",
    title: "Maratón",
    desc: "10 tareas terminadas",
    progress: Math.min(1, done / 10),
    target: 10,
    value: done,
    unit: "tareas",
    unlocked: done >= 10
  }, {
    id: "writer",
    icon: "pen",
    hue: "#7c3aed",
    title: "Escritor",
    desc: "Crea 5 notas",
    progress: Math.min(1, notes.length / 5),
    target: 5,
    value: notes.length,
    unit: "notas",
    unlocked: notes.length >= 5
  }, {
    id: "organized",
    icon: "pin",
    hue: "#0ea5e9",
    title: "Organizado",
    desc: "Tienes 2 notas fijadas",
    progress: Math.min(1, notes.filter(n => n.pinned).length / 2),
    target: 2,
    value: notes.filter(n => n.pinned).length,
    unit: "fijadas",
    unlocked: notes.filter(n => n.pinned).length >= 2
  }, {
    id: "perfect-attend",
    icon: "award",
    hue: "#facc15",
    title: "Asistencia perfecta",
    desc: "1 materia con 0 faltas",
    progress: states.some(s => (s.absences || 0) === 0) ? 1 : 0,
    target: 1,
    unlocked: states.some(s => (s.absences || 0) === 0)
  }];
}
window.Achievements = {
  list: computeAchievements
};
function AchievementsScreen({
  onBack,
  notify
}) {
  const [items] = React.useState(() => computeAchievements());
  const unlocked = items.filter(a => a.unlocked);
  const locked = items.filter(a => !a.unlocked);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Logros",
    subtitle: `${unlocked.length} / ${items.length} desbloqueados`,
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass",
    style: {
      padding: 20,
      borderRadius: 22,
      marginBottom: 16,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -40,
      right: -40,
      width: 160,
      height: 160,
      background: "radial-gradient(closest-side, rgba(31,111,235,.25), transparent 70%)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "PROGRESO TOTAL"), /*#__PURE__*/React.createElement("div", {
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
      color: "var(--accent)"
    }
  }, Math.round(unlocked.length / items.length * 100)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      color: "var(--text-3)"
    }
  }, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      height: 6,
      background: "var(--surface-2)",
      borderRadius: 999,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${unlocked.length / items.length * 100}%`,
      background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginTop: 10
    }
  }, "Sigue actuando en la app para desbloquear m\xE1s medallas.")), unlocked.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "DESBLOQUEADOS"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10,
      marginBottom: 18
    }
  }, unlocked.map(a => /*#__PURE__*/React.createElement(AchievementCard, {
    key: a.id,
    a: a
  })))), locked.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "POR DESBLOQUEAR"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, locked.map(a => /*#__PURE__*/React.createElement(AchievementCard, {
    key: a.id,
    a: a
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })));
}
function formatAchievementValue(value, unit) {
  if (!Number.isFinite(Number(value))) return value;
  if (unit === "GPA") return Number(value).toFixed(1);
  return Math.round(Number(value));
}
function AchievementCard({
  a
}) {
  const IconC = Icon[a.icon] || Icon.award;
  const pct = Math.round((a.progress || 0) * 100);
  const hint = (() => {
    if (a.unlocked) return null;
    if (a.value != null && a.target != null && a.unit) {
      const remaining = Math.max(0, a.target - a.value);
      if (a.unit === "GPA") return `Falta ${remaining.toFixed(1)} de promedio`;
      return remaining === 0 ? "Casi listo" : `Faltan ${remaining} ${a.unit}`;
    }
    return null;
  })();
  const progressLabel = a.value != null ? `${formatAchievementValue(a.value, a.unit)}/${formatAchievementValue(a.target, a.unit)} ${a.unit || ""}`.trim() : `${pct}%`;
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      position: "relative",
      overflow: "hidden",
      opacity: a.unlocked ? 1 : 0.85
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -20,
      right: -20,
      width: 80,
      height: 80,
      borderRadius: "50%",
      background: a.unlocked ? `radial-gradient(closest-side, ${a.hue}33, transparent 70%)` : "transparent"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: a.unlocked ? a.hue : "var(--surface-2)",
      color: a.unlocked ? "#fff" : "var(--text-3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: a.unlocked ? `0 6px 14px ${a.hue}40` : "none",
      position: "relative",
      zIndex: 1,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(IconC, {
    size: 18,
    stroke: 2
  })), /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      color: "var(--text)",
      position: "relative",
      lineHeight: 1.2
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 2,
      lineHeight: 1.35,
      position: "relative",
      minHeight: 32
    }
  }, a.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      height: 4,
      background: "var(--surface-2)",
      borderRadius: 999,
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${pct}%`,
      background: a.unlocked ? a.hue : "var(--mute)",
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 5,
      display: "flex",
      flexDirection: "column",
      gap: 2,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10,
      color: a.unlocked ? a.hue : "var(--text-3)",
      fontWeight: 800,
      letterSpacing: "0.04em",
      lineHeight: 1.25
    }
  }, a.unlocked ? "DESBLOQUEADO" : progressLabel), hint && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10,
      color: "var(--accent)",
      fontWeight: 700,
      lineHeight: 1.25
    }
  }, hint)));
}
window.Screens.Notifications = NotificationsScreen;
window.Screens.Achievements = AchievementsScreen;

// ──────────────────────────────────────────────────────────────
// Connections (Social): persisted set of friend IDs the user has connected with.
// Also tracks per-id ts so the Activity Feed can show real "connected Xm ago".
// ──────────────────────────────────────────────────────────────
const CONNECTIONS_KEY = "horario_connections_v1";
const CONNECTIONS_META_KEY = "horario_connections_meta_v1";
function readConnMeta() {
  try {
    const raw = localStorage.getItem(CONNECTIONS_META_KEY);
    const p = raw ? JSON.parse(raw) : null;
    return p && typeof p === "object" ? p : {};
  } catch (err) {
    return {};
  }
}
function writeConnMeta(meta) {
  try {
    localStorage.setItem(CONNECTIONS_META_KEY, JSON.stringify(meta));
  } catch (err) {}
}
window.Connections = {
  read() {
    try {
      const raw = localStorage.getItem(CONNECTIONS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  },
  write(ids) {
    try {
      localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(ids));
    } catch (err) {}
  },
  toggle(id) {
    const cur = new Set(window.Connections.read());
    const meta = readConnMeta();
    if (cur.has(id)) {
      cur.delete(id);
      delete meta[id];
    } else {
      cur.add(id);
      meta[id] = Date.now();
    }
    window.Connections.write(Array.from(cur));
    writeConnMeta(meta);
    const connected = cur.has(id);
    if (connected) window.BackendAPI?.connectFriend?.(id);else window.BackendAPI?.disconnectFriend?.(id);
    return connected;
  },
  has(id) {
    return window.Connections.read().includes(id);
  },
  meta() {
    return readConnMeta();
  },
  tsFor(id) {
    return readConnMeta()[id] || null;
  }
};
})();
