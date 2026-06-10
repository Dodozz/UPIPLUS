// horario — Calendar (academic calendar with parciales, finales, entregas,
// días no hábiles, eventos institucionales). Reads window.EVENTS + window.SCHED.

const { Icon, TopBar } = window;

const CAL_MONTH_NAMES = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
];
const CAL_MONTH_SHORT = ["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"];
const CAL_WEEKDAY_LABELS = ["L","M","M","J","V","S","D"]; // Spanish, Mon-first
const CAL_DAY_NAMES_SHORT = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];

const CAL_EVENT_TYPES = {
  parcial:       { label: "Parciales",       color: "#ef4444", icon: "alert" },
  entrega:       { label: "Entregas",        color: "#f59e0b", icon: "flag" },
  final:         { label: "Finales",         color: "#7c3aed", icon: "award" },
  holiday:       { label: "Días libres",     color: "#10b981", icon: "heart" },
  institutional: { label: "Institucionales", color: "#0ea5e9", icon: "info" },
};

const calDateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

const calParseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

function CalendarScreen({ onBack, onOpenSubject, notify }) {
  // App's "today" is seeded to 2026-05-16 (Sáb), aligned with the rest of the demo data.
  const today = React.useMemo(() => new Date(2026, 4, 16), []);

  const [viewYear, setViewYear]   = React.useState(today.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(today.getMonth());
  const [selected, setSelected]   = React.useState(today);
  const [typeFilter, setTypeFilter] = React.useState("all");

  // Build the 6×7 grid of date cells for the current view month.
  const cells = React.useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthLast = new Date(viewYear, viewMonth, 0).getDate();
    const arr = [];
    for (let i = startOffset - 1; i >= 0; i--) {
      arr.push({ date: new Date(viewYear, viewMonth - 1, prevMonthLast - i), inMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      arr.push({ date: new Date(viewYear, viewMonth, d), inMonth: true });
    }
    while (arr.length < 42) {
      const last = arr[arr.length - 1].date;
      arr.push({ date: new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1), inMonth: false });
    }
    return arr;
  }, [viewYear, viewMonth]);

  // Index events by date once.
  const eventsByDate = React.useMemo(() => {
    const idx = {};
    (window.EVENTS || []).forEach(e => {
      if (!idx[e.date]) idx[e.date] = [];
      idx[e.date].push(e);
    });
    return idx;
  }, []);

  const passesFilter = (e) => typeFilter === "all" || e.type === typeFilter;

  const selectedKey   = calDateKey(selected);
  const todayKey      = calDateKey(today);
  const selectedEvents = (eventsByDate[selectedKey] || []).filter(passesFilter);

  // Pull recurring weekly classes for the selected weekday (only when no event-type filter is on).
  const selectedDayLabel = CAL_DAY_NAMES_SHORT[selected.getDay()];
  const isWeekday = selected.getDay() >= 1 && selected.getDay() <= 5;
  const classesForSelected = (isWeekday && typeFilter === "all")
    ? (window.SCHED || []).filter(c => c.day === selectedDayLabel)
    : [];

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  };
  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelected(today);
    notify?.("Hoy · " + selectedDayLabel, "info");
  };

  const visibleCount = (window.EVENTS || []).filter(passesFilter).length;

  const monthLongLabel = selected.toLocaleDateString("es-MX", {
    weekday: "long", day: "numeric", month: "long",
  });
  const monthLongLabelCap = monthLongLabel.replace(/^\w/, c => c.toUpperCase());

  // Compute "upcoming" — next 6 events from today.
  const upcoming = React.useMemo(() => {
    const t = todayKey;
    return (window.EVENTS || [])
      .filter(passesFilter)
      .filter(e => e.date >= t)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 6);
  }, [typeFilter, todayKey]);

  return (
    <div className="screen">
      <TopBar
        title="Calendario"
        subtitle="ACADÉMICO"
        onBack={onBack}
        action={
          <button className="iconbtn" onClick={goToday} title="Ir a hoy" aria-label="Ir a hoy">
            <Icon.target size={18} />
          </button>
        }
      />

      <div className="screen-body hs" style={{ padding: "8px 0 var(--tabbar-reserved)" }}>
        {/* Header */}
        <div style={{ margin: "0 18px 12px" }}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>VISTA MENSUAL</p>
          <h2 style={{ fontSize: "var(--text-h2)", lineHeight: 1.05, letterSpacing: "-0.035em", marginBottom: 7 }}>
            Parciales, entregas y eventos
          </h2>
          <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.45 }}>
            {visibleCount} eventos · sincronizado con tu horario.
          </p>
        </div>

        {/* Month picker */}
        <div className="card" style={{
          margin: "0 18px 12px", padding: "8px 10px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <button className="iconbtn" onClick={prevMonth} aria-label="Mes anterior">
            <Icon.chevL size={18} />
          </button>
          <div style={{ flex: 1, textAlign: "center" }}>
            <p className="eyebrow" style={{ fontSize: 10, marginBottom: 2 }}>{viewYear}</p>
            <h3 style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em" }}>
              {CAL_MONTH_NAMES[viewMonth]}
            </h3>
          </div>
          <button className="iconbtn" onClick={nextMonth} aria-label="Mes siguiente">
            <Icon.chevR size={18} />
          </button>
        </div>

        {/* Type filter */}
        <div className="hs scroll-row" style={{ margin: "0 18px 12px" }}>
          <button
            onClick={() => setTypeFilter("all")}
            className={typeFilter === "all" ? "chip chip-accent" : "chip"}
            style={{ flexShrink: 0 }}
          >
            Todo
          </button>
          {Object.entries(CAL_EVENT_TYPES).map(([key, conf]) => {
            const on = typeFilter === key;
            return (
              <button
                key={key}
                onClick={() => setTypeFilter(on ? "all" : key)}
                className={on ? "chip chip-accent" : "chip"}
                style={{ flexShrink: 0, ...(on ? { background: conf.color + "22", color: conf.color, borderColor: "transparent" } : {}) }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: conf.color }} />
                {conf.label}
              </button>
            );
          })}
        </div>

        {/* Calendar grid */}
        <div className="card" style={{ margin: "0 18px 14px", padding: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 6 }}>
            {CAL_WEEKDAY_LABELS.map((w, i) => (
              <div key={i} style={{
                textAlign: "center", fontSize: 10, fontWeight: 700,
                color: "var(--text-3)", letterSpacing: "0.08em",
              }}>{w}</div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
            {cells.map((cell, idx) => {
              const k = calDateKey(cell.date);
              const dayEvents = (eventsByDate[k] || []).filter(passesFilter);
              const isToday    = k === todayKey;
              const isSelected = k === selectedKey;
              const isWeekend  = cell.date.getDay() === 0 || cell.date.getDay() === 6;
              return (
                <button
                  key={idx}
                  onClick={() => setSelected(cell.date)}
                  aria-label={`${cell.date.getDate()} de ${CAL_MONTH_NAMES[cell.date.getMonth()]}${dayEvents.length ? `, ${dayEvents.length} eventos` : ""}`}
                  aria-pressed={isSelected}
                  style={{
                    aspectRatio: "1",
                    padding: 3,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: 3,
                    borderRadius: 10,
                    background: isSelected ? "var(--accent-tint)" : "transparent",
                    border: isSelected ? "1px solid var(--accent)" : "1px solid transparent",
                    opacity: cell.inMonth ? 1 : 0.32,
                    cursor: "pointer",
                    transitionProperty: "background, border-color, transform",
                    transitionDuration: ".15s",
                    transitionTimingFunction: "ease-out",
                  }}
                >
                  <span style={{
                    width: 24, height: 24,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12.5,
                    fontWeight: isToday ? 800 : 600,
                    fontVariantNumeric: "tabular-nums",
                    borderRadius: "50%",
                    background: isToday ? "var(--accent)" : "transparent",
                    color: isToday ? "#fff" : (isWeekend ? "var(--text-3)" : "var(--text)"),
                  }}>
                    {cell.date.getDate()}
                  </span>
                  <div style={{ display: "flex", gap: 2, minHeight: 5, alignItems: "center" }}>
                    {dayEvents.slice(0, 3).map((e, i) => {
                      const dotColor = e.sid
                        ? (window.subj(e.sid)?.color || CAL_EVENT_TYPES[e.type]?.color || "#888")
                        : (CAL_EVENT_TYPES[e.type]?.color || "#888");
                      return (
                        <span key={i} style={{
                          width: 5, height: 5, borderRadius: "50%", background: dotColor,
                        }} />
                      );
                    })}
                    {dayEvents.length > 3 && (
                      <span style={{
                        width: 5, height: 5, borderRadius: "50%", background: "var(--text-3)",
                      }} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected day detail */}
        <div className="fade-in" key={selectedKey} style={{ margin: "0 18px 12px" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>
            {monthLongLabelCap}
            {selectedKey === todayKey && (
              <span style={{
                marginLeft: 8, padding: "1px 7px", borderRadius: 999,
                background: "var(--accent-tint)", color: "var(--accent)",
                fontSize: 9.5, fontWeight: 800, letterSpacing: "0.06em",
              }}>HOY</span>
            )}
          </p>

          {selectedEvents.length === 0 && classesForSelected.length === 0 ? (
            <div className="card" style={{ padding: 28, textAlign: "center" }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: "var(--accent-tint)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                marginBottom: 14,
              }}>
                <Icon.calendar size={26} stroke={1.6} style={{ color: "var(--accent)" }} />
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Día sin eventos</h4>
              <p style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.5 }}>
                {typeFilter === "all"
                  ? "Nada agendado para este día."
                  : "Sin eventos del tipo seleccionado."}
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {selectedEvents.map(e => {
                const conf = CAL_EVENT_TYPES[e.type] || {};
                const color = e.sid ? (window.subj(e.sid)?.color) : conf.color;
                const IconC = Icon[conf.icon] || Icon.calendar;
                return (
                  <button
                    key={e.id}
                    onClick={() => e.sid && onOpenSubject?.(e.sid)}
                    className="card"
                    style={{
                      width: "100%", padding: 14,
                      display: "flex", gap: 12, alignItems: "center",
                      textAlign: "left",
                      cursor: e.sid ? "pointer" : "default",
                      transitionProperty: "transform",
                      transitionDuration: ".14s",
                    }}
                  >
                    <div style={{
                      width: 40, height: 40, borderRadius: 12,
                      background: color + "1f", color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <IconC size={18} stroke={2} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h5 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 2 }}>
                        {e.title}
                      </h5>
                      <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>
                        {e.time}
                        {e.time && (e.room || e.desc) ? " · " : ""}
                        {e.room ? `${e.room}${e.bldg ? ` (${e.bldg})` : ""}` : ""}
                        {!e.room && e.desc ? e.desc : ""}
                        {!e.time && !e.room && !e.desc ? (conf.label || "") : ""}
                      </p>
                    </div>
                    {e.sid && <Icon.chevR size={16} stroke={1.5} style={{ color: "var(--text-3)" }} />}
                  </button>
                );
              })}

              {classesForSelected.length > 0 && (
                <>
                  <p className="eyebrow" style={{ marginTop: 10, marginBottom: 6 }}>
                    CLASES DE {selectedDayLabel.toUpperCase()}
                  </p>
                  {classesForSelected.map(c => {
                    const ss = window.subj(c.sid);
                    return (
                      <button
                        key={c.id}
                        onClick={() => onOpenSubject?.(c.sid)}
                        className="card"
                        style={{
                          width: "100%", padding: 12,
                          display: "flex", gap: 12, alignItems: "center",
                          textAlign: "left",
                        }}
                      >
                        <span style={{
                          width: 6, height: 36, borderRadius: 3,
                          background: ss.color, flexShrink: 0,
                        }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h5 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 2 }}>{ss.short}</h5>
                          <p style={{ fontSize: 11.5, color: "var(--text-3)" }}>
                            {window.fmtTime(c.s)} – {window.fmtTime(c.e)} · {c.room} ({c.bldg})
                          </p>
                        </div>
                        <Icon.chevR size={16} stroke={1.5} style={{ color: "var(--text-3)" }} />
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>

        {/* Upcoming */}
        <div style={{ margin: "16px 18px 0" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>PRÓXIMOS</p>
          <div className="card motion-stagger" style={{ padding: 0, overflow: "hidden" }}>
            {upcoming.length === 0 ? (
              <div style={{ padding: 18, textAlign: "center", color: "var(--text-3)", fontSize: 12.5 }}>
                Sin eventos próximos en este filtro.
              </div>
            ) : upcoming.map((e, idx) => {
              const conf = CAL_EVENT_TYPES[e.type] || {};
              const color = e.sid ? (window.subj(e.sid)?.color) : conf.color;
              const eDate = calParseISO(e.date);
              const daysAway = Math.round((eDate - today) / 86400000);
              const daysLabel = daysAway === 0 ? "HOY"
                              : daysAway === 1 ? "MAÑANA"
                              : `EN ${daysAway} DÍAS`;
              return (
                <button
                  key={e.id}
                  onClick={() => {
                    setViewYear(eDate.getFullYear());
                    setViewMonth(eDate.getMonth());
                    setSelected(eDate);
                  }}
                  style={{
                    width: "100%", display: "flex", gap: 12, alignItems: "center",
                    padding: "12px 14px", textAlign: "left",
                    borderTop: idx ? ".5px solid var(--hairline)" : "none",
                    background: "transparent",
                    "--i": idx,
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: color + "16", color,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <span style={{ fontSize: 9, fontWeight: 700, lineHeight: 1, letterSpacing: "0.06em" }}>
                      {CAL_MONTH_SHORT[eDate.getMonth()]}
                    </span>
                    <span style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>
                      {eDate.getDate()}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h5 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 2, letterSpacing: "-0.01em" }}>
                      {e.title}
                    </h5>
                    <p style={{ fontSize: 11, color, fontWeight: 700, letterSpacing: "0.06em" }}>
                      {daysLabel}
                    </p>
                  </div>
                  <Icon.chevR size={16} stroke={1.5} style={{ color: "var(--text-3)" }} />
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Calendar = CalendarScreen;
