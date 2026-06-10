// Generated from screen-new.jsx. Do not edit directly.
(() => {
// horario — Screens: Login, Tareas, Semana, ComingSoon

const {
  Icon,
  TopBar,
  Segmented,
  BrandMark,
  Sheet
} = window;
function loadGoogleIdentityScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (window.__googleIdentityPromise) return window.__googleIdentityPromise;
  window.__googleIdentityPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error("No se pudo cargar Google Identity."));
    document.head.appendChild(script);
  });
  return window.__googleIdentityPromise;
}

// ──────────────────────────────────────────────────────────────
// LOGIN — Apple-like, 2 steps
// ──────────────────────────────────────────────────────────────
function LoginScreen({
  onSuccess,
  brand,
  notify
}) {
  const [step, setStep] = React.useState(1); // 1 email · 2 password
  const [email, setEmail] = React.useState("");
  const [pwd, setPwd] = React.useState("");
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [showPwd, setShowPwd] = React.useState(false);
  const [googleClientId, setGoogleClientId] = React.useState("");
  const googleButtonRef = React.useRef(null);
  const continueWithEmail = () => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setError("Escribe un correo valido.");
      return;
    }
    setEmail(clean);
    setError("");
    setStep(2);
  };
  const login = async () => {
    if (!pwd.trim()) {
      setError("Escribe tu contraseña.");
      return;
    }
    if (pwd.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (/^(123456|password|qwerty|000000)$/i.test(pwd)) {
      setError("Esa contraseña es demasiado común. Intenta otra.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const session = await window.BackendAPI?.loginOrRegister?.(email, pwd);
      if (session) {
        await window.BackendAPI?.importLocalData?.(session?.user?.email || email);
        setBusy(false);
        onSuccess?.({
          provider: "password",
          email,
          backend: true,
          ...session
        });
        return;
      }
    } catch (err) {
      console.warn("Backend auth fallback:", err.message);
    }
    setTimeout(() => {
      setBusy(false);
      onSuccess?.({
        provider: "password",
        email
      });
    }, 600);
  };
  const finishGoogleLogin = async (session, fallbackEmail) => {
    await window.BackendAPI?.importLocalData?.(session?.user?.email || fallbackEmail);
    setBusy(false);
    notify?.("Cuenta de Google conectada", "success");
    onSuccess?.({
      provider: "google",
      email: session?.user?.email || fallbackEmail,
      backend: true,
      ...session
    });
  };
  const googleCredentialLogin = async credential => {
    if (!credential) {
      setError("Google no devolvio credenciales.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const session = await window.BackendAPI?.googleLogin?.({
        idToken: credential
      });
      if (!session) throw new Error("Backend no disponible.");
      await finishGoogleLogin(session, session?.user?.email);
    } catch (err) {
      console.warn("Google identity login failed:", err.message);
      setBusy(false);
      setError("No pudimos validar tu cuenta de Google.");
    }
  };
  const googleLogin = async () => {
    setError("");
    setBusy(true);
    const clean = email.trim().toLowerCase();
    const googleEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) ? clean : "usuario.google@gmail.com";
    try {
      const session = await window.BackendAPI?.googleLogin?.({
        email: googleEmail,
        name: googleEmail.split("@")[0]
      });
      if (session) {
        await window.BackendAPI?.importLocalData?.(session?.user?.email || googleEmail);
        setBusy(false);
        notify?.("Cuenta de Google conectada", "success");
        onSuccess?.({
          provider: "google",
          email: googleEmail,
          backend: true,
          ...session
        });
        return;
      }
    } catch (err) {
      console.warn("Backend Google fallback:", err.message);
    }
    setTimeout(() => {
      setBusy(false);
      notify?.("Cuenta de Google conectada", "success");
      onSuccess?.({
        provider: "google",
        email: googleEmail
      });
    }, 500);
  };
  React.useEffect(() => {
    let active = true;
    const loadConfig = () => {
      window.BackendAPI?.config?.().then(cfg => {
        if (active && cfg?.googleClientId) setGoogleClientId(cfg.googleClientId);
      }).catch(() => {});
    };
    loadConfig();
    window.addEventListener("BackendAPIReady", loadConfig);
    return () => {
      active = false;
      window.removeEventListener("BackendAPIReady", loadConfig);
    };
  }, []);
  React.useEffect(() => {
    if (!googleClientId || !googleButtonRef.current) return;
    let cancelled = false;
    loadGoogleIdentityScript().then(() => {
      if (cancelled || !window.google?.accounts?.id || !googleButtonRef.current) return;
      googleButtonRef.current.innerHTML = "";
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: response => googleCredentialLogin(response?.credential)
      });
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        width: Math.min(360, Math.max(260, googleButtonRef.current.offsetWidth || 300)),
        locale: "es"
      });
    }).catch(err => {
      console.warn("Google identity unavailable:", err.message);
      if (!cancelled) setGoogleClientId("");
    });
    return () => {
      cancelled = true;
    };
  }, [googleClientId]);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen",
    style: {
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs",
    style: {
      padding: "32px 26px 32px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(BrandMark, {
    size: 36
  }), /*#__PURE__*/React.createElement("h1", {
    className: "wordmark",
    style: {
      fontSize: 40,
      marginTop: 22,
      lineHeight: 1
    }
  }, (window.BRANDS[brand] || window.BRANDS.orbita).name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: "var(--text-3)",
      marginTop: 8
    }
  }, step === 1 ? "Inicia o crea tu cuenta con cualquier correo." : "Bienvenido de vuelta.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, step === 1 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "login-email",
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "CORREO"), /*#__PURE__*/React.createElement("input", {
    id: "login-email",
    name: "email",
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    enterKeyHint: "next",
    value: email,
    onChange: e => setEmail(e.target.value),
    onKeyDown: e => e.key === "Enter" && continueWithEmail(),
    placeholder: "nombre@correo.com",
    "aria-invalid": !!error,
    style: inputStyle,
    autoFocus: true
  }), /*#__PURE__*/React.createElement("button", {
    onClick: continueWithEmail,
    className: "btn btn-primary",
    style: {
      width: "100%",
      height: 50,
      marginTop: 18,
      borderRadius: 14,
      fontSize: 15
    }
  }, "Continuar", /*#__PURE__*/React.createElement(Icon.arrowR, {
    size: 15
  }))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    onClick: () => setStep(1),
    "aria-label": `Cambiar correo (${email})`,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      fontSize: 12.5,
      color: "var(--text-3)",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Icon.chevL, {
    size: 13
  }), " ", email), /*#__PURE__*/React.createElement("label", {
    htmlFor: "login-password",
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "CONTRASE\xD1A"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("input", {
    id: "login-password",
    name: "password",
    type: showPwd ? "text" : "password",
    autoComplete: "current-password",
    enterKeyHint: "go",
    value: pwd,
    onChange: e => setPwd(e.target.value),
    onKeyDown: e => e.key === "Enter" && login(),
    placeholder: "M\xEDnimo 6 caracteres",
    "aria-invalid": !!error,
    style: {
      ...inputStyle,
      paddingRight: 48
    },
    autoFocus: true
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowPwd(p => !p),
    "aria-label": showPwd ? "Ocultar contraseña" : "Mostrar contraseña",
    "aria-pressed": showPwd,
    title: showPwd ? "Ocultar" : "Mostrar",
    style: {
      position: "absolute",
      right: 6,
      top: "50%",
      transform: "translateY(-50%)",
      width: 36,
      height: 36,
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon.eye, {
    size: 16,
    stroke: 1.8
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: login,
    className: "btn btn-primary",
    disabled: busy,
    style: {
      width: "100%",
      height: 50,
      marginTop: 18,
      borderRadius: 14,
      fontSize: 15,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? "Entrando..." : "Entrar o crear cuenta"), /*#__PURE__*/React.createElement("button", {
    onClick: () => notify?.("Te enviaremos instrucciones a tu correo.", "info"),
    style: {
      width: "100%",
      marginTop: 12,
      fontSize: 13,
      color: "var(--text-3)"
    }
  }, "\xBFOlvidaste tu contrase\xF1a?")), error && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: "9px 11px",
      borderRadius: 12,
      background: "rgba(214,57,57,.09)",
      color: "var(--danger)",
      border: ".5px solid rgba(214,57,57,.22)",
      fontSize: 12.5,
      fontWeight: 650
    }
  }, error)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: "var(--hairline)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      fontWeight: 600,
      letterSpacing: "0.06em"
    }
  }, "O CON"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: "var(--hairline)"
    }
  })), googleClientId ? /*#__PURE__*/React.createElement("div", {
    ref: googleButtonRef,
    "aria-label": "Continuar con Google",
    style: {
      width: "100%",
      minHeight: 44,
      display: "flex",
      justifyContent: "center"
    }
  }) : /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: googleLogin,
    disabled: busy,
    "aria-label": "Continuar con Google",
    style: {
      width: "100%",
      height: 46,
      borderRadius: 14,
      opacity: busy ? 0.7 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 18,
      height: 18,
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 18 18",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#4285F4",
    d: "M17.6 9.2c0-.6-.1-1.1-.2-1.6H9v3.1h4.8c-.2 1-.8 1.9-1.7 2.5v2h2.7c1.6-1.5 2.8-3.6 2.8-6z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#34A853",
    d: "M9 18c2.4 0 4.4-.8 5.8-2.1l-2.7-2c-.8.5-1.8.8-3.1.8-2.3 0-4.3-1.6-5-3.7H1.2v2.1C2.7 16 5.6 18 9 18z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#FBBC05",
    d: "M4 10.9c-.2-.5-.3-1.2-.3-1.9S3.8 7.6 4 7.1V5H1.2C.4 6.2 0 7.6 0 9s.4 2.8 1.2 4L4 10.9z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#EA4335",
    d: "M9 3.6c1.3 0 2.5.5 3.4 1.3l2.5-2.5C13.4.9 11.4 0 9 0 5.6 0 2.7 2 1.2 5L4 7.1c.7-2.1 2.7-3.5 5-3.5z"
  }))), "Continuar con Google"), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontSize: 11,
      color: "var(--text-3)",
      marginTop: 22,
      lineHeight: 1.5
    }
  }, "Al continuar aceptas los ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: "var(--text-2)",
      textDecoration: "underline"
    }
  }, "T\xE9rminos"), " ", "y la ", /*#__PURE__*/React.createElement("a", {
    style: {
      color: "var(--text-2)",
      textDecoration: "underline"
    }
  }, "Privacidad"), "."))));
}
const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  background: "var(--surface-2)",
  border: ".5px solid var(--hairline)",
  borderRadius: 14,
  fontSize: 15,
  color: "var(--text)",
  outline: "none",
  fontFamily: "'Geist', system-ui, sans-serif"
};

// ──────────────────────────────────────────────────────────────
// SEMANA — full week grid (Lun–Vie × hours)
// ──────────────────────────────────────────────────────────────
function SemanaScreen({
  onBack,
  onOpenClass,
  sim
}) {
  const days = window.DAYS;
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
  const rowH = 38;
  const gutterW = 32;
  const dayCount = days.length;
  const startHour = hours[0];
  const endHour = hours[hours.length - 1] + 1;
  const colWidth = `calc((100% - ${gutterW}px) / ${dayCount})`;
  const gridCols = `${gutterW}px repeat(${dayCount}, 1fr)`;
  const timeToY = time => (time - startHour) * rowH;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Semana",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs",
    style: {
      padding: "0 12px var(--tabbar-reserved)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 5,
      background: "var(--bg-elev)",
      display: "grid",
      gridTemplateColumns: gridCols,
      padding: "8px 0 6px",
      borderBottom: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("span", null), days.map(d => {
    const today = sim?.day === d;
    return /*#__PURE__*/React.createElement("div", {
      key: d,
      style: {
        textAlign: "center",
        fontSize: 11,
        fontWeight: 700,
        color: today ? "var(--accent)" : "var(--text-3)",
        letterSpacing: "0.06em",
        textTransform: "uppercase"
      }
    }, d);
  })), /*#__PURE__*/React.createElement("div", {
    className: "week-grid-full",
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: gridCols,
      marginTop: 4
    }
  }, hours.map((h, hi) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    "data-hour": h,
    style: {
      position: "relative",
      height: rowH,
      fontSize: 9.5,
      color: "var(--text-3)",
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 0,
      right: 6,
      lineHeight: 1,
      transform: hi === 0 ? "translateY(1px)" : "translateY(-50%)"
    }
  }, h)), days.map(d => /*#__PURE__*/React.createElement("div", {
    key: d + h,
    style: {
      height: rowH,
      borderTop: ".5px solid var(--hairline-2)",
      borderLeft: ".5px solid var(--hairline-2)"
    }
  })))), window.SCHED.map(c => {
    const s = window.subj(c.sid);
    const dayIdx = days.indexOf(c.day);
    if (dayIdx < 0) return null;
    const top = timeToY(c.s);
    const height = timeToY(c.e) - timeToY(c.s);
    const left = `calc(${gutterW}px + ${dayIdx} * ${colWidth} + 2px)`;
    const width = `calc(${colWidth} - 4px)`;
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      className: "week-class-block",
      "data-class-id": c.id,
      "data-day": c.day,
      "data-start": c.s,
      "data-end": c.e,
      onClick: () => onOpenClass(c),
      style: {
        position: "absolute",
        top,
        left,
        width,
        height,
        background: `linear-gradient(160deg, ${s.color}, ${s.color}aa)`,
        borderRadius: 8,
        padding: "4px 6px",
        textAlign: "left",
        color: "#fff",
        boxShadow: `0 4px 10px ${s.color}33`,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 9.5,
        fontWeight: 800,
        lineHeight: 1.2,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        letterSpacing: "0.03em"
      }
    }, (s.code || s.short).toUpperCase()), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 8.5,
        opacity: 0.85,
        marginTop: 2,
        lineHeight: 1.1
      }
    }, c.room));
  }), sim && days.includes(sim.day) && sim.hour >= startHour && sim.hour <= endHour && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: `calc(${gutterW}px + ${days.indexOf(sim.day)} * ${colWidth} + 2px)`,
      width: `calc(${colWidth} - 4px)`,
      top: timeToY(sim.hour),
      height: 2,
      background: "var(--accent)",
      boxShadow: "0 0 0 4px var(--accent-glow)",
      borderRadius: 999,
      zIndex: 2,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -3,
      top: -3,
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "var(--accent)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })));
}

// ──────────────────────────────────────────────────────────────
// COMING SOON — generic
// ──────────────────────────────────────────────────────────────
function ComingSoonScreen({
  onBack,
  title = "Mapa",
  subtitle = "Próximamente",
  description,
  notify
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: title,
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 24,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass",
    style: {
      padding: 26,
      borderRadius: 22,
      position: "relative",
      overflow: "hidden",
      minHeight: 280,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 240 240",
    style: {
      position: "absolute",
      inset: 0,
      opacity: 0.4
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "cs-g",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "var(--accent)",
    stopOpacity: ".5"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "var(--accent)",
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "120",
    r: "100",
    stroke: "var(--accent)",
    strokeWidth: "1",
    fill: "none",
    strokeDasharray: "3 5",
    opacity: "0.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "120",
    r: "70",
    stroke: "var(--accent)",
    strokeWidth: "1",
    fill: "none",
    strokeDasharray: "3 5",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "120",
    r: "40",
    stroke: "var(--accent)",
    strokeWidth: "1",
    fill: "none",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "70",
    r: "6",
    fill: "var(--accent)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "60",
    cy: "160",
    r: "4",
    fill: "var(--accent)",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "170",
    cy: "170",
    r: "3",
    fill: "var(--accent)",
    opacity: "0.5"
  })), /*#__PURE__*/React.createElement("span", {
    className: "chip",
    style: {
      alignSelf: "flex-start",
      background: "var(--accent-tint)",
      color: "var(--accent)",
      border: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Icon.sparkle, {
    size: 11,
    stroke: 2.4
  }), " pr\xF3ximamente"), /*#__PURE__*/React.createElement("h2", {
    className: "display",
    style: {
      fontSize: 44,
      marginTop: 14,
      color: "var(--text)",
      position: "relative"
    }
  }, "Mapa interactivo del campus"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: "var(--text-2)",
      marginTop: 8,
      lineHeight: 1.5,
      position: "relative"
    }
  }, description || "Estamos midiendo cada salón. Te avisaremos cuando puedas ubicar tu próxima clase con un tap.")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginTop: 14,
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: "var(--accent-tint)",
      color: "var(--accent)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.bell, {
    size: 16,
    stroke: 1.8
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      fontWeight: 600
    }
  }, "Av\xEDsame cuando est\xE9 listo"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)"
    }
  }, "Una sola notificaci\xF3n.")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-pill",
    onClick: () => notify?.("Aviso activado", "success")
  }, "Activar")), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginTop: 20,
      marginBottom: 8
    }
  }, "QU\xC9 VIENE"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, [{
    icon: Icon.mapPin,
    label: "Ubicación exacta de cada salón"
  }, {
    icon: Icon.zap,
    label: "Cómo llegar desde donde estás"
  }, {
    icon: Icon.users,
    label: "Edificios con más actividad"
  }].map((it, i) => {
    const IconC = it.icon;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        borderTop: i ? ".5px solid var(--hairline)" : "none"
      }
    }, /*#__PURE__*/React.createElement(IconC, {
      size: 16,
      stroke: 1.8,
      style: {
        color: "var(--text-2)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        color: "var(--text-2)"
      }
    }, it.label));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })));
}
window.Screens = window.Screens || {};
Object.assign(window.Screens, {
  Login: LoginScreen,
  Semana: SemanaScreen,
  ComingSoon: ComingSoonScreen
});

// Enhanced task manager. Registered after the original demo implementation so
// the rest of this legacy file can stay untouched.
const TASK2_STORAGE_KEY = "horario_tasks_v2";
const TASK2_STATUSES = [{
  id: "todo",
  label: "Por hacer",
  hue: "var(--text-3)"
}, {
  id: "doing",
  label: "En curso",
  hue: "var(--accent)"
}, {
  id: "done",
  label: "Hecho",
  hue: "var(--success)"
}];
const TASK2_TYPES = {
  task: {
    label: "Tarea",
    icon: Icon.flag
  },
  project: {
    label: "Proyecto",
    icon: Icon.briefcase
  },
  exam: {
    label: "Examen",
    icon: Icon.alert
  }
};
const TASK2_PRIORITIES = [{
  id: "low",
  label: "Baja"
}, {
  id: "normal",
  label: "Media"
}, {
  id: "high",
  label: "Alta"
}];
function task2DateFromToday(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}
function task2TodayISO() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}
const TASK2_SEED = [{
  id: "t1",
  title: "Diagrama ER del proyecto",
  sid: "bases",
  type: "project",
  dueDate: task2DateFromToday(1),
  status: "doing",
  priority: "high"
}, {
  id: "t2",
  title: "Examen 3er parcial",
  sid: "conta",
  type: "exam",
  dueDate: task2DateFromToday(7),
  status: "todo",
  priority: "high"
}, {
  id: "t3",
  title: "Practica de redes",
  sid: "comunicaciones",
  type: "task",
  dueDate: task2DateFromToday(4),
  status: "todo",
  priority: "normal"
}, {
  id: "t4",
  title: "Resolver 10 ejercicios cap. 4",
  sid: "estadistica",
  type: "task",
  dueDate: task2DateFromToday(6),
  status: "doing",
  priority: "normal"
}, {
  id: "t5",
  title: "Leer articulo metodologico",
  sid: "metodologia",
  type: "task",
  dueDate: task2DateFromToday(-1),
  status: "done",
  priority: "low"
}, {
  id: "t6",
  title: "Entrega 3 - sprint",
  sid: "construccion",
  type: "project",
  dueDate: task2DateFromToday(8),
  status: "todo",
  priority: "high"
}, {
  id: "t7",
  title: "Repaso compiladores",
  sid: "teoria",
  type: "task",
  dueDate: task2DateFromToday(5),
  status: "doing",
  priority: "normal"
}];
function normalizeTask2(t) {
  const status = TASK2_STATUSES.some(s => s.id === t.status) ? t.status : t.done ? "done" : "todo";
  return {
    id: String(t.id || Date.now()),
    title: t.title || "Sin titulo",
    sid: t.sid || Object.keys(window.SUBJECTS)[0],
    type: TASK2_TYPES[t.type] ? t.type : "task",
    dueDate: t.dueDate || "",
    status,
    done: status === "done",
    priority: t.priority || "normal",
    created: t.created || Date.now(),
    updated: t.updated || Date.now()
  };
}
function emptyTaskDraft2(status = "todo") {
  return {
    id: null,
    title: "",
    sid: Object.keys(window.SUBJECTS)[0],
    type: "task",
    dueDate: task2TodayISO(),
    status,
    priority: "normal"
  };
}
function formatTaskDue2(t) {
  if (!t.dueDate) return "Sin fecha";
  const d = new Date(t.dueDate + "T12:00:00");
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "short",
    day: "numeric",
    month: "short"
  }).format(d);
}
function isTaskOverdue2(t) {
  return t.status !== "done" && t.dueDate && t.dueDate < task2TodayISO();
}
function isTaskToday2(t) {
  return t.status !== "done" && t.dueDate === task2TodayISO();
}
function taskSortValue2(t) {
  return t.dueDate || "9999-12-31";
}
window.TaskData = {
  storageKey: TASK2_STORAGE_KEY,
  seed: TASK2_SEED,
  normalize: normalizeTask2,
  todayISO: task2TodayISO,
  isOverdue: isTaskOverdue2,
  isToday: isTaskToday2
};
const taskInputBase2 = {
  width: "100%",
  background: "var(--surface-2)",
  border: ".5px solid var(--hairline)",
  borderRadius: 13,
  padding: "11px 12px",
  color: "var(--text)",
  outline: "none",
  fontSize: 14
};
function TareasScreenV2({
  onBack,
  notify
}) {
  const [view, setView] = React.useState("list");
  const [query, setQuery] = React.useState("");
  const [subjectFilter, setSubjectFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("open");
  const [priorityFilter, setPriorityFilter] = React.useState("all");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [draft, setDraft] = React.useState(emptyTaskDraft2());
  const [tasks, setTasks] = React.useState(() => {
    try {
      const saved = localStorage.getItem(TASK2_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) return parsed.map(normalizeTask2);
    } catch (err) {}
    return TASK2_SEED.map(normalizeTask2);
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(TASK2_STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {}
  }, [tasks]);
  const counts = {
    todo: tasks.filter(t => t.status === "todo").length,
    doing: tasks.filter(t => t.status === "doing").length,
    done: tasks.filter(t => t.status === "done").length,
    overdue: tasks.filter(isTaskOverdue2).length,
    today: tasks.filter(isTaskToday2).length
  };
  const subjectIds = Object.keys(window.SUBJECTS);
  const scopedTasks = tasks.filter(t => subjectFilter === "all" ? true : t.sid === subjectFilter).filter(t => priorityFilter === "all" ? true : t.priority === priorityFilter).filter(t => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const s = window.subj(t.sid);
    return (t.title + " " + s.name + " " + s.short).toLowerCase().includes(q);
  }).sort((a, b) => {
    if (a.status === "done" && b.status !== "done") return 1;
    if (a.status !== "done" && b.status === "done") return -1;
    return taskSortValue2(a).localeCompare(taskSortValue2(b)) || a.title.localeCompare(b.title);
  });
  const listTasks = scopedTasks.filter(t => {
    if (statusFilter === "open") return t.status !== "done";
    if (statusFilter === "all") return true;
    return t.status === statusFilter;
  });
  const boardCounts = TASK2_STATUSES.reduce((acc, st) => {
    acc[st.id] = scopedTasks.filter(t => t.status === st.id).length;
    return acc;
  }, {});
  const openComposer = (preset = {}) => {
    setDraft({
      ...emptyTaskDraft2(preset.status || "todo"),
      ...preset
    });
    setComposerOpen(true);
  };
  const editTask = task => {
    setDraft({
      ...task
    });
    setComposerOpen(true);
  };
  const saveTask = () => {
    const title = draft.title.trim();
    if (!title) return;
    if (draft.id) {
      const next = normalizeTask2({
        ...draft,
        title,
        updated: Date.now()
      });
      setTasks(prev => prev.map(t => t.id === draft.id ? normalizeTask2({
        ...t,
        ...next
      }) : t));
      window.BackendAPI?.updateTask?.(draft.id, next);
    } else {
      const now = Date.now();
      const next = normalizeTask2({
        ...draft,
        id: `t${now}`,
        title,
        created: now,
        updated: now
      });
      setTasks(prev => [next, ...prev]);
      window.BackendAPI?.createTask?.(next);
    }
    setComposerOpen(false);
    notify?.(draft.id ? "Tarea actualizada" : "Tarea agregada", "success");
  };
  const setTaskStatus = (id, status) => {
    const current = tasks.find(t => t.id === id);
    if (!current) return;
    const next = normalizeTask2({
      ...current,
      status,
      updated: Date.now()
    });
    setTasks(prev => prev.map(t => t.id === id ? next : t));
    window.BackendAPI?.updateTask?.(id, next);
  };
  const toggleTask = id => {
    const current = tasks.find(t => t.id === id);
    if (!current) return;
    const status = current.status === "done" ? "todo" : "done";
    const next = normalizeTask2({
      ...current,
      status,
      updated: Date.now()
    });
    setTasks(prev => prev.map(t => t.id === id ? next : t));
    window.BackendAPI?.updateTask?.(id, next);
  };
  const deleteTask = id => {
    setTasks(prev => prev.filter(t => t.id !== id));
    window.BackendAPI?.deleteTask?.(id);
    notify?.("Tarea eliminada", "info");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Tareas",
    subtitle: `${tasks.length} registradas`,
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: "Nueva tarea",
      "aria-label": "Nueva tarea",
      onClick: () => openComposer()
    }, /*#__PURE__*/React.createElement(Icon.plus, {
      size: 18
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: 8,
      marginBottom: 14
    }
  }, [{
    label: "Hoy",
    value: counts.today,
    hue: "var(--accent)"
  }, {
    label: "Vencidas",
    value: counts.overdue,
    hue: "var(--danger)"
  }, {
    label: "Activas",
    value: counts.todo + counts.doing,
    hue: "var(--warn)"
  }, {
    label: "Hechas",
    value: counts.done,
    hue: "var(--success)"
  }].map(it => /*#__PURE__*/React.createElement("div", {
    key: it.label,
    className: "card",
    style: {
      padding: 10,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 28,
      color: it.hue
    }
  }, it.value), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 9.5,
      color: "var(--text-3)",
      fontWeight: 700,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      marginTop: 2,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, it.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 12px",
      borderRadius: 14,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline-2)",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon.search, {
    size: 15,
    stroke: 1.8,
    style: {
      color: "var(--text-3)"
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Buscar tarea o materia...",
    style: {
      flex: 1,
      minWidth: 0,
      background: "transparent",
      border: 0,
      outline: "none",
      fontSize: 13.5,
      color: "var(--text)"
    }
  }), query && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQuery(""),
    style: {
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon.x, {
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: subjectFilter === "all" ? "chip chip-accent" : "chip",
    onClick: () => setSubjectFilter("all"),
    style: {
      flexShrink: 0
    }
  }, "Todas"), subjectIds.map(sid => {
    const s = window.subj(sid);
    const active = subjectFilter === sid;
    return /*#__PURE__*/React.createElement("button", {
      key: sid,
      className: active ? "chip chip-accent" : "chip",
      onClick: () => setSubjectFilter(sid),
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: 2,
        background: s.color
      }
    }), s.short);
  })), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      gap: 6,
      marginBottom: 10
    }
  }, [{
    id: "all",
    label: "Prioridad"
  }, {
    id: "high",
    label: "Alta",
    hue: "var(--danger)"
  }, {
    id: "normal",
    label: "Media",
    hue: "var(--accent)"
  }, {
    id: "low",
    label: "Baja",
    hue: "var(--text-3)"
  }].map(p => {
    const active = priorityFilter === p.id;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => setPriorityFilter(p.id),
      className: active ? "chip chip-accent" : "chip",
      style: {
        flexShrink: 0,
        fontSize: 11.5,
        ...(active && p.hue ? {
          background: `${p.hue}1a`,
          color: p.hue,
          border: 0
        } : {})
      }
    }, p.hue && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: p.hue
      }
    }), p.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Segmented, {
    value: view,
    onChange: setView,
    options: [{
      id: "list",
      label: "Lista"
    }, {
      id: "kanban",
      label: "Kanban"
    }]
  }), view === "list" ? /*#__PURE__*/React.createElement("select", {
    value: statusFilter,
    onChange: e => setStatusFilter(e.target.value),
    "aria-label": "Filtro de estado",
    style: {
      ...taskInputBase2,
      width: 128,
      padding: "8px 10px",
      borderRadius: 11,
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "open"
  }, "Activas"), /*#__PURE__*/React.createElement("option", {
    value: "todo"
  }, "Por hacer"), /*#__PURE__*/React.createElement("option", {
    value: "doing"
  }, "En curso"), /*#__PURE__*/React.createElement("option", {
    value: "done"
  }, "Hechas"), /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "Todas")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      flexShrink: 0
    }
  }, TASK2_STATUSES.map(st => /*#__PURE__*/React.createElement("span", {
    key: st.id,
    style: {
      minWidth: 54,
      height: 24,
      borderRadius: 999,
      padding: "0 8px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      color: st.hue,
      fontSize: 11,
      fontWeight: 800
    }
  }, /*#__PURE__*/React.createElement("span", null, st.label.slice(0, 3)), /*#__PURE__*/React.createElement("span", null, boardCounts[st.id]))))), view === "list" ? /*#__PURE__*/React.createElement(TaskListViewV2, {
    tasks: listTasks,
    onToggle: toggleTask,
    onStatus: setTaskStatus,
    onEdit: editTask,
    onDelete: deleteTask,
    onNew: () => openComposer()
  }) : /*#__PURE__*/React.createElement(TaskKanbanViewV2, {
    tasks: scopedTasks,
    onStatus: setTaskStatus,
    onEdit: editTask,
    onDelete: deleteTask,
    onNew: status => openComposer({
      status
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: composerOpen,
    onClose: () => setComposerOpen(false),
    title: draft.id ? "Editar tarea" : "Nueva tarea"
  }, /*#__PURE__*/React.createElement(TaskComposerV2, {
    draft: draft,
    setDraft: setDraft,
    onSubmit: saveTask,
    onCancel: () => setComposerOpen(false)
  })));
}
function TaskComposerV2({
  draft,
  setDraft,
  onSubmit,
  onCancel
}) {
  const titleOk = draft.title.trim().length > 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 20px 22px",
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
  }, "T\xCDTULO"), /*#__PURE__*/React.createElement("input", {
    value: draft.title,
    onChange: e => setDraft(d => ({
      ...d,
      title: e.target.value
    })),
    placeholder: "Ej. Entregar pr\xE1ctica de redes",
    autoFocus: true,
    style: taskInputBase2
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
  }, "MATERIA"), /*#__PURE__*/React.createElement("select", {
    value: draft.sid,
    onChange: e => setDraft(d => ({
      ...d,
      sid: e.target.value
    })),
    "aria-label": "Materia",
    style: taskInputBase2
  }, Object.keys(window.SUBJECTS).map(sid => /*#__PURE__*/React.createElement("option", {
    key: sid,
    value: sid
  }, window.subj(sid).short)))), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "TIPO"), /*#__PURE__*/React.createElement("select", {
    value: draft.type,
    onChange: e => setDraft(d => ({
      ...d,
      type: e.target.value
    })),
    "aria-label": "Tipo de tarea",
    style: taskInputBase2
  }, Object.keys(TASK2_TYPES).map(type => /*#__PURE__*/React.createElement("option", {
    key: type,
    value: type
  }, TASK2_TYPES[type].label))))), /*#__PURE__*/React.createElement("div", {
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
  }, "FECHA L\xCDMITE"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: draft.dueDate || "",
    onChange: e => setDraft(d => ({
      ...d,
      dueDate: e.target.value
    })),
    "aria-label": "Fecha limite",
    style: taskInputBase2
  })), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "PRIORIDAD"), /*#__PURE__*/React.createElement("select", {
    value: draft.priority,
    onChange: e => setDraft(d => ({
      ...d,
      priority: e.target.value
    })),
    "aria-label": "Prioridad",
    style: taskInputBase2
  }, TASK2_PRIORITIES.map(p => /*#__PURE__*/React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.label))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "ESTADO"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 7
    }
  }, TASK2_STATUSES.map(st => /*#__PURE__*/React.createElement("button", {
    key: st.id,
    onClick: () => setDraft(d => ({
      ...d,
      status: st.id
    })),
    style: {
      height: 38,
      borderRadius: 12,
      fontSize: 12.5,
      fontWeight: 700,
      background: draft.status === st.id ? "var(--accent)" : "var(--surface-2)",
      color: draft.status === st.id ? "var(--text-inverse)" : "var(--text-2)",
      border: draft.status === st.id ? 0 : ".5px solid var(--hairline)"
    }
  }, st.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.5fr",
      gap: 10,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: onCancel,
    style: {
      height: 44
    }
  }, "Cancelar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: !titleOk,
    onClick: onSubmit,
    style: {
      height: 44,
      opacity: titleOk ? 1 : 0.45
    }
  }, draft.id ? "Guardar cambios" : "Agregar tarea")));
}
function TaskListViewV2({
  tasks,
  onToggle,
  onStatus,
  onEdit,
  onDelete,
  onNew
}) {
  const groups = [{
    id: "overdue",
    label: "Vencidas",
    test: isTaskOverdue2
  }, {
    id: "today",
    label: "Hoy",
    test: isTaskToday2
  }, {
    id: "upcoming",
    label: "Próximas",
    test: t => t.status !== "done" && !isTaskOverdue2(t) && !isTaskToday2(t) && t.dueDate
  }, {
    id: "nodue",
    label: "Sin fecha",
    test: t => t.status !== "done" && !t.dueDate
  }, {
    id: "done",
    label: "Hechas",
    test: t => t.status === "done"
  }].map(g => ({
    ...g,
    tasks: tasks.filter(g.test)
  })).filter(g => g.tasks.length);
  if (!tasks.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        padding: 18,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement(Icon.flag, {
      size: 22,
      stroke: 1.8,
      style: {
        color: "var(--text-3)",
        marginBottom: 8
      }
    }), /*#__PURE__*/React.createElement("h4", {
      style: {
        fontSize: 14,
        marginBottom: 4
      }
    }, "No hay tareas con estos filtros"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12,
        color: "var(--text-3)",
        marginBottom: 12
      }
    }, "Crea una nueva o cambia la b\xFAsqueda."), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: onNew
    }, "Nueva tarea"));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, groups.map(group => /*#__PURE__*/React.createElement("div", {
    key: group.id
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 6
    }
  }, group.label.toUpperCase()), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, group.tasks.map((t, i) => /*#__PURE__*/React.createElement(TaskRowV2, {
    key: t.id,
    t: t,
    onToggle: onToggle,
    onStatus: onStatus,
    onEdit: onEdit,
    onDelete: onDelete,
    divider: i > 0
  }))))));
}
const TASK_PRIORITY_META = {
  high: {
    label: "ALTA",
    hue: "var(--danger)"
  },
  normal: {
    label: "MEDIA",
    hue: "var(--accent)"
  },
  low: {
    label: "BAJA",
    hue: "var(--text-3)"
  }
};
function TaskRowV2({
  t,
  onToggle,
  onStatus,
  onEdit,
  onDelete,
  divider
}) {
  const s = window.subj(t.sid);
  const meta = TASK2_TYPES[t.type] || TASK2_TYPES.task;
  const TypeIcon = meta.icon;
  const overdue = isTaskOverdue2(t);
  const prio = TASK_PRIORITY_META[t.priority] || TASK_PRIORITY_META.normal;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "12px 12px",
      borderTop: divider ? ".5px solid var(--hairline)" : "none"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onToggle(t.id),
    title: "Marcar hecho",
    style: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      border: t.done ? `1.8px solid ${s.color}` : "1.8px solid var(--mute)",
      background: t.done ? s.color : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transitionProperty: "background-color, border-color, transform",
      transitionDuration: "var(--motion-fast)",
      transitionTimingFunction: "var(--ease-out-soft)"
    }
  }, t.done && /*#__PURE__*/React.createElement(Icon.check, {
    size: 12,
    stroke: 3,
    style: {
      color: "#fff"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "stripe",
    style: {
      background: s.color,
      width: 3,
      alignSelf: "stretch"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onEdit(t),
    title: "Editar tarea",
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: "left",
      background: "transparent",
      border: 0,
      padding: 0,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      fontWeight: 650,
      letterSpacing: "-0.01em",
      color: "var(--text)",
      textDecoration: t.done ? "line-through" : "none",
      opacity: t.done ? 0.55 : 1,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      flex: 1,
      minWidth: 0
    }
  }, t.title), t.priority === "high" && !t.done && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 800,
      letterSpacing: "0.05em",
      padding: "2px 6px",
      borderRadius: 5,
      background: `${prio.hue}1f`,
      color: prio.hue,
      flexShrink: 0
    }
  }, prio.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 7,
      alignItems: "center",
      marginTop: 4,
      fontSize: 10.8,
      color: "var(--text-3)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: s.color,
      fontWeight: 700
    }
  }, s.short), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement(TypeIcon, {
    size: 10,
    stroke: 2
  }), " ", meta.label), /*#__PURE__*/React.createElement("span", {
    style: {
      color: overdue ? "var(--danger)" : "var(--text-3)",
      fontWeight: overdue ? 700 : 500
    }
  }, formatTaskDue2(t)))), /*#__PURE__*/React.createElement("select", {
    value: t.status,
    onChange: e => onStatus(t.id, e.target.value),
    "aria-label": `Estado de ${t.title}`,
    title: "Cambiar estado",
    style: {
      ...taskInputBase2,
      width: 92,
      padding: "7px 8px",
      borderRadius: 10,
      fontSize: 11.5,
      flexShrink: 0
    }
  }, TASK2_STATUSES.map(st => /*#__PURE__*/React.createElement("option", {
    key: st.id,
    value: st.id
  }, st.label))), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn iconbtn-flat",
    title: "Eliminar",
    onClick: () => onDelete(t.id),
    style: {
      color: "var(--danger)"
    }
  }, /*#__PURE__*/React.createElement(Icon.trash, {
    size: 15
  })));
}
function TaskKanbanViewV2({
  tasks,
  onStatus,
  onEdit,
  onDelete,
  onNew
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, TASK2_STATUSES.map(col => {
    const ts = tasks.filter(t => t.status === col.id);
    return /*#__PURE__*/React.createElement("div", {
      key: col.id,
      className: "card-flat",
      onDragOver: e => e.preventDefault(),
      onDrop: e => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/plain");
        if (id) onStatus(id, col.id);
      },
      style: {
        padding: 12,
        background: "var(--surface-2)",
        border: ".5px solid var(--hairline-2)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontSize: 12,
        fontWeight: 800,
        color: col.hue,
        letterSpacing: "-0.01em"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: 999,
        background: col.hue
      }
    }), col.label), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-3)",
        fontWeight: 700
      }
    }, ts.length), /*#__PURE__*/React.createElement("button", {
      onClick: () => onNew(col.id),
      title: "Nueva tarea",
      "aria-label": `Nueva tarea en ${col.label}`,
      className: "iconbtn iconbtn-flat",
      style: {
        width: 28,
        height: 28
      }
    }, /*#__PURE__*/React.createElement(Icon.plus, {
      size: 14
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, ts.map(t => /*#__PURE__*/React.createElement(TaskKanbanCardV2, {
      key: t.id,
      t: t,
      onStatus: onStatus,
      onEdit: onEdit,
      onDelete: onDelete
    })), ts.length === 0 && /*#__PURE__*/React.createElement("button", {
      onClick: () => onNew(col.id),
      "aria-label": `Nueva tarea en ${col.label}`,
      style: {
        padding: "13px 10px",
        borderRadius: 10,
        fontSize: 12,
        fontWeight: 700,
        border: "1px dashed var(--hairline)",
        color: "var(--text-3)",
        textAlign: "center"
      }
    }, "+ Nueva")));
  }));
}
function TaskKanbanCardV2({
  t,
  onStatus,
  onEdit,
  onDelete
}) {
  const s = window.subj(t.sid);
  const meta = TASK2_TYPES[t.type] || TASK2_TYPES.task;
  const TypeIcon = meta.icon;
  const idx = TASK2_STATUSES.findIndex(st => st.id === t.status);
  const prev = TASK2_STATUSES[idx - 1];
  const next = TASK2_STATUSES[idx + 1];
  return /*#__PURE__*/React.createElement("div", {
    draggable: true,
    onDragStart: e => e.dataTransfer.setData("text/plain", t.id),
    className: "card",
    style: {
      padding: 10,
      fontSize: 12.5,
      cursor: "grab",
      borderLeft: `3px solid ${s.color}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      alignItems: "center",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: s.color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9.5,
      fontWeight: 800,
      color: s.color,
      letterSpacing: "0.06em",
      flex: 1,
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, s.short.toUpperCase()), t.priority === "high" && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: "var(--danger)",
      fontWeight: 800
    }
  }, "ALTA")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontWeight: 650,
      lineHeight: 1.3,
      color: "var(--text)",
      marginBottom: 7
    }
  }, t.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      color: "var(--text-3)",
      fontSize: 10.5,
      marginBottom: 9
    }
  }, /*#__PURE__*/React.createElement(TypeIcon, {
    size: 10,
    stroke: 2
  }), /*#__PURE__*/React.createElement("span", null, meta.label), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      color: isTaskOverdue2(t) ? "var(--danger)" : "var(--text-3)",
      fontWeight: isTaskOverdue2(t) ? 800 : 500
    }
  }, formatTaskDue2(t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "30px 1fr 30px 30px",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "Mover atr\xE1s",
    disabled: !prev,
    onClick: () => prev && onStatus(t.id, prev.id),
    className: "btn",
    style: {
      height: 28,
      padding: 0,
      opacity: prev ? 1 : 0.35
    }
  }, /*#__PURE__*/React.createElement(Icon.chevL, {
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    title: "Editar",
    onClick: () => onEdit(t),
    className: "btn",
    style: {
      height: 28,
      padding: 0,
      fontSize: 11
    }
  }, "Editar"), /*#__PURE__*/React.createElement("button", {
    title: "Mover adelante",
    disabled: !next,
    onClick: () => next && onStatus(t.id, next.id),
    className: "btn",
    style: {
      height: 28,
      padding: 0,
      opacity: next ? 1 : 0.35
    }
  }, /*#__PURE__*/React.createElement(Icon.chevR, {
    size: 13
  })), /*#__PURE__*/React.createElement("button", {
    title: "Eliminar",
    onClick: () => onDelete(t.id),
    className: "btn",
    style: {
      height: 28,
      padding: 0,
      color: "var(--danger)"
    }
  }, /*#__PURE__*/React.createElement(Icon.trash, {
    size: 13
  }))));
}
window.Screens.Tareas = TareasScreenV2;
})();
