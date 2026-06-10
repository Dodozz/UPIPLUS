// Generated from screen-home.jsx. Do not edit directly.
(() => {
// horario — Screen: Home (Today + Now/Next + Countdown + Agenda)
// Lives under window.Screens.Home

const {
  Icon,
  Avatar,
  TopBar,
  ClassProgress,
  Sparkline
} = window;

// ──────────────────────────────────────────────────────────────
// Pure helpers — given a simulated "now" (day + decimal hour),
// figure out what class is happening and what's next.
// ──────────────────────────────────────────────────────────────
function classesForDay(day) {
  return window.SCHED.filter(c => c.day === day).sort((a, b) => a.s - b.s);
}
function findNowNext({
  day,
  hour
}) {
  const todays = classesForDay(day);
  const now = todays.find(c => hour >= c.s && hour < c.e);
  let next = null;
  if (now) {
    next = todays.find(c => c.s > now.e - 0.001) || null;
  } else {
    next = todays.find(c => c.s > hour) || null;
  }
  return {
    now,
    next,
    todays
  };
}
function fmtClock(h) {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12 = (hh + 11) % 12 + 1;
  return `${h12}:${String(mm).padStart(2, "0")} ${ampm}`;
}
function minsBetween(a, b) {
  // a, b in decimal hours
  return Math.round((b - a) * 60);
}
function readHomeTasks() {
  const taskApi = window.TaskData || {};
  const storageKey = taskApi.storageKey || "horario_tasks_v2";
  const seed = taskApi.seed || [];
  const normalize = taskApi.normalize || (t => ({
    ...t,
    status: t.status || (t.done ? "done" : "todo")
  }));
  try {
    const saved = localStorage.getItem(storageKey);
    const parsed = saved ? JSON.parse(saved) : null;
    if (Array.isArray(parsed)) return parsed.map(normalize);
  } catch (err) {}
  return seed.map(normalize);
}
function getAttendanceSummary() {
  const entries = Object.entries(window.SUBJECT_STATE).map(([sid, st]) => ({
    sid,
    absences: st.absences || 0
  })).sort((a, b) => b.absences - a.absences);
  return {
    total: entries.reduce((sum, it) => sum + it.absences, 0),
    focusSid: entries[0]?.sid || Object.keys(window.SUBJECTS)[0]
  };
}
function getRiskSummary() {
  const entries = Object.entries(window.SUBJECT_STATE).map(([sid, st]) => {
    const average = window.avg(st);
    const riskScore = (average != null && average < 6 ? 2 : 0) + ((st.absences || 0) >= 3 ? 1 : 0);
    return {
      sid,
      average,
      absences: st.absences || 0,
      riskScore
    };
  }).filter(it => it.riskScore > 0).sort((a, b) => b.riskScore - a.riskScore || b.absences - a.absences);
  return {
    count: entries.length,
    focusSid: entries[0]?.sid || Object.keys(window.SUBJECTS)[0]
  };
}
function getWeekdayDates(referenceDate = new Date()) {
  const monday = new Date(referenceDate);
  monday.setHours(12, 0, 0, 0);
  monday.setDate(referenceDate.getDate() - (referenceDate.getDay() + 6) % 7);
  return Array.from({
    length: 5
  }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.getDate();
  });
}
function getGpaTrend(subjectState) {
  const periods = ["p1", "p2", "p3"];
  return periods.map(period => {
    const values = Object.values(subjectState).map(st => parseFloat(st?.[period])).filter(v => Number.isFinite(v));
    if (!values.length) return null;
    return +(values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(2);
  }).filter(v => v != null);
}
function getGpaDelta(trend) {
  if (!trend || trend.length < 2) return null;
  const delta = +(trend[trend.length - 1] - trend[trend.length - 2]).toFixed(1);
  return Number.isFinite(delta) ? delta : null;
}

// ──────────────────────────────────────────────────────────────
function HomeNowCard({
  now,
  next,
  todays,
  day,
  hour,
  isCurrentDay,
  onOpenClass,
  onOpenTasks
}) {
  const dayCount = todays.length;
  if (now) {
    const s = window.subj(now.sid);
    const elapsed = hour - now.s;
    const duration = now.e - now.s;
    const progress = Math.max(0, Math.min(1, elapsed / duration));
    const remaining = Math.round((now.e - hour) * 60);
    return /*#__PURE__*/React.createElement("button", {
      className: "glass home-hero-card",
      onClick: () => onOpenClass(now),
      style: {
        display: "flex",
        gap: 14,
        position: "relative",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: -40,
        right: -40,
        width: 180,
        height: 180,
        background: `radial-gradient(closest-side, ${s.color}33, transparent 70%)`,
        pointerEvents: "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "stripe",
      style: {
        background: s.color,
        width: 4
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "live-dot"
    }), /*#__PURE__*/React.createElement("span", {
      className: "eyebrow",
      style: {
        color: "var(--success)"
      }
    }, "EN CLASE \xB7 termina en ", remaining, " min")), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.15,
        marginBottom: 6,
        color: "var(--text)"
      }
    }, s.name), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        fontSize: 12.5,
        color: "var(--text-2)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon.mapPin, {
      size: 13
    }), " ", now.bldg, " \xB7 ", now.room), /*#__PURE__*/React.createElement("span", {
      className: "tick",
      style: {
        marginTop: 7
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon.clock, {
      size: 13
    }), " ", fmtClock(now.s), " \u2014 ", fmtClock(now.e))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 5,
        borderRadius: 999,
        background: "var(--surface-2)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${(progress * 100).toFixed(0)}%`,
        background: s.color,
        transition: "width .6s ease",
        borderRadius: 999
      }
    })))), /*#__PURE__*/React.createElement(ClassProgress, {
      progress: progress,
      color: s.color,
      size: 64,
      stroke: 5
    }));
  }
  if (!isCurrentDay && next) {
    const s = window.subj(next.sid);
    return /*#__PURE__*/React.createElement("button", {
      className: "glass home-hero-card",
      style: {
        display: "flex",
        gap: 14,
        position: "relative",
        overflow: "hidden"
      },
      onClick: () => onOpenClass(next)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: -46,
        right: -46,
        width: 170,
        height: 170,
        background: `radial-gradient(closest-side, ${s.color}2e, transparent 70%)`,
        pointerEvents: "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "stripe",
      style: {
        background: s.color,
        width: 4
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "eyebrow",
      style: {
        marginBottom: 6,
        color: "var(--accent)"
      }
    }, "AGENDA \xB7 ", day, " \xB7 ", dayCount, " CLASE", dayCount === 1 ? "" : "S"), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.15,
        marginBottom: 6
      }
    }, s.name), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        fontSize: 12.5,
        color: "var(--text-2)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon.clock, {
      size: 13
    }), " ", fmtClock(next.s), " \u2014 ", fmtClock(next.e)), /*#__PURE__*/React.createElement("span", {
      className: "tick",
      style: {
        marginTop: 7
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon.book, {
      size: 13
    }), " ", s.short)), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12,
        color: "var(--text-3)",
        marginTop: 10
      }
    }, next.bldg, " \xB7 ", next.room, " \xB7 toca para abrir la materia")), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 58,
        height: 58,
        borderRadius: 18,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: s.color + "1f",
        color: s.color,
        alignSelf: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 24,
      stroke: 1.7
    })));
  }
  if (isCurrentDay && next) {
    const s = window.subj(next.sid);
    const minsToStart = minsBetween(hour, next.s);
    const human = minsToStart < 60 ? `${minsToStart} min` : minsToStart < 60 * 24 ? `${Math.floor(minsToStart / 60)} h ${minsToStart % 60} min` : `${Math.floor(minsToStart / 60 / 24)} d`;
    return /*#__PURE__*/React.createElement("button", {
      className: "glass home-hero-card",
      style: {
        display: "flex",
        gap: 14
      },
      onClick: () => onOpenClass(next)
    }, /*#__PURE__*/React.createElement("div", {
      className: "stripe",
      style: {
        background: s.color,
        width: 4
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      className: "eyebrow",
      style: {
        marginBottom: 6,
        color: "var(--text-2)"
      }
    }, "SIGUIENTE EN ", human.toUpperCase()), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.15,
        marginBottom: 4
      }
    }, s.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        color: "var(--text-2)"
      }
    }, fmtClock(next.s), " \xB7 ", next.bldg, " \xB7 ", next.room)), /*#__PURE__*/React.createElement("span", {
      className: "iconbtn",
      style: {
        alignSelf: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 20
    })));
  }
  return /*#__PURE__*/React.createElement("button", {
    className: "glass home-hero-card",
    style: {
      justifyContent: "center"
    },
    onClick: onOpenTasks
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 4
    }
  }, "HOY"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.025em"
    }
  }, isCurrentDay ? "Sin clases · día libre" : `${day} · sin clases`), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-2)",
      marginTop: 4
    }
  }, "Aprovecha para adelantar lo pendiente."));
}
function NextEvalCard({
  onOpenSubject
}) {
  // Pick the most urgent one
  const all = Object.entries(window.SUBJECT_STATE).map(([sid, st]) => ({
    sid,
    ...st.nextEval,
    daysNum: parseInt(st.nextEval.in)
  })).sort((a, b) => a.daysNum - b.daysNum);
  const next = all[0];
  const s = window.subj(next.sid);
  return /*#__PURE__*/React.createElement("button", {
    className: "card home-action-card",
    style: {
      padding: 16,
      display: "flex",
      gap: 12,
      alignItems: "center"
    },
    onClick: () => onOpenSubject(next.sid)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      flexShrink: 0,
      background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`,
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      lineHeight: 1,
      boxShadow: `0 8px 18px ${s.color}40`
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 24,
      fontWeight: 400
    }
  }, next.daysNum), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: "0.08em",
      marginTop: 2,
      opacity: 0.9
    }
  }, "D\xCDAS")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      lineHeight: 1.2
    }
  }, next.type, " \xB7 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-2)",
      fontWeight: 600
    }
  }, s.short)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 2
    }
  }, next.date)), /*#__PURE__*/React.createElement(Icon.chevR, {
    size: 18,
    stroke: 1.5,
    style: {
      color: "var(--text-3)"
    }
  }));
}

// ──────────────────────────────────────────────────────────────
// Week pills (Lun–Vie)
// ──────────────────────────────────────────────────────────────
function WeekPills({
  selected,
  onSelect,
  todayShort
}) {
  const dates = getWeekdayDates();
  const isSchoolDay = window.DAYS.includes(todayShort);
  return /*#__PURE__*/React.createElement(React.Fragment, null, !isSchoolDay && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginBottom: 8
    }
  }, "Hoy es ", todayShort, "; mostrando la semana escolar."), /*#__PURE__*/React.createElement("div", {
    className: "weekrow"
  }, window.DAYS.map((d, i) => {
    const on = d === selected;
    const today = d === todayShort;
    return /*#__PURE__*/React.createElement("button", {
      key: d,
      onClick: () => onSelect(d),
      className: `daycell ${on ? "daycell-active" : ""} ${today ? "daycell-today" : ""}`
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: "0.06em",
        color: on ? "var(--text-3)" : "var(--text-3)",
        textTransform: "uppercase"
      }
    }, d), /*#__PURE__*/React.createElement("div", {
      className: "display",
      style: {
        fontSize: 26,
        fontWeight: 400,
        marginTop: 2,
        color: today ? "var(--accent)" : "var(--text)"
      }
    }, dates[i]), window.SCHED.filter(c => c.day === d).length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 2,
        justifyContent: "center",
        marginTop: 4
      }
    }, classesForDay(d).slice(0, 4).map(c => /*#__PURE__*/React.createElement("div", {
      key: c.id,
      style: {
        width: 4,
        height: 4,
        borderRadius: "50%",
        background: window.subj(c.sid).color,
        opacity: 0.85
      }
    }))));
  })));
}

// ──────────────────────────────────────────────────────────────
// Today's agenda
// ──────────────────────────────────────────────────────────────
function AgendaList({
  day,
  hour,
  onOpenClass
}) {
  const list = classesForDay(day);
  if (!list.length) {
    return /*#__PURE__*/React.createElement("div", {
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
    }, /*#__PURE__*/React.createElement(Icon.smile, {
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
    }, "Sin clases este d\xEDa"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12.5,
        color: "var(--text-3)",
        lineHeight: 1.5
      }
    }, "Aprovecha para adelantar tareas o repasar parciales."));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "motion-stagger",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, list.map((c, idx) => {
    const s = window.subj(c.sid);
    const isNow = hour >= c.s && hour < c.e;
    const isPast = hour >= c.e;
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => onOpenClass(c),
      className: "card",
      style: {
        padding: "12px 14px",
        display: "flex",
        gap: 12,
        alignItems: "center",
        textAlign: "left",
        opacity: isPast ? 0.55 : 1,
        borderColor: isNow ? s.color + "55" : "var(--hairline)",
        "--i": idx
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 60,
        whiteSpace: "nowrap",
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "mono",
      style: {
        fontSize: 12,
        fontWeight: 700,
        lineHeight: 1
      }
    }, fmtClock(c.s)), /*#__PURE__*/React.createElement("div", {
      className: "mono",
      style: {
        fontSize: 10.5,
        color: "var(--text-3)",
        marginTop: 2
      }
    }, fmtClock(c.e))), /*#__PURE__*/React.createElement("div", {
      className: "stripe",
      style: {
        background: s.color,
        width: 3
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 2
      }
    }, isNow && /*#__PURE__*/React.createElement("span", {
      className: "live-dot"
    }), /*#__PURE__*/React.createElement("h4", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        color: "var(--text)"
      }
    }, s.name)), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, c.bldg, " \xB7 ", c.room, "  \xB7  ", c.grp)), /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 16,
      stroke: 1.5,
      style: {
        color: "var(--text-3)"
      }
    }));
  }));
}

// ──────────────────────────────────────────────────────────────
// WeekFeature — compact week-at-a-glance grid (tap → full Semana)
// ──────────────────────────────────────────────────────────────
function WeekFeature({
  sim,
  onOpen
}) {
  const days = window.DAYS;
  const HOUR_START = 8;
  const HOUR_END = 22;
  const SPAN = HOUR_END - HOUR_START;
  const GRID_H = 116;
  const HEADER_H = 18;
  const PAD_TOP = 4;
  const usable = GRID_H - HEADER_H - PAD_TOP;
  const pxPerHour = usable / SPAN;
  const totalClasses = window.SCHED.length;
  const totalHours = Math.round(window.SCHED.reduce((acc, c) => acc + (c.e - c.s), 0));
  const byDay = days.map(d => ({
    d,
    n: window.SCHED.filter(c => c.day === d).length
  }));
  const busiest = byDay.reduce((a, b) => b.n > a.n ? b : a, {
    d: "—",
    n: 0
  });
  const todayCount = window.SCHED.filter(c => c.day === sim.day).length;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onOpen,
    className: "card",
    style: {
      padding: 16,
      width: "100%",
      textAlign: "left",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "VISTA SEMANAL"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      marginTop: 3,
      lineHeight: 1.2
    }
  }, "Tu semana de un vistazo"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginTop: 3
    }
  }, todayCount > 0 ? `Hoy: ${todayCount} clase${todayCount === 1 ? "" : "s"} · día más cargado: ${busiest.d}` : `Hoy: libre · día más cargado: ${busiest.d}`)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 3,
      fontSize: 12,
      fontWeight: 600,
      color: "var(--accent)",
      flexShrink: 0,
      marginTop: 2
    }
  }, "Abrir ", /*#__PURE__*/React.createElement(Icon.chevR, {
    size: 13,
    stroke: 2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 5,
      height: GRID_H
    }
  }, days.map(d => {
    const isToday = d === sim.day;
    const dayClasses = window.SCHED.filter(c => c.day === d);
    return /*#__PURE__*/React.createElement("div", {
      key: d,
      style: {
        position: "relative",
        height: GRID_H,
        borderRadius: 9,
        background: isToday ? "var(--accent-tint)" : "var(--surface-2)",
        border: isToday ? ".5px solid var(--accent)" : ".5px solid var(--hairline-2)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: 4,
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: 9.5,
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: isToday ? "var(--accent)" : "var(--text-3)",
        textTransform: "uppercase",
        pointerEvents: "none"
      }
    }, d), dayClasses.map(c => {
      const s = window.subj(c.sid);
      const top = HEADER_H + PAD_TOP + (c.s - HOUR_START) * pxPerHour;
      const h = Math.max(3, (c.e - c.s) * pxPerHour - 1);
      return /*#__PURE__*/React.createElement("div", {
        key: c.id,
        style: {
          position: "absolute",
          top,
          left: 3,
          right: 3,
          height: h,
          background: `linear-gradient(165deg, ${s.color}, ${s.color}c0)`,
          borderRadius: 4,
          boxShadow: `0 1px 4px ${s.color}33`
        },
        title: `${s.short} · ${c.s}:00–${c.e}:00`
      });
    }), isToday && sim.hour >= HOUR_START && sim.hour <= HOUR_END && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: HEADER_H + PAD_TOP + (sim.hour - HOUR_START) * pxPerHour,
        left: -1,
        right: -1,
        height: 2,
        background: "var(--accent)",
        zIndex: 3,
        borderRadius: 999,
        boxShadow: "0 0 8px var(--accent-glow)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: -3,
        top: -3,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "var(--accent)",
        boxShadow: "0 0 0 2px var(--bg-elev)"
      }
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 18,
      paddingTop: 10,
      borderTop: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 22,
      lineHeight: 1,
      fontWeight: 400
    }
  }, totalClasses), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      fontWeight: 600
    }
  }, "clases")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 22,
      lineHeight: 1,
      fontWeight: 400
    }
  }, totalHours), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      fontWeight: 600
    }
  }, "horas")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: 11.5,
      color: "var(--text-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "var(--accent)"
    }
  }), "Ahora")));
}

// ──────────────────────────────────────────────────────────────
// GPA mini stat
// ──────────────────────────────────────────────────────────────
function GpaCard({
  onOpen
}) {
  const allAvg = Object.values(window.SUBJECT_STATE).map(s => window.avg(s)).filter(v => v != null);
  const gpa = allAvg.length ? (allAvg.reduce((a, b) => a + b, 0) / allAvg.length).toFixed(2) : "—";
  const trend = getGpaTrend(window.SUBJECT_STATE);
  const delta = getGpaDelta(trend);
  const risk = getRiskSummary();
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 16,
      display: "flex",
      gap: 14,
      alignItems: "center",
      cursor: "pointer"
    },
    onClick: onOpen
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 44,
      fontWeight: 400
    }
  }, gpa), delta != null && delta !== 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: delta > 0 ? "var(--success)" : "var(--danger)",
      fontWeight: 600,
      display: "inline-flex",
      alignItems: "center",
      gap: 2
    }
  }, delta > 0 ? /*#__PURE__*/React.createElement(Icon.arrowU, {
    size: 12
  }) : /*#__PURE__*/React.createElement(Icon.trend, {
    size: 12
  }), delta > 0 ? "+" : "", delta.toFixed(1))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 2
    }
  }, "Promedio \xB7 ", risk.count, " en riesgo")), /*#__PURE__*/React.createElement(Sparkline, {
    values: trend,
    color: "var(--accent)",
    width: 84,
    height: 32
  }));
}

// ──────────────────────────────────────────────────────────────
// Hot streak / quick stats row
// ──────────────────────────────────────────────────────────────
// ──────────────────────────────────────────────────────────────
// HOME SCREEN
// ──────────────────────────────────────────────────────────────
function HomeQuickStatRow({
  onTasks,
  onAttendance,
  onRisk
}) {
  const tasks = readHomeTasks();
  const taskApi = window.TaskData || {};
  const isOverdue = taskApi.isOverdue || (() => false);
  const pending = tasks.filter(t => t.status !== "done").length;
  const overdue = tasks.filter(isOverdue).length;
  const attendance = getAttendanceSummary();
  const risk = getRiskSummary();
  const items = [{
    id: "tasks",
    label: "Pendientes",
    value: pending,
    sub: overdue ? `${overdue} vencida${overdue === 1 ? "" : "s"}` : "Tareas",
    icon: Icon.flag,
    hue: "var(--accent)",
    onClick: onTasks
  }, {
    id: "abs",
    label: "Faltas",
    value: attendance.total,
    sub: "Asistencia",
    icon: Icon.alert,
    hue: "var(--warn)",
    onClick: () => onAttendance(attendance.focusSid)
  }, {
    id: "risk",
    label: "Riesgo",
    value: risk.count,
    sub: "Materias",
    icon: Icon.flame,
    hue: "var(--danger)",
    onClick: () => onRisk(risk.focusSid)
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "motion-stagger",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 8
    }
  }, items.map((it, idx) => {
    const IconC = it.icon;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      className: "card home-action-card",
      style: {
        padding: 12,
        "--i": idx
      },
      onClick: it.onClick
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        color: it.hue,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 14,
      stroke: 2
    }), /*#__PURE__*/React.createElement("span", {
      className: "eyebrow",
      style: {
        color: "var(--text-3)"
      }
    }, it.label)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: 4,
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "display",
      style: {
        fontSize: 26
      }
    }, it.value), /*#__PURE__*/React.createElement(Icon.chevR, {
      size: 13,
      stroke: 1.8,
      style: {
        color: "var(--text-3)"
      }
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 10.5,
        color: "var(--text-3)",
        marginTop: 2,
        fontWeight: 600,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, it.sub));
  }));
}
function HomeScreen({
  sim,
  onNav,
  onOpenClass,
  onOpenSubject,
  onProfile,
  onShare,
  onQuickCreate,
  onToggleAutoSync
}) {
  const [day, setDay] = React.useState(sim.day);
  React.useEffect(() => setDay(sim.day), [sim.day]);
  const isCurrentDay = day === sim.day;
  const {
    now,
    next,
    todays
  } = findNowNext({
    day,
    hour: isCurrentDay ? sim.hour : -1
  });
  const greeting = sim.hour < 12 ? "Buenos días" : sim.hour < 19 ? "Buenas tardes" : "Buenas noches";
  const notifCount = window.Notifications?.count?.() || 0;
  const liveClock = (() => {
    const h = Math.floor(sim.hour);
    const m = Math.round((sim.hour - h) * 60);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = (h + 11) % 12 + 1;
    return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
  })();
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Hoy",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: () => onNav("notifications"),
      title: "Notificaciones",
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Icon.bell, {
      size: 18
    }), notifCount > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: 4,
        right: 4,
        minWidth: 16,
        height: 16,
        padding: "0 4px",
        borderRadius: 999,
        background: "var(--danger)",
        color: "#fff",
        fontSize: 9.5,
        fontWeight: 800,
        lineHeight: "16px",
        textAlign: "center",
        boxShadow: "0 0 0 1.5px var(--bg-elev)",
        fontFamily: "'Geist', system-ui"
      }
    }, notifCount > 9 ? "9+" : notifCount)), /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: onShare,
      title: "Compartir"
    }, /*#__PURE__*/React.createElement(Icon.share, {
      size: 18
    })), /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: onQuickCreate,
      title: "Crear r\xE1pido",
      "aria-label": "Crear r\xE1pido"
    }, /*#__PURE__*/React.createElement(Icon.plus, {
      size: 18
    })), /*#__PURE__*/React.createElement("button", {
      onClick: onProfile,
      style: {
        padding: 0,
        background: "transparent",
        border: 0
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      initials: window.STUDENT.initials,
      color: "var(--accent)",
      size: 38
    })))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs stagger screen-pad",
    style: {
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HomeNowCard, {
    now: now,
    next: next,
    todays: todays,
    day: day,
    hour: sim.hour,
    isCurrentDay: isCurrentDay,
    onOpenClass: onOpenClass,
    onOpenTasks: () => onNav("tasks")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(WeekPills, {
    selected: day,
    onSelect: setDay,
    todayShort: sim.day
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      fontSize: 11.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: sim.autoSync ? "var(--success)" : "var(--mute)",
      boxShadow: sim.autoSync ? "0 0 0 3px rgba(22,163,74,.18)" : "none"
    }
  }), sim.autoSync ? "Hora real" : "Simulación", " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--text-2)",
      fontWeight: 700
    }
  }, liveClock)), /*#__PURE__*/React.createElement("button", {
    onClick: onToggleAutoSync,
    className: "chip",
    style: {
      fontSize: 11,
      fontWeight: 700,
      height: 24,
      background: sim.autoSync ? "var(--accent-tint)" : "var(--surface-2)",
      color: sim.autoSync ? "var(--accent)" : "var(--text-2)",
      border: 0
    }
  }, sim.autoSync ? "Auto" : "Activar auto")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(NextEvalCard, {
    onOpenSubject: sid => onOpenSubject(sid)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(HomeQuickStatRow, {
    onTasks: () => onNav("tasks"),
    onAttendance: sid => onOpenSubject(sid, "asistencia"),
    onRisk: sid => onOpenSubject(sid)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginTop: 22,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: "-0.02em"
    }
  }, day === sim.day ? "Hoy" : day)), /*#__PURE__*/React.createElement(AgendaList, {
    day: day,
    hour: day === sim.day ? sim.hour : -1,
    onOpenClass: onOpenClass
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(WeekFeature, {
    sim: sim,
    onOpen: () => onNav("week")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(GpaCard, {
    onOpen: () => onNav("calc")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })));
}
window.Screens = window.Screens || {};
window.Screens.Home = HomeScreen;
})();
