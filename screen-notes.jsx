// horario — Screens: Notes list + Note Editor (markdown w/ live preview)

const { Icon, TopBar, Segmented } = window;

// Simple markdown renderer (subset)
function renderMD(src) {
  if (!src) return "";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = (s) => {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code style="background:var(--surface-2);padding:1px 6px;border-radius:5px;font-family:Geist Mono,monospace;font-size:.9em">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|\s)\*([^*\s][^*]*[^*\s]|[^*\s])\*/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" style="color:var(--accent);text-decoration:underline">$1</a>');
    return s;
  };
  const lines = src.split("\n");
  const out = [];
  let inList = false;
  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t) { closeList(); out.push("<br/>"); continue; }
    if (/^###\s/.test(t)) { closeList(); out.push(`<h4 style="font-weight:700;font-size:14px;margin:10px 0 4px;color:var(--text)">${inline(t.replace(/^###\s+/, ""))}</h4>`); continue; }
    if (/^##\s/.test(t))  { closeList(); out.push(`<h3 style="font-weight:700;font-size:17px;letter-spacing:-.02em;margin:14px 0 6px;color:var(--text)">${inline(t.replace(/^##\s+/, ""))}</h3>`); continue; }
    if (/^#\s/.test(t))   { closeList(); out.push(`<h2 style="font-weight:700;font-size:22px;letter-spacing:-.025em;margin:16px 0 8px;color:var(--text)">${inline(t.replace(/^#\s+/, ""))}</h2>`); continue; }
    if (/^[-*]\s\[[ xX]\]\s/.test(t)) {
      if (!inList) { out.push('<ul style="list-style:none;padding:0;margin:6px 0">'); inList = true; }
      const checked = /^[-*]\s\[[xX]\]\s/.test(t);
      const rest = t.replace(/^[-*]\s\[[ xX]\]\s+/, "");
      out.push(`<li style="display:flex;align-items:flex-start;gap:8px;margin:4px 0;font-size:14px;line-height:1.55"><span style="width:14px;height:14px;border-radius:4px;border:1.5px solid ${checked?"var(--success)":"var(--text-3)"};background:${checked?"var(--success)":"transparent"};display:inline-flex;align-items:center;justify-content:center;margin-top:3px;flex-shrink:0">${checked?'<span style="color:#fff;font-size:9px;font-weight:900">✓</span>':""}</span><span style="${checked?"opacity:.55;text-decoration:line-through":""}">${inline(rest)}</span></li>`);
      continue;
    }
    if (/^[-*]\s/.test(t))  { if (!inList) { out.push('<ul style="padding-left:20px;margin:6px 0">'); inList = true; } out.push(`<li style="margin:3px 0;font-size:14px;line-height:1.55">${inline(t.replace(/^[-*]\s+/, ""))}</li>`); continue; }
    if (/^>\s/.test(t))     { closeList(); out.push(`<blockquote style="border-left:3px solid var(--accent);padding:4px 0 4px 12px;color:var(--text-2);margin:8px 0;font-style:italic">${inline(t.replace(/^>\s+/, ""))}</blockquote>`); continue; }
    if (/^---+$/.test(t))   { closeList(); out.push('<hr style="border:none;border-top:.5px solid var(--hairline);margin:14px 0"/>'); continue; }
    closeList();
    out.push(`<p style="font-size:14px;line-height:1.6;margin:4px 0">${inline(t)}</p>`);
  }
  closeList();
  return out.join("");
}

// ──────────────────────────────────────────────────────────────
// Notes list
// ──────────────────────────────────────────────────────────────
function NotesScreen({ notes = [], onOpenNote, onNew }) {
  const [filter, setFilter] = React.useState("all");
  const [q, setQ] = React.useState("");

  const filtered = notes
    .filter(n => filter === "all" ? true : filter === "pinned" ? n.pinned : n.sid === filter)
    .filter(n => !q.trim() || (n.title + " " + n.body).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (b.pinned?1:0) - (a.pinned?1:0) || b.updated - a.updated);

  const subjectIds = Array.from(new Set(notes.map(n => n.sid)));

  return (
    <div className="screen">
      <TopBar
        title="Notas"
        subtitle={`${notes.length} apuntes`}
        action={
          <button className="iconbtn" onClick={onNew}><Icon.plus size={18} /></button>
        }
      />

      <div className="screen-body hs" style={{ padding: "8px 18px 110px" }}>

        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
          borderRadius: 14, background: "var(--surface-2)", border: ".5px solid var(--hairline-2)",
          marginBottom: 12,
        }}>
          <Icon.search size={16} stroke={1.8} style={{ color: "var(--text-3)" }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar en notas…"
            style={{ flex: 1, background: "transparent", border: 0, outline: "none", fontSize: 14, color: "var(--text)" }}
          />
          {q && (
            <button onClick={() => setQ("")} style={{ color: "var(--text-3)" }}>
              <Icon.x size={14} />
            </button>
          )}
        </div>

        {/* Filter chips */}
        <div className="hs" style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
          <button onClick={() => setFilter("all")} className={filter === "all" ? "chip chip-accent" : "chip"} style={{ flexShrink: 0 }}>
            Todas
          </button>
          <button onClick={() => setFilter("pinned")} className={filter === "pinned" ? "chip chip-accent" : "chip"} style={{ flexShrink: 0 }}>
            <Icon.pin size={11} stroke={2} /> Fijadas
          </button>
          {subjectIds.map(sid => {
            const s = window.subj(sid);
            const on = filter === sid;
            return (
              <button key={sid} onClick={() => setFilter(sid)} className={on ? "chip chip-accent" : "chip"} style={{ flexShrink: 0 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color }} />
                {s.short}
              </button>
            );
          })}
        </div>

        {/* Pinned section */}
        {filtered.some(n => n.pinned) && filter === "all" && (
          <>
            <p className="eyebrow" style={{ marginBottom: 8 }}>FIJADAS</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              {filtered.filter(n => n.pinned).map(n => (
                <PinnedNoteCard key={n.id} note={n} onClick={() => onOpenNote(n.id)} />
              ))}
            </div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>RECIENTES</p>
          </>
        )}

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.filter(n => filter !== "all" || !n.pinned).map(n => (
            <NoteRow key={n.id} note={n} onClick={() => onOpenNote(n.id)} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="card" style={{ padding: 18, textAlign: "center", color: "var(--text-3)" }}>
            <Icon.pen size={22} stroke={1.8} style={{ marginBottom: 8 }} />
            <h4 style={{ fontSize: 14, color: "var(--text)", marginBottom: 4 }}>Sin notas</h4>
            <p style={{ fontSize: 12, lineHeight: 1.45, marginBottom: 12 }}>Crea una nota nueva o ajusta la busqueda.</p>
            <button className="btn btn-primary" onClick={onNew}>Nueva nota</button>
          </div>
        )}
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

function PinnedNoteCard({ note, onClick }) {
  const s = window.subj(note.sid);
  const preview = note.body.replace(/[#*`>]/g, "").trim().slice(0, 80);
  return (
    <button onClick={onClick} className="card" style={{
      padding: 12, textAlign: "left", display: "flex", flexDirection: "column", gap: 6, height: 130,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: s.color }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
        <span style={{ fontSize: 10, fontWeight: 600, color: "var(--text-3)", letterSpacing: "0.04em" }}>{s.short.toUpperCase()}</span>
      </div>
      <h5 style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.25, color: "var(--text)" }}>
        {note.title}
      </h5>
      <p style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.4, flex: 1, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" }}>
        {preview}
      </p>
    </button>
  );
}

function NoteRow({ note, onClick }) {
  const s = window.subj(note.sid);
  const preview = note.body.replace(/[#*`>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  const dt = Date.now() - note.updated;
  const rel = dt < 1000*60*60 ? `hace ${Math.max(1,Math.floor(dt/60000))}m` :
              dt < 1000*60*60*24 ? `hace ${Math.floor(dt/3600000)}h` :
              `hace ${Math.floor(dt/86400000)}d`;
  return (
    <button onClick={onClick} className="card" style={{
      padding: 12, display: "flex", gap: 10, alignItems: "flex-start", textAlign: "left",
    }}>
      <div className="stripe" style={{ background: s.color, width: 3, alignSelf: "stretch", minHeight: 38 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <h5 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.015em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flex: 1, color: "var(--text)" }}>
            {note.title}
          </h5>
          {note.pinned && <Icon.pin size={12} stroke={2} style={{ color: "var(--accent)" }} />}
        </div>
        <p style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {preview}
        </p>
        <div style={{ display: "flex", gap: 8, marginTop: 4, fontSize: 10.5, color: "var(--text-3)" }}>
          <span style={{ color: s.color, fontWeight: 600 }}>{s.short}</span>
          <span>·</span>
          <span>{rel}</span>
        </div>
      </div>
    </button>
  );
}

// ──────────────────────────────────────────────────────────────
// Note editor
// ──────────────────────────────────────────────────────────────
function NoteEditor({ id, onBack }) {
  const orig = window.NOTES.find(n => n.id === id) || window.NOTES[0];
  const [body, setBody]   = React.useState(orig.body);
  const [title, setTitle] = React.useState(orig.title);
  const [mode, setMode]   = React.useState("preview");
  const s = window.subj(orig.sid);

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;

  return (
    <div className="screen">
      <TopBar
        title={s.short}
        subtitle="EDITANDO NOTA"
        onBack={onBack}
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="iconbtn"><Icon.bookmark size={18} /></button>
            <button className="iconbtn"><Icon.more size={18} /></button>
          </div>
        }
      />
      <div className="screen-body hs" style={{ padding: "4px 18px 110px" }}>

        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título…"
          style={{
            background: "transparent", border: 0, outline: "none", width: "100%",
            fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.2,
            color: "var(--text)", padding: "8px 0",
            fontFamily: "'Geist', system-ui",
          }}
        />

        {/* Meta */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "var(--text-3)", marginBottom: 14 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
          <span style={{ color: s.color, fontWeight: 600 }}>{s.short}</span>
          <span>·</span>
          <span>{words} palabras · {Math.max(1, Math.ceil(words/200))} min lectura</span>
        </div>

        {/* Tabs: write / preview / split */}
        <div style={{ marginBottom: 12 }}>
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { id: "write",   label: "Escribir" },
              { id: "preview", label: "Vista previa" },
              { id: "split",   label: "Dividir" },
            ]}
          />
        </div>

        {/* Editor body */}
        {mode === "write" && (
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            spellCheck={false}
            style={{
              width: "100%", minHeight: 320,
              background: "var(--surface-2)", border: ".5px solid var(--hairline-2)",
              borderRadius: 16, padding: 14,
              fontFamily: "'Geist Mono', SF Mono, monospace", fontSize: 13.5, lineHeight: 1.7,
              color: "var(--text)", outline: "none", resize: "vertical",
            }}
          />
        )}
        {mode === "preview" && (
          <div
            className="card"
            style={{ padding: 18, color: "var(--text)", minHeight: 320 }}
            dangerouslySetInnerHTML={{ __html: renderMD(body) }}
          />
        )}
        {mode === "split" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%", height: 200,
                background: "var(--surface-2)", border: ".5px solid var(--hairline-2)",
                borderRadius: 14, padding: 12,
                fontFamily: "'Geist Mono', monospace", fontSize: 12.5, lineHeight: 1.65,
                color: "var(--text)", outline: "none", resize: "vertical",
              }}
            />
            <div
              className="card"
              style={{ padding: 14, color: "var(--text)", minHeight: 200 }}
              dangerouslySetInnerHTML={{ __html: renderMD(body) }}
            />
          </div>
        )}

        {/* Floating format toolbar */}
        {(mode === "write" || mode === "split") && (
          <div style={{
            position: "sticky", bottom: 110, marginTop: 14, justifyContent: "center",
            display: "flex", pointerEvents: "auto",
          }}>
            <div className="glass" style={{
              display: "inline-flex", padding: 4, gap: 2, borderRadius: 14,
            }}>
              {[
                { icon: Icon.hash,     label: "H" },
                { icon: Icon.bold,     label: "B" },
                { icon: Icon.italic,   label: "I" },
                { icon: Icon.list,     label: "•" },
                { icon: Icon.check,    label: "☐" },
                { icon: Icon.link,     label: "L" },
              ].map((b, i) => {
                const IconC = b.icon;
                return (
                  <button key={i} style={{
                    width: 34, height: 34, borderRadius: 10, color: "var(--text-2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <IconC size={15} stroke={1.8} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ height: 60 }} />
      </div>
    </div>
  );
}

function NoteEditorV2({ id, notes = [], updateNote, deleteNote, onBack }) {
  const note = notes.find(n => n.id === id);
  const [mode, setMode] = React.useState("write");
  const [confirmDelete, setConfirmDelete] = React.useState(false);
  const textareaRef = React.useRef(null);

  if (!note) {
    return (
      <div className="screen">
        <TopBar title="Notas" subtitle="NO ENCONTRADA" onBack={onBack} />
        <div className="screen-body hs" style={{ padding: "24px 18px 110px" }}>
          <div className="card" style={{ padding: 18, textAlign: "center" }}>
            <p style={{ fontSize: 13, color: "var(--text-2)" }}>Esta nota ya no existe.</p>
          </div>
        </div>
      </div>
    );
  }

  const body = note.body || "";
  const title = note.title || "";
  const s = window.subj(note.sid);
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const setBody = (next) => updateNote(id, { body: next });

  const insertMarkdown = (kind) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : body.length;
    const end = el ? el.selectionEnd : body.length;
    const selected = body.slice(start, end);
    let replacement = "";

    if (kind === "heading") {
      replacement = selected
        ? selected.split("\n").map(line => line.startsWith("# ") ? line : `# ${line || "Titulo"}`).join("\n")
        : "# Titulo";
    }
    if (kind === "bold") replacement = `**${selected || "texto"}**`;
    if (kind === "italic") replacement = `*${selected || "texto"}*`;
    if (kind === "list") {
      replacement = selected
        ? selected.split("\n").map(line => line.startsWith("- ") ? line : `- ${line || "punto"}`).join("\n")
        : "- punto";
    }
    if (kind === "check") {
      replacement = selected
        ? selected.split("\n").map(line => line.startsWith("- [ ] ") ? line : `- [ ] ${line || "pendiente"}`).join("\n")
        : "- [ ] pendiente";
    }
    if (kind === "link") replacement = `[${selected || "texto"}](https://)`;

    const next = body.slice(0, start) + replacement + body.slice(end);
    setBody(next);
    requestAnimationFrame(() => {
      if (!textareaRef.current) return;
      const pos = start + replacement.length;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(pos, pos);
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onBack();
    setTimeout(() => deleteNote(id), 380);
  };

  const editorStyle = {
    width: "100%", minHeight: 340,
    background: "var(--surface-2)", border: ".5px solid var(--hairline-2)",
    borderRadius: 16, padding: 14,
    fontFamily: "'Geist Mono', SF Mono, monospace", fontSize: 13.5, lineHeight: 1.7,
    color: "var(--text)", outline: "none", resize: "vertical",
  };

  return (
    <div className="screen">
      <TopBar
        title={s.short}
        subtitle="EDITANDO NOTA"
        onBack={onBack}
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <button
              className="iconbtn"
              title={note.pinned ? "Desfijar" : "Fijar"}
              onClick={() => updateNote(id, { pinned: !note.pinned })}
              style={{ color: note.pinned ? "var(--accent)" : "var(--text-2)" }}
            >
              <Icon.pin size={18} stroke={2} />
            </button>
            <button
              className="iconbtn"
              title={confirmDelete ? "Confirmar eliminar" : "Eliminar"}
              onClick={handleDelete}
              style={{ color: confirmDelete ? "var(--danger)" : "var(--text-2)" }}
            >
              <Icon.trash size={18} stroke={2} />
            </button>
          </div>
        }
      />
      <div className="screen-body hs" style={{ padding: "4px 18px 110px" }}>
        <input
          value={title}
          onChange={(e) => updateNote(id, { title: e.target.value })}
          placeholder="Titulo..."
          style={{
            background: "transparent", border: 0, outline: "none", width: "100%",
            fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.2,
            color: "var(--text)", padding: "8px 0",
            fontFamily: "'Geist', system-ui",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "var(--text-3)", marginBottom: 12, flexWrap: "wrap" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
          <select
            value={note.sid}
            onChange={(e) => updateNote(id, { sid: e.target.value })}
            style={{
              border: 0, outline: "none", background: "transparent", color: s.color,
              fontSize: 11.5, fontWeight: 700, maxWidth: 170,
            }}
          >
            {Object.keys(window.SUBJECTS).map(sid => (
              <option key={sid} value={sid}>{window.subj(sid).short}</option>
            ))}
          </select>
          <span>-</span>
          <span>{words} palabras - {Math.max(1, Math.ceil(words / 200))} min lectura</span>
        </div>

        {confirmDelete && (
          <div className="card" style={{ padding: "9px 11px", marginBottom: 12, borderColor: "rgba(214,57,57,.35)", color: "var(--danger)", fontSize: 12, fontWeight: 700 }}>
            Pulsa eliminar otra vez para borrar la nota.
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { id: "write",   label: "Escribir" },
              { id: "preview", label: "Vista previa" },
              { id: "split",   label: "Dividir" },
            ]}
          />
        </div>

        {mode === "write" && (
          <textarea
            ref={textareaRef}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            spellCheck={false}
            style={editorStyle}
          />
        )}
        {mode === "preview" && (
          <div
            className="card"
            style={{ padding: 18, color: "var(--text)", minHeight: 340 }}
            dangerouslySetInnerHTML={{ __html: renderMD(body) }}
          />
        )}
        {mode === "split" && (
          <div style={{ display: "grid", gridTemplateRows: "minmax(220px, 1fr) minmax(220px, 1fr)", gap: 8, minHeight: 520 }}>
            <textarea
              ref={textareaRef}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              spellCheck={false}
              style={{ ...editorStyle, minHeight: 220, fontSize: 12.5, borderRadius: 14 }}
            />
            <div
              className="card"
              style={{ padding: 14, color: "var(--text)", minHeight: 220, overflowY: "auto" }}
              dangerouslySetInnerHTML={{ __html: renderMD(body) }}
            />
          </div>
        )}

        {(mode === "write" || mode === "split") && (
          <div style={{
            position: "sticky", bottom: 110, marginTop: 14, justifyContent: "center",
            display: "flex", pointerEvents: "auto",
          }}>
            <div className="glass" style={{
              display: "inline-flex", padding: 4, gap: 2, borderRadius: 14,
            }}>
              {[
                { icon: Icon.hash,   kind: "heading", label: "Titulo" },
                { icon: Icon.bold,   kind: "bold",    label: "Negritas" },
                { icon: Icon.italic, kind: "italic",  label: "Italicas" },
                { icon: Icon.list,   kind: "list",    label: "Lista" },
                { icon: Icon.check,  kind: "check",   label: "Checklist" },
                { icon: Icon.link,   kind: "link",    label: "Link" },
              ].map((b) => {
                const IconC = b.icon;
                return (
                  <button
                    key={b.kind}
                    title={b.label}
                    onClick={() => insertMarkdown(b.kind)}
                    style={{
                      width: 34, height: 34, borderRadius: 10, color: "var(--text-2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    <IconC size={15} stroke={1.8} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ height: 60 }} />
      </div>
    </div>
  );
}

window.Screens = window.Screens || {};
window.Screens.Notes = NotesScreen;
window.Screens.NoteEditor = NoteEditorV2;
