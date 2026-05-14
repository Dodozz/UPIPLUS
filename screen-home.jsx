// horario — Screen: Home (Today + Now/Next + Countdown + Agenda)
// Lives under window.Screens.Home

const { Icon, Avatar, SubjectStripe, GradeBar, TopBar, ClassProgress, Sparkline, Segmented } = window;

// ──────────────────────────────────────────────────────────────
// Pure helpers — given a simulated "now" (day + decimal hour),
// figure out what class is happening and what's next.
// ──────────────────────────────────────────────────────────────
function classesForDay(day) {
  return window.SCHED.filter(c => c.day === day).sort((a,b) => a.s - b.s);
}

function findNowNext({ day, hour }) {
  const todays = classesForDay(day);
  const now = todays.find(c => hour >= c.s && hour < c.e);
  let next = null;
  if (now) {
    next = todays.find(c => c.s > now.e - 0.001) || null;
  } else {
    next = todays.find(c => c.s > hour) || null;
  }
  return { now, next, todays };
}

function fmtClock(h) {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const ampm = hh >= 12 ? "PM" : "AM";
  const h12 = ((hh + 11) % 12) + 1;
  return `${h12}:${String(mm).padStart(2, "0")} ${ampm}`;
}

function minsBetween(a, b) {
  // a, b in decimal hours
  return Math.round((b - a) * 60);
}

// ──────────────────────────────────────────────────────────────
// NowCard — the hero
// ──────────────────────────────────────────────────────────────
function NowCard({ now, next, hour, onOpenClass }) {
  if (now) {
    const s = window.subj(now.sid);
    const elapsed = hour - now.s;
    const duration = now.e - now.s;
    const progress = Math.max(0, Math.min(1, elapsed / duration));
    const remaining = Math.round((now.e - hour) * 60);
    return (
      <div
        className="glass"
        onClick={() => onOpenClass(now)}
        style={{
          padding: 18, borderRadius: 22,
          display: "flex", gap: 14, position: "relative", overflow: "hidden",
          cursor: "pointer",
        }}
      >
        {/* color halo */}
        <div style={{
          position: "absolute", top: -40, right: -40, width: 180, height: 180,
          background: `radial-gradient(closest-side, ${s.color}33, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div className="stripe" style={{ background: s.color, width: 4 }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span className="live-dot" />
            <span className="eyebrow" style={{ color: "var(--success)" }}>EN CLASE · termina en {remaining} min</span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: 6, color: "var(--text)" }}>
            {s.name}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, fontSize: 12.5, color: "var(--text-2)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon.mapPin size={13} /> {now.bldg} · {now.room}
            </span>
            <span className="tick" style={{ marginTop: 7 }} />
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon.clock size={13} /> {fmtClock(now.s)} — {fmtClock(now.e)}
            </span>
          </div>
          <div style={{ marginTop: 10 }}>
            <GradeBar value="" />
            <div style={{ marginTop: -6 }}>
              <div style={{ height: 5, borderRadius: 999, background: "var(--surface-2)", overflow: "hidden", marginTop: 6 }}>
                <div style={{
                  height: "100%", width: `${(progress*100).toFixed(0)}%`,
                  background: s.color, transition: "width .6s ease",
                  borderRadius: 999,
                }} />
              </div>
            </div>
          </div>
        </div>
        <ClassProgress progress={progress} color={s.color} size={64} stroke={5} />
      </div>
    );
  }

  // No class right now — show "next in X"
  if (next) {
    const s = window.subj(next.sid);
    const minsToStart = minsBetween(hour, next.s);
    const human = minsToStart < 60 ? `${minsToStart} min` :
                  minsToStart < 60 * 24 ? `${Math.floor(minsToStart/60)} h ${minsToStart%60} min` :
                  `${Math.floor(minsToStart/60/24)} d`;
    return (
      <div className="glass" style={{ padding: 18, borderRadius: 22, display: "flex", gap: 14 }} onClick={() => onOpenClass(next)}>
        <div className="stripe" style={{ background: s.color, width: 4 }} />
        <div style={{ flex: 1 }}>
          <p className="eyebrow" style={{ marginBottom: 6, color: "var(--text-2)" }}>SIGUIENTE EN {human.toUpperCase()}</p>
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: 4 }}>
            {s.name}
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-2)" }}>
            {fmtClock(next.s)} · {next.bldg} · {next.room}
          </p>
        </div>
        <button className="iconbtn" style={{ alignSelf: "center" }}>
          <Icon.chevR size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="glass" style={{ padding: 22, borderRadius: 22 }}>
      <p className="eyebrow" style={{ marginBottom: 4 }}>HOY</p>
      <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.025em" }}>Sin clases · día libre</h2>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginTop: 4 }}>Aprovecha para adelantar lo pendiente.</p>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Countdown to next evaluation (across all subjects)
// ──────────────────────────────────────────────────────────────
function NextEvalCard({ onOpen }) {
  // Pick the most urgent one
  const all = Object.entries(window.SUBJECT_STATE)
    .map(([sid, st]) => ({ sid, ...st.nextEval, daysNum: parseInt(st.nextEval.in) }))
    .sort((a,b) => a.daysNum - b.daysNum);
  const next = all[0];
  const s = window.subj(next.sid);
  return (
    <div className="card" style={{ padding: 16, display: "flex", gap: 12, alignItems: "center", cursor: "pointer" }} onClick={onOpen}>
      <div style={{
        width: 52, height: 52, borderRadius: 14, flexShrink: 0,
        background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", lineHeight: 1,
        boxShadow: `0 8px 18px ${s.color}40`,
      }}>
        <span className="display" style={{ fontSize: 24, fontWeight: 400 }}>{next.daysNum}</span>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", marginTop: 2, opacity: 0.9 }}>DÍAS</span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.2 }}>
          {next.type} · <span style={{ color: "var(--text-2)", fontWeight: 600 }}>{s.short}</span>
        </h3>
        <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{next.date}</p>
      </div>
      <Icon.chevR size={18} stroke={1.5} style={{ color: "var(--text-3)" }} />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Week pills (Lun–Vie)
// ──────────────────────────────────────────────────────────────
function WeekPills({ selected, onSelect, todayShort }) {
  const dates = [11, 12, 13, 14, 15]; // demo "this week"
  return (
    <div className="weekrow">
      {window.DAYS.map((d, i) => {
        const on = d === selected;
        const today = d === todayShort;
        return (
          <button
            key={d}
            onClick={() => onSelect(d)}
            className={`daycell ${on ? "daycell-active" : ""} ${today ? "daycell-today" : ""}`}
          >
            <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.06em", color: on ? "var(--text-3)" : "var(--text-3)", textTransform: "uppercase" }}>
              {d}
            </div>
            <div className="display" style={{ fontSize: 26, fontWeight: 400, marginTop: 2, color: today ? "var(--accent)" : "var(--text)" }}>
              {dates[i]}
            </div>
            {window.SCHED.filter(c => c.day === d).length > 0 && (
              <div style={{ display: "flex", gap: 2, justifyContent: "center", marginTop: 4 }}>
                {classesForDay(d).slice(0, 4).map(c => (
                  <div key={c.id} style={{ width: 4, height: 4, borderRadius: "50%", background: window.subj(c.sid).color, opacity: 0.85 }} />
                ))}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Today's agenda
// ──────────────────────────────────────────────────────────────
function AgendaList({ day, hour, onOpenClass }) {
  const list = classesForDay(day);
  if (!list.length) {
    return (
      <div style={{ textAlign: "center", padding: "32px 0", color: "var(--text-3)", fontSize: 13 }}>
        Sin clases este día
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {list.map(c => {
        const s = window.subj(c.sid);
        const isNow = hour >= c.s && hour < c.e;
        const isPast = hour >= c.e;
        return (
          <button
            key={c.id}
            onClick={() => onOpenClass(c)}
            className="card"
            style={{
              padding: "12px 14px", display: "flex", gap: 12, alignItems: "center",
              textAlign: "left", opacity: isPast ? 0.55 : 1,
              borderColor: isNow ? s.color + "55" : "var(--hairline)",
            }}
          >
            <div style={{ width: 44, textAlign: "left" }}>
              <div className="mono" style={{ fontSize: 13, fontWeight: 700, lineHeight: 1 }}>{c.s}:00</div>
              <div className="mono" style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>{c.e}:00</div>
            </div>
            <div className="stripe" style={{ background: s.color, width: 3 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                {isNow && <span className="live-dot" />}
                <h4 style={{
                  fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--text)",
                }}>{s.name}</h4>
              </div>
              <p style={{ fontSize: 11.5, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {c.bldg} · {c.room}  ·  {c.grp}
              </p>
            </div>
            <Icon.chevR size={16} stroke={1.5} style={{ color: "var(--text-3)" }} />
          </button>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// GPA mini stat
// ──────────────────────────────────────────────────────────────
function GpaCard({ onOpen }) {
  const allAvg = Object.values(window.SUBJECT_STATE).map(s => window.avg(s)).filter(v => v != null);
  const gpa = (allAvg.reduce((a,b)=>a+b,0) / allAvg.length).toFixed(2);
  const trend = [7.8, 8.0, 7.9, 8.1, 8.2];
  return (
    <div className="card" style={{ padding: 16, display: "flex", gap: 14, alignItems: "center", cursor: "pointer" }} onClick={onOpen}>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="display" style={{ fontSize: 44, fontWeight: 400 }}>{gpa}</span>
          <span style={{ fontSize: 12, color: "var(--success)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 2 }}>
            <Icon.arrowU size={12} />+0.2
          </span>
        </div>
        <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>Promedio · 2 en riesgo</p>
      </div>
      <Sparkline values={trend} color="var(--accent)" width={84} height={32} />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Hot streak / quick stats row
// ──────────────────────────────────────────────────────────────
function QuickStatRow({ onTasks }) {
  const items = [
    { id: "tasks",  label: "Pendientes", value: "7",  icon: Icon.flag,  hue: "var(--accent)" },
    { id: "abs",    label: "Faltas",     value: "10", icon: Icon.alert, hue: "var(--warn)" },
    { id: "streak", label: "Racha",      value: "12", icon: Icon.flame, hue: "var(--danger)" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {items.map(it => {
        const IconC = it.icon;
        return (
          <div key={it.id} className="card" style={{ padding: 12 }} onClick={it.id === "tasks" ? onTasks : undefined}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: it.hue, marginBottom: 6 }}>
              <IconC size={14} stroke={2} />
              <span className="eyebrow" style={{ color: "var(--text-3)" }}>{it.label}</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <span className="display" style={{ fontSize: 26 }}>{it.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// HOME SCREEN
// ──────────────────────────────────────────────────────────────
function HomeScreen({ sim, onNav, onOpenClass, onProfile, onShare }) {
  const [day, setDay] = React.useState(sim.day);
  React.useEffect(() => setDay(sim.day), [sim.day]);

  const { now, next } = findNowNext({ day, hour: day === sim.day ? sim.hour : -1 });
  const greeting = sim.hour < 12 ? "Buenos días" : sim.hour < 19 ? "Buenas tardes" : "Buenas noches";

  return (
    <div className="screen">
      <TopBar
        title="Hoy"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="iconbtn" onClick={onShare} title="Compartir">
              <Icon.share size={18} />
            </button>
            <button onClick={onProfile} style={{ padding: 0, background: "transparent", border: 0 }}>
              <Avatar initials={window.STUDENT.initials} color="var(--accent)" size={38} />
            </button>
          </div>
        }
      />
      <div className="screen-body hs stagger" style={{ padding: "10px 18px 110px" }}>

        {/* Now / Next hero */}
        <div>
          <NowCard now={now} next={next} hour={sim.hour} onOpenClass={onOpenClass} />
        </div>

        {/* Day pills */}
        <div style={{ marginTop: 18 }}>
          <WeekPills selected={day} onSelect={setDay} todayShort={sim.day} />
        </div>

        {/* Next eval countdown */}
        <div style={{ marginTop: 14 }}>
          <NextEvalCard onOpen={() => onNav("subj")} />
        </div>

        {/* Quick stats */}
        <div style={{ marginTop: 10 }}>
          <QuickStatRow onTasks={() => onNav("more")} />
        </div>

        {/* Agenda header */}
        <div style={{
          display: "flex", alignItems: "baseline", justifyContent: "space-between",
          marginTop: 22, marginBottom: 10,
        }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {day === sim.day ? "Hoy" : day}
          </h3>
        </div>
        <AgendaList day={day} hour={day === sim.day ? sim.hour : -1} onOpenClass={onOpenClass} />

        {/* GPA */}
        <div style={{ marginTop: 18 }}>
          <GpaCard onOpen={() => onNav("calc")} />
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Home = HomeScreen;
