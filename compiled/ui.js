// Generated from ui.jsx. Do not edit directly.
(() => {
// horario — shared UI: chrome (top bar, tab bar), atoms (Avatar, GradeBar, SubjectStripe),
// and reusable Sheet/Sparkline components.

const {
  Icon
} = window;

// ─────────────────── Avatar ───────────────────
function Avatar({
  initials,
  color = "#1f6feb",
  size = 36,
  online = false,
  ring = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: "50%",
      background: `linear-gradient(135deg, ${color}, ${color}aa)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 700,
      fontSize: Math.round(size * 0.36),
      letterSpacing: "-0.02em",
      boxShadow: ring ? `0 0 0 2px var(--bg), 0 0 0 4px ${color}` : "0 1px 2px rgba(0,0,0,.12)"
    }
  }, initials), online && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: -1,
      bottom: -1,
      width: 10,
      height: 10,
      borderRadius: "50%",
      background: "var(--success)",
      boxShadow: "0 0 0 2px var(--bg-elev)"
    }
  }));
}

// ─────────────────── Subject color stripe ───────────────────
function SubjectStripe({
  sid,
  height = "auto"
}) {
  const s = window.subj(sid);
  return /*#__PURE__*/React.createElement("div", {
    className: "stripe",
    style: {
      background: s.color,
      height
    }
  });
}

// ─────────────────── Grade bar (0–10) ───────────────────
function GradeBar({
  value,
  height = 5,
  showLabel = false
}) {
  const n = parseFloat(value);
  const pct = isNaN(n) ? 0 : Math.min(100, n / 10 * 100);
  const col = isNaN(n) ? "var(--mute)" : n >= 6 ? "var(--success)" : n >= 5 ? "var(--warn)" : "var(--danger)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height,
      borderRadius: 999,
      background: "var(--surface-2)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${pct}%`,
      background: col,
      borderRadius: 999,
      transition: "width .5s cubic-bezier(.16,1,.3,1)"
    }
  })), showLabel && /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 12,
      color: col,
      fontWeight: 600,
      minWidth: 26,
      textAlign: "right"
    }
  }, isNaN(n) ? "—" : n.toFixed(1)));
}

// ─────────────────── Top bar (large-title Apple style) ───────────────────
function TopBar({
  title,
  subtitle,
  action,
  onBack,
  transparent = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "topbar",
    style: transparent ? {
      background: "transparent"
    } : undefined
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      minWidth: 0,
      flex: 1
    }
  }, onBack && /*#__PURE__*/React.createElement("button", {
    className: "iconbtn",
    onClick: onBack,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon.chevL, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, subtitle && /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 2
    }
  }, subtitle), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.1,
      color: "var(--text)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, title))), action);
}

// ─────────────────── Bottom tab bar (Liquid Capsule) ───────────────────
// Mobile-first: inactive tabs are icon-only (fixed 44px tap target),
// active tab expands to show its label inline with a filled icon variant
// and accent-tinted pill. Width morphs with a spring curve.
function TabBar({
  active,
  onChange
}) {
  const tabs = [{
    id: "home",
    label: "Hoy",
    icon: Icon.home,
    fill: Icon.homeFill
  }, {
    id: "tasks",
    label: "Tareas",
    icon: Icon.flag,
    fill: Icon.flagFill
  }, {
    id: "subj",
    label: "Materias",
    icon: Icon.book,
    fill: Icon.bookFill
  }, {
    id: "social",
    label: "Compañeros",
    icon: Icon.users,
    fill: Icon.usersFill
  }, {
    id: "more",
    label: "Más",
    icon: Icon.grid,
    fill: Icon.gridFill
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "tabbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tabbar-inner",
    role: "tablist",
    "aria-label": "Navegaci\xF3n principal"
  }, tabs.map(t => {
    const on = active === t.id;
    const IconC = on ? t.fill : t.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      className: `tab ${on ? "tab-active" : ""}`,
      onClick: () => onChange(t.id),
      role: "tab",
      "aria-selected": on,
      "aria-label": t.label,
      title: t.label
    }, /*#__PURE__*/React.createElement("span", {
      className: "tab-bg",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("span", {
      className: "tab-icon"
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 21,
      stroke: 1.85
    })), /*#__PURE__*/React.createElement("span", {
      className: "tab-label"
    }, t.label));
  })));
}

// ─────────────────── Sheet (slide-up modal) ───────────────────
function Sheet({
  open,
  onClose,
  children,
  title,
  height = "auto"
}) {
  const dialogRef = React.useRef(null);
  const lastFocusRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    lastFocusRef.current = document.activeElement;
    const focusableSelector = ["button:not([disabled])", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", "a[href]", "[tabindex]:not([tabindex='-1'])"].join(",");
    const focusFirst = () => {
      const focusables = Array.from(dialogRef.current?.querySelectorAll(focusableSelector) || []);
      (focusables[0] || dialogRef.current)?.focus?.();
    };
    const onKey = e => {
      if (e.key === "Escape") {
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = Array.from(dialogRef.current?.querySelectorAll(focusableSelector) || []);
      if (!focusables.length) {
        e.preventDefault();
        dialogRef.current?.focus?.();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    requestAnimationFrame(focusFirst);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lastFocusRef.current?.focus?.();
    };
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sheet-backdrop",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    ref: dialogRef,
    className: "sheet",
    style: {
      height
    },
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title || "Panel",
    tabIndex: -1
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-handle"
  }), title && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 22px 12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: "-0.02em"
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn iconbtn-flat",
    onClick: onClose,
    "aria-label": "Cerrar"
  }, /*#__PURE__*/React.createElement(Icon.x, {
    size: 18
  }))), children));
}

// ─────────────────── Sparkline (small SVG trend) ───────────────────
function Sparkline({
  values,
  color = "var(--accent)",
  width = 80,
  height = 28
}) {
  if (!values || values.length < 2) return null;
  const min = Math.min(...values),
    max = Math.max(...values);
  const range = max - min || 1;
  const stepX = width / (values.length - 1);
  const pts = values.map((v, i) => [i * stepX, height - (v - min) / range * (height - 4) - 2]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];
  return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    stroke: color,
    strokeWidth: "1.8",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: last[0],
    cy: last[1],
    r: "2.5",
    fill: color
  }));
}

// ─────────────────── Big rounded segmented control ───────────────────
function Segmented({
  options,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      padding: 3,
      gap: 2,
      borderRadius: 12,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline-2)"
    }
  }, options.map(opt => {
    const on = value === opt.id;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.id,
      onClick: () => onChange(opt.id),
      style: {
        minHeight: 34,
        padding: "6px 12px",
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 600,
        background: on ? "var(--surface-solid)" : "transparent",
        color: on ? "var(--text)" : "var(--text-3)",
        boxShadow: on ? "var(--shadow-sm)" : "none",
        transitionProperty: "background-color, color, box-shadow",
        transitionDuration: "var(--motion-fast)",
        transitionTimingFunction: "var(--ease-out-soft)"
      }
    }, opt.label);
  }));
}

// ─────────────────── Live class progress ring ───────────────────
function ClassProgress({
  progress = 0,
  size = 56,
  stroke = 4,
  color = "var(--accent)"
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - progress * c;
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    stroke: "var(--surface-2)",
    strokeWidth: stroke,
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    stroke: color,
    strokeWidth: stroke,
    fill: "none",
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: off,
    transform: `rotate(-90 ${size / 2} ${size / 2})`,
    style: {
      transition: "stroke-dashoffset .6s ease"
    }
  }));
}

// ─────────────────── Brand (logo mark + wordmark) ───────────────────
const BRANDS = {
  "upiicsa+": {
    name: "UPIICSA+",
    tag: "tu semana en órbita"
  },
  orbita: {
    name: "órbita",
    tag: "tu semana en órbita"
  },
  tempo: {
    name: "tempo",
    tag: "tu ritmo académico"
  },
  claro: {
    name: "claro",
    tag: "tu semana, clara"
  },
  horario: {
    name: "horario",
    tag: "UPIICSA"
  }
};
function BrandMark({
  size = 28,
  color = "var(--accent)",
  animate = false
}) {
  // Two-circle orbit symbol (works at favicon size and at hero size).
  const s = size;
  return /*#__PURE__*/React.createElement("svg", {
    width: s,
    height: s,
    viewBox: "0 0 28 28",
    style: {
      overflow: "visible"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "13",
    cy: "15",
    r: "9",
    stroke: color,
    strokeWidth: "2",
    fill: "none"
  }), /*#__PURE__*/React.createElement("g", {
    style: animate ? {
      transformOrigin: "13px 15px",
      animation: "satellite 3.2s linear infinite"
    } : undefined
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "22",
    cy: "6",
    r: "3",
    fill: color
  })));
}
function Wordmark({
  brand = "orbita",
  size = 28,
  color = "var(--text)",
  showMark = false
}) {
  const b = BRANDS[brand] || BRANDS.orbita;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      color
    }
  }, showMark && /*#__PURE__*/React.createElement(BrandMark, {
    size: Math.round(size * 0.9)
  }), /*#__PURE__*/React.createElement("span", {
    className: "wordmark",
    style: {
      fontSize: size
    }
  }, b.name));
}
Object.assign(window, {
  BRANDS,
  BrandMark,
  Wordmark
});
Object.assign(window, {
  Avatar,
  SubjectStripe,
  GradeBar,
  TopBar,
  TabBar,
  Sheet,
  Sparkline,
  Segmented,
  ClassProgress
});
})();
