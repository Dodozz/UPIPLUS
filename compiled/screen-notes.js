// Generated from screen-notes.jsx. Do not edit directly.
(() => {
// horario — Screens: Notes list + Note Editor (Apple Notes style)

const {
  Icon,
  TopBar,
  Sheet
} = window;
function escapeHtml(value = "") {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function normalizeHttpUrl(value = "") {
  const raw = String(value).trim().replace(/&amp;/g, "&");
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : "";
  } catch (err) {
    return "";
  }
}
function renderSafeLink(label, href, extraStyle = "") {
  const safeHref = normalizeHttpUrl(href);
  if (!safeHref) return label;
  const style = extraStyle ? ` style="${extraStyle}"` : "";
  return `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer"${style}>${label}</a>`;
}

// Simple markdown renderer (subset) — used by notes list preview cards
function renderMD(src) {
  if (!src) return "";
  const esc = escapeHtml;
  const inline = s => {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code style="background:var(--surface-2);padding:1px 6px;border-radius:5px;font-family:Geist Mono,monospace;font-size:.9em">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|\s)\*([^*\s][^*]*[^*\s]|[^*\s])\*/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, (_m, label, href) => renderSafeLink(label, href, "color:var(--accent);text-decoration:underline"));
    return s;
  };
  const lines = src.split("\n");
  const out = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) {
      closeList();
      out.push("<br/>");
      continue;
    }
    if (/^###\s/.test(t)) {
      closeList();
      out.push(`<h4 style="font-weight:700;font-size:14px;margin:10px 0 4px;color:var(--text)">${inline(t.replace(/^###\s+/, ""))}</h4>`);
      continue;
    }
    if (/^##\s/.test(t)) {
      closeList();
      out.push(`<h3 style="font-weight:700;font-size:17px;letter-spacing:-.02em;margin:14px 0 6px;color:var(--text)">${inline(t.replace(/^##\s+/, ""))}</h3>`);
      continue;
    }
    if (/^#\s/.test(t)) {
      closeList();
      out.push(`<h2 style="font-weight:700;font-size:22px;letter-spacing:-.025em;margin:16px 0 8px;color:var(--text)">${inline(t.replace(/^#\s+/, ""))}</h2>`);
      continue;
    }
    if (/^[-*]\s\[[ xX]\]\s/.test(t)) {
      if (!inList) {
        out.push('<ul style="list-style:none;padding:0;margin:6px 0">');
        inList = true;
      }
      const checked = /^[-*]\s\[[xX]\]\s/.test(t);
      const rest = t.replace(/^[-*]\s\[[ xX]\]\s+/, "");
      out.push(`<li style="display:flex;align-items:flex-start;gap:8px;margin:4px 0;font-size:14px;line-height:1.55"><span style="width:14px;height:14px;border-radius:4px;border:1.5px solid ${checked ? "var(--success)" : "var(--text-3)"};background:${checked ? "var(--success)" : "transparent"};display:inline-flex;align-items:center;justify-content:center;margin-top:3px;flex-shrink:0">${checked ? '<span style="color:#fff;font-size:9px;font-weight:900">✓</span>' : ""}</span><span style="${checked ? "opacity:.55;text-decoration:line-through" : ""}">${inline(rest)}</span></li>`);
      continue;
    }
    if (/^[-*]\s/.test(t)) {
      if (!inList) {
        out.push('<ul style="padding-left:20px;margin:6px 0">');
        inList = true;
      }
      out.push(`<li style="margin:3px 0;font-size:14px;line-height:1.55">${inline(t.replace(/^[-*]\s+/, ""))}</li>`);
      continue;
    }
    if (/^>\s/.test(t)) {
      closeList();
      out.push(`<blockquote style="border-left:3px solid var(--accent);padding:4px 0 4px 12px;color:var(--text-2);margin:8px 0;font-style:italic">${inline(t.replace(/^>\s+/, ""))}</blockquote>`);
      continue;
    }
    if (/^---+$/.test(t)) {
      closeList();
      out.push('<hr style="border:none;border-top:.5px solid var(--hairline);margin:14px 0"/>');
      continue;
    }
    closeList();
    out.push(`<p style="font-size:14px;line-height:1.6;margin:4px 0">${inline(t)}</p>`);
  }
  closeList();
  return out.join("");
}

// ──────────────────────────────────────────────────────────────
// Notes list
// ──────────────────────────────────────────────────────────────
function NotesScreen({
  notes = [],
  onOpenNote,
  onNew,
  onBack
}) {
  const [filter, setFilter] = React.useState("all");
  const [q, setQ] = React.useState("");
  const filtered = notes.filter(n => filter === "all" ? true : filter === "pinned" ? n.pinned : n.sid === filter).filter(n => !q.trim() || (n.title + " " + n.body).toLowerCase().includes(q.toLowerCase())).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updated - a.updated);
  const subjectIds = Array.from(new Set(notes.map(n => n.sid)));
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Notas",
    subtitle: `${notes.length} apuntes`,
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: "Nueva nota",
      "aria-label": "Nueva nota",
      onClick: onNew
    }, /*#__PURE__*/React.createElement(Icon.plus, {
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
      alignItems: "center",
      gap: 10,
      padding: "10px 14px",
      borderRadius: 14,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline-2)",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Icon.search, {
    size: 16,
    stroke: 1.8,
    style: {
      color: "var(--text-3)"
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Buscar en notas\u2026",
    style: {
      flex: 1,
      background: "transparent",
      border: 0,
      outline: "none",
      fontSize: 14,
      color: "var(--text)"
    }
  }), q && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQ(""),
    style: {
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon.x, {
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setFilter("all"),
    className: filter === "all" ? "chip chip-accent" : "chip",
    style: {
      flexShrink: 0
    }
  }, "Todas"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setFilter("pinned"),
    className: filter === "pinned" ? "chip chip-accent" : "chip",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon.pin, {
    size: 11,
    stroke: 2
  }), " Fijadas"), subjectIds.map(sid => {
    const s = window.subj(sid);
    const on = filter === sid;
    return /*#__PURE__*/React.createElement("button", {
      key: sid,
      onClick: () => setFilter(sid),
      className: on ? "chip chip-accent" : "chip",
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
  })), filtered.some(n => n.pinned) && filter === "all" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "FIJADAS"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10,
      marginBottom: 18
    }
  }, filtered.filter(n => n.pinned).map(n => /*#__PURE__*/React.createElement(PinnedNoteCard, {
    key: n.id,
    note: n,
    onClick: () => onOpenNote(n.id)
  }))), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "RECIENTES")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, filtered.filter(n => filter !== "all" || !n.pinned).map(n => /*#__PURE__*/React.createElement(NoteRow, {
    key: n.id,
    note: n,
    onClick: () => onOpenNote(n.id)
  }))), filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 18,
      textAlign: "center",
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon.pen, {
    size: 22,
    stroke: 1.8,
    style: {
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 14,
      color: "var(--text)",
      marginBottom: 4
    }
  }, "Sin notas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      lineHeight: 1.45,
      marginBottom: 12
    }
  }, "Crea una nota nueva o ajusta la busqueda."), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: onNew
  }, "Nueva nota")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })));
}
function PinnedNoteCard({
  note,
  onClick
}) {
  const s = window.subj(note.sid);
  const preview = note.body.replace(/[#*`>]/g, "").trim().slice(0, 80);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    className: "card",
    style: {
      padding: 12,
      textAlign: "left",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      height: 130,
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: s.color
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginTop: 4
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
      fontSize: 10,
      fontWeight: 600,
      color: "var(--text-3)",
      letterSpacing: "0.04em"
    }
  }, s.short.toUpperCase())), /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      lineHeight: 1.25,
      color: "var(--text)"
    }
  }, note.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      lineHeight: 1.4,
      flex: 1,
      overflow: "hidden",
      display: "-webkit-box",
      WebkitLineClamp: 3,
      WebkitBoxOrient: "vertical"
    }
  }, preview));
}
function NoteRow({
  note,
  onClick
}) {
  const s = window.subj(note.sid);
  const preview = note.body.replace(/[#*`>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  const dt = Date.now() - note.updated;
  const rel = dt < 1000 * 60 * 60 ? `hace ${Math.max(1, Math.floor(dt / 60000))}m` : dt < 1000 * 60 * 60 * 24 ? `hace ${Math.floor(dt / 3600000)}h` : `hace ${Math.floor(dt / 86400000)}d`;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    className: "card",
    style: {
      padding: 12,
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stripe",
    style: {
      background: s.color,
      width: 3,
      alignSelf: "stretch",
      minHeight: 38
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      flex: 1,
      color: "var(--text)"
    }
  }, note.title), note.pinned && /*#__PURE__*/React.createElement(Icon.pin, {
    size: 12,
    stroke: 2,
    style: {
      color: "var(--accent)"
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: "var(--text-3)",
      marginTop: 2,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, preview), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 4,
      fontSize: 10.5,
      color: "var(--text-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: s.color,
      fontWeight: 600
    }
  }, s.short), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, rel))));
}

// ──────────────────────────────────────────────────────────────
// Markdown ↔ HTML conversion for the rich editor
// ──────────────────────────────────────────────────────────────
function mdToHtml(src) {
  if (!src) return "<div><br></div>";
  const esc = escapeHtml;
  const inl = s => {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/(^|\s)\*([^*\s][^*]*[^*\s]|[^*\s])\*/g, '$1<i>$2</i>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, (_m, label, href) => renderSafeLink(label, href));
    return s;
  };
  const lines = src.split("\n");
  const out = [];
  let inUl = false;
  let inOl = false;
  const closeUl = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
  };
  const closeOl = () => {
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };
  const closeAll = () => {
    closeUl();
    closeOl();
  };
  for (const raw of lines) {
    const t = raw.trim();
    if (!t) {
      closeAll();
      out.push("<div><br></div>");
      continue;
    }
    if (/^###\s/.test(t)) {
      closeAll();
      out.push(`<h3>${inl(t.replace(/^###\s+/, ""))}</h3>`);
      continue;
    }
    if (/^##\s/.test(t)) {
      closeAll();
      out.push(`<h2>${inl(t.replace(/^##\s+/, ""))}</h2>`);
      continue;
    }
    if (/^#\s/.test(t)) {
      closeAll();
      out.push(`<h1>${inl(t.replace(/^#\s+/, ""))}</h1>`);
      continue;
    }
    if (/^\d+\.\s/.test(t)) {
      closeUl();
      if (!inOl) {
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${inl(t.replace(/^\d+\.\s+/, ""))}</li>`);
      continue;
    }
    if (/^[-*]\s/.test(t)) {
      closeOl();
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${inl(t.replace(/^[-*]\s+/, ""))}</li>`);
      continue;
    }
    if (/^>\s/.test(t)) {
      closeAll();
      out.push(`<blockquote>${inl(t.replace(/^>\s+/, ""))}</blockquote>`);
      continue;
    }
    if (/^---+$/.test(t)) {
      closeAll();
      out.push("<hr>");
      continue;
    }
    closeAll();
    out.push(`<div>${inl(t)}</div>`);
  }
  closeAll();
  return out.join("");
}
function htmlToMd(html) {
  if (!html) return "";
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  const inlineToMd = el => {
    let result = "";
    for (const c of el.childNodes) {
      if (c.nodeType === 3) {
        result += c.textContent;
        continue;
      }
      if (c.nodeType !== 1) continue;
      const tag = c.tagName.toLowerCase();
      const inner = inlineToMd(c);
      if (tag === "b" || tag === "strong") result += `**${inner}**`;else if (tag === "i" || tag === "em") result += `*${inner}*`;else if (tag === "code") result += `\`${inner}\``;else if (tag === "a") result += `[${inner}](${c.getAttribute("href") || ""})`;else if (tag === "br") result += "\n";else result += inner;
    }
    return result;
  };
  const walk = node => {
    const lines = [];
    for (const c of node.childNodes) {
      if (c.nodeType === 3) {
        const t = c.textContent;
        if (t.trim()) lines.push(t);
        continue;
      }
      if (c.nodeType !== 1) continue;
      const tag = c.tagName.toLowerCase();
      const txt = inlineToMd(c);
      if (tag === "h1") lines.push(`# ${txt}`);else if (tag === "h2") lines.push(`## ${txt}`);else if (tag === "h3") lines.push(`### ${txt}`);else if (tag === "blockquote") lines.push(`> ${txt}`);else if (tag === "hr") lines.push("---");else if (tag === "br") lines.push("");else if (tag === "ul") {
        for (const li of c.querySelectorAll(":scope > li")) {
          lines.push(`- ${inlineToMd(li)}`);
        }
      } else if (tag === "ol") {
        let n = 1;
        for (const li of c.querySelectorAll(":scope > li")) {
          lines.push(`${n}. ${inlineToMd(li)}`);
          n++;
        }
      } else if (tag === "div" || tag === "p" || tag === "span") {
        const inner = inlineToMd(c);
        if (inner.trim()) lines.push(inner);else lines.push("");
      } else {
        const inner = inlineToMd(c);
        if (inner.trim()) lines.push(inner);
      }
    }
    return lines.join("\n");
  };
  return walk(tmp).replace(/\n{3,}/g, "\n\n").trim();
}

// ──────────────────────────────────────────────────────────────
// Note Editor — Apple Notes style
// One single contentEditable area. You write, you see. That's it.
// ──────────────────────────────────────────────────────────────
function NoteEditorApple({
  id,
  notes = [],
  updateNote,
  deleteNote,
  onBack
}) {
  const note = notes.find(n => n.id === id);
  const [confirmDelete, setConfirmDelete] = React.useState(false);
  const [linkSheet, setLinkSheet] = React.useState(false);
  const [linkText, setLinkText] = React.useState("");
  const [linkUrl, setLinkUrl] = React.useState("https://");
  const editorRef = React.useRef(null);
  const saveTimer = React.useRef(null);
  const lastId = React.useRef(null);
  const savedSelectionRef = React.useRef(null);

  // Load markdown → HTML into the editor whenever note id changes
  React.useEffect(() => {
    if (!note || !editorRef.current) return;
    if (lastId.current === id) return;
    lastId.current = id;
    editorRef.current.innerHTML = mdToHtml(note.body || "");
  }, [id, note]);

  // Cleanup save timer on unmount
  React.useEffect(() => {
    return () => {
      clearTimeout(saveTimer.current);
    };
  }, []);
  if (!note) {
    return /*#__PURE__*/React.createElement("div", {
      className: "screen"
    }, /*#__PURE__*/React.createElement(TopBar, {
      title: "Notas",
      subtitle: "NO ENCONTRADA",
      onBack: onBack
    }), /*#__PURE__*/React.createElement("div", {
      className: "screen-body hs screen-pad",
      style: {
        paddingTop: 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        padding: 18,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        color: "var(--text-2)"
      }
    }, "Esta nota ya no existe."))));
  }
  const s = window.subj(note.sid);
  const words = (note.body || "").trim() ? (note.body || "").trim().split(/\s+/).length : 0;

  // Debounced save: convert HTML back to markdown
  const saveNow = () => {
    if (!editorRef.current) return;
    const md = htmlToMd(editorRef.current.innerHTML);
    updateNote(id, {
      body: md,
      updated: Date.now()
    });
  };
  const scheduleSave = () => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(saveNow, 500);
  };

  // Toolbar: execCommand helpers (onMouseDown to keep focus in editor)
  const exec = (cmd, val) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val || null);
    scheduleSave();
  };
  const doHeading = () => exec("formatBlock", "h2");
  const doBold = () => exec("bold");
  const doItalic = () => exec("italic");
  const doList = () => exec("insertUnorderedList");
  const doCheck = () => {
    editorRef.current?.focus();
    document.execCommand("insertHTML", false, '<div>☐ </div>');
    scheduleSave();
  };
  const openLinkSheet = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedSelectionRef.current = sel.getRangeAt(0).cloneRange();
      setLinkText(sel.toString() || "");
    } else {
      savedSelectionRef.current = null;
      setLinkText("");
    }
    setLinkUrl("https://");
    setLinkSheet(true);
  };
  const applyLink = () => {
    const href = normalizeHttpUrl(linkUrl);
    if (!href) return;
    editorRef.current?.focus();
    if (savedSelectionRef.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedSelectionRef.current);
    }
    const label = (linkText || linkUrl).trim();
    const html = `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>&nbsp;`;
    document.execCommand("insertHTML", false, html);
    setLinkSheet(false);
    scheduleSave();
  };
  const handlePaste = e => {
    const text = e.clipboardData?.getData("text/plain");
    if (text == null) return;
    e.preventDefault();
    document.execCommand("insertText", false, text);
    scheduleSave();
  };
  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onBack();
    setTimeout(() => deleteNote(id), 350);
  };
  const handleBack = () => {
    saveNow();
    onBack();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: s.short,
    subtitle: "NOTA",
    onBack: handleBack,
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: note.pinned ? "Desfijar" : "Fijar",
      onClick: () => updateNote(id, {
        pinned: !note.pinned
      }),
      style: {
        color: note.pinned ? "var(--accent)" : "var(--text-2)"
      }
    }, /*#__PURE__*/React.createElement(Icon.pin, {
      size: 18,
      stroke: 2
    })), /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      title: confirmDelete ? "Confirmar" : "Eliminar",
      onClick: handleDelete,
      style: {
        color: confirmDelete ? "var(--danger)" : "var(--text-2)"
      }
    }, /*#__PURE__*/React.createElement(Icon.trash, {
      size: 18,
      stroke: 2
    })))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: note.title || "",
    onChange: e => updateNote(id, {
      title: e.target.value
    }),
    placeholder: "T\xEDtulo\u2026",
    style: {
      background: "transparent",
      border: 0,
      outline: "none",
      width: "100%",
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      lineHeight: 1.15,
      color: "var(--text)",
      padding: "10px 0 4px",
      fontFamily: "'Geist', system-ui"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontSize: 11.5,
      color: "var(--text-3)",
      marginBottom: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: s.color
    }
  }), /*#__PURE__*/React.createElement("select", {
    value: note.sid,
    onChange: e => updateNote(id, {
      sid: e.target.value
    }),
    style: {
      border: 0,
      outline: "none",
      background: "transparent",
      color: s.color,
      fontSize: 11.5,
      fontWeight: 700,
      maxWidth: 170
    }
  }, Object.keys(window.SUBJECTS).map(sid => /*#__PURE__*/React.createElement("option", {
    key: sid,
    value: sid
  }, window.subj(sid).short))), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, words, " palabras \xB7 ", Math.max(1, Math.ceil(words / 200)), " min")), confirmDelete && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: "9px 11px",
      marginBottom: 12,
      borderColor: "rgba(214,57,57,.35)",
      color: "var(--danger)",
      fontSize: 12,
      fontWeight: 700
    }
  }, "Pulsa eliminar otra vez para confirmar."), /*#__PURE__*/React.createElement("div", {
    ref: editorRef,
    contentEditable: true,
    suppressContentEditableWarning: true,
    onInput: scheduleSave,
    onPaste: handlePaste,
    onBlur: saveNow,
    style: {
      minHeight: 380,
      outline: "none",
      fontSize: 15,
      lineHeight: 1.75,
      color: "var(--text)",
      fontFamily: "'Geist', system-ui, sans-serif",
      caretColor: "var(--accent)",
      WebkitUserSelect: "text",
      userSelect: "text"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      bottom: 110,
      marginTop: 18,
      display: "flex",
      justifyContent: "center",
      pointerEvents: "auto",
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass",
    style: {
      display: "inline-flex",
      padding: "5px 8px",
      gap: 4,
      borderRadius: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    title: "T\xEDtulo",
    onMouseDown: e => {
      e.preventDefault();
      doHeading();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 15,
      fontWeight: 800,
      fontFamily: "'Geist', system-ui",
      letterSpacing: "-0.02em"
    }
  }, "H"), /*#__PURE__*/React.createElement("button", {
    title: "Negritas",
    onMouseDown: e => {
      e.preventDefault();
      doBold();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16,
      fontWeight: 800,
      fontFamily: "'Geist', system-ui"
    }
  }, "B"), /*#__PURE__*/React.createElement("button", {
    title: "Cursiva",
    onMouseDown: e => {
      e.preventDefault();
      doItalic();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16,
      fontWeight: 600,
      fontStyle: "italic",
      fontFamily: "'Geist', system-ui"
    }
  }, "I"), /*#__PURE__*/React.createElement("button", {
    title: "Lista",
    onMouseDown: e => {
      e.preventDefault();
      doList();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.list, {
    size: 17,
    stroke: 2
  })), /*#__PURE__*/React.createElement("button", {
    title: "Checklist",
    onMouseDown: e => {
      e.preventDefault();
      doCheck();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.check, {
    size: 17,
    stroke: 2
  })), /*#__PURE__*/React.createElement("button", {
    title: "Link",
    onMouseDown: e => {
      e.preventDefault();
      openLinkSheet();
    },
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      color: "var(--text-2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon.link, {
    size: 17,
    stroke: 2
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 60
    }
  })), /*#__PURE__*/React.createElement(Sheet, {
    open: linkSheet,
    onClose: () => setLinkSheet(false),
    title: "Insertar link"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 22px",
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
  }, "TEXTO"), /*#__PURE__*/React.createElement("input", {
    value: linkText,
    onChange: e => setLinkText(e.target.value),
    placeholder: "C\xF3mo se ver\xE1",
    autoFocus: true,
    style: {
      width: "100%",
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      borderRadius: 13,
      padding: "11px 12px",
      color: "var(--text)",
      outline: "none",
      fontSize: 14
    }
  })), /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      display: "block",
      marginBottom: 6
    }
  }, "URL"), /*#__PURE__*/React.createElement("input", {
    value: linkUrl,
    onChange: e => setLinkUrl(e.target.value),
    placeholder: "https://",
    type: "url",
    style: {
      width: "100%",
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      borderRadius: 13,
      padding: "11px 12px",
      color: "var(--text)",
      outline: "none",
      fontSize: 14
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
    onClick: () => setLinkSheet(false),
    style: {
      height: 44
    }
  }, "Cancelar"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: applyLink,
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement(Icon.link, {
    size: 14
  }), " Insertar")))));
}

// ──────────────────────────────────────────────────────────────
// Exports
// ──────────────────────────────────────────────────────────────
window.Screens = window.Screens || {};
window.Screens.Notes = NotesScreen;
window.Screens.NoteEditor = NoteEditorApple;
})();
