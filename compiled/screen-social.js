// Generated from screen-social.jsx. Do not edit directly.
(() => {
// screen-social.jsx — Enhanced Social with Profile, Compare, Groups, Chat

const _SI = window.Icon;
const _SA = window.Avatar;
const _ST = window.TopBar;
const _SS = window.Sheet;
const _SSeg = window.Segmented;
function EnhancedProfileSheet({
  friend,
  open,
  onClose,
  notify,
  onChat,
  onCompare,
  onTagsChanged,
  onSelectFriend
}) {
  const [tagTick, setTagTick] = React.useState(0);
  if (!friend || !open) return null;
  // eslint-disable-next-line no-unused-vars
  const _t = tagTick;
  const compat = window.ScheduleCompare.compatibility(friend.id);
  const connected = window.Connections.has(friend.id);
  const totalSubj = Object.keys(window.SUBJECTS).length;
  const tags = window.FriendNotesStore.getTags(friend.id);
  const handleTagToggle = tagId => {
    window.FriendNotesStore.toggleTag(friend.id, tagId);
    setTagTick(n => n + 1);
    onTagsChanged?.();
  };
  const mutual = window.SocialHelpers.mutualFriends(friend.id);
  const best = window.SocialHelpers.bestStudyWindow(friend.id);
  const totalFree = window.SocialHelpers.freeHoursByDay(friend.id).reduce((s, d) => s + d.hours, 0);
  const connectedTs = window.Connections.tsFor(friend.id);
  const lastSeen = friend.online ? "En línea" : `Última vez ${window.SocialHelpers.timeAgo(friend.lastSeen || Date.now() - (12 + friend.id * 7 % 60) * 60000)}`;
  const unread = window.ChatStore.unreadCount(friend.id);
  return /*#__PURE__*/React.createElement(_SS, {
    open: open,
    onClose: onClose,
    height: "86vh"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 20px 16px",
      borderBottom: ".5px solid var(--hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: friend.initials,
    color: friend.color,
    size: 64,
    online: friend.online,
    ring: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 19,
      fontWeight: 800,
      letterSpacing: "-0.02em",
      textWrap: "balance",
      lineHeight: 1.2
    }
  }, friend.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 2
    }
  }, friend.handle, " \xB7 ", friend.career, " \xB7 Sem ", friend.sem), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      marginTop: 4,
      color: friend.online ? "var(--success)" : "var(--text-3)",
      fontWeight: 600
    }
  }, friend.online ? "● En línea" : `○ ${lastSeen}`)), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn iconbtn-flat",
    onClick: onClose,
    title: "Cerrar",
    style: {
      alignSelf: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(_SI.x, {
    size: 16
  }))), (friend.bio || friend.status) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: "10px 12px",
      borderRadius: 12,
      background: friend.status ? "var(--accent-tint)" : "var(--surface-2)",
      border: ".5px solid " + (friend.status ? "transparent" : "var(--hairline)")
    }
  }, friend.status && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--accent)",
      fontWeight: 700,
      textWrap: "pretty"
    }
  }, "\uD83D\uDCAC ", friend.status), friend.bio && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-2)",
      lineHeight: 1.5,
      marginTop: friend.status ? 4 : 0,
      textWrap: "pretty"
    }
  }, friend.bio))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 20px 22px",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      overflowY: "auto",
      maxHeight: "calc(86vh - 200px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: () => {
      onClose();
      onChat?.(friend);
    },
    style: {
      padding: "10px 8px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      minHeight: 60,
      transitionProperty: "transform",
      transitionDuration: "150ms"
    }
  }, /*#__PURE__*/React.createElement(_SI.message, {
    size: 18,
    style: {
      color: "var(--accent)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700
    }
  }, "Chat", unread > 0 ? ` · ${unread}` : "")), /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: () => {
      onClose();
      onCompare?.(friend);
    },
    style: {
      padding: "10px 8px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      minHeight: 60
    }
  }, /*#__PURE__*/React.createElement(_SI.compare, {
    size: 18,
    style: {
      color: "#a855f7"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700
    }
  }, "Comparar")), /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: () => {
      window.Connections.toggle(friend.id);
      notify?.(connected ? "Conexión retirada" : "Conectado", connected ? "info" : "success");
      onClose();
    },
    style: {
      padding: "10px 8px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      minHeight: 60,
      background: connected ? "var(--accent-tint)" : "var(--surface-solid)",
      borderColor: connected ? "var(--accent)" : "var(--hairline)"
    }
  }, connected ? /*#__PURE__*/React.createElement(_SI.checkCircle, {
    size: 18,
    style: {
      color: "var(--success)"
    }
  }) : /*#__PURE__*/React.createElement(_SI.users, {
    size: 18,
    style: {
      color: "var(--accent)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      color: connected ? "var(--accent)" : "var(--text)"
    }
  }, connected ? "Conectado" : "Conectar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 6
    }
  }, [{
    v: friend.gpa.toFixed(1),
    l: "GPA",
    hue: "var(--text)"
  }, {
    v: `${compat}%`,
    l: "Afinidad",
    hue: "var(--accent)"
  }, {
    v: `${totalFree}h`,
    l: "Libres",
    hue: "#a855f7"
  }, {
    v: mutual.length,
    l: "En común",
    hue: "var(--success)"
  }].map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card",
    style: {
      padding: 10,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 22,
      color: s.hue,
      fontVariantNumeric: "tabular-nums",
      lineHeight: 1
    }
  }, s.v), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 9.5,
      color: "var(--text-3)",
      marginTop: 4,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 700
    }
  }, s.l)))), connected && connectedTs && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: 11.5,
      color: "var(--text-3)",
      padding: "0 4px"
    }
  }, /*#__PURE__*/React.createElement(_SI.users, {
    size: 12
  }), "Conectados desde ", window.SocialHelpers.timeAgo(connectedTs)), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "MATERIAS EN COM\xDAN"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--accent)",
      fontWeight: 800,
      fontVariantNumeric: "tabular-nums"
    }
  }, friend.shared.length, " de ", totalSubj)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, friend.shared.map(sid => {
    const ss = window.subj(sid);
    return /*#__PURE__*/React.createElement("span", {
      key: sid,
      className: "chip",
      style: {
        color: ss.color,
        background: `${ss.color}22`,
        border: 0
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
    style: {
      marginTop: 10,
      height: 6,
      borderRadius: 99,
      background: "var(--surface-2)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "100%",
      width: `${compat}%`,
      background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
      borderRadius: 99,
      transitionProperty: "width",
      transitionDuration: "500ms",
      transitionTimingFunction: "cubic-bezier(.16,1,.3,1)"
    }
  }))), best && /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: () => {
      onClose();
      onCompare?.(friend);
    },
    style: {
      padding: 14,
      textAlign: "left",
      background: "linear-gradient(135deg, var(--accent-tint), rgba(168,85,247,.12))",
      borderColor: "transparent",
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: "var(--accent)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 6px 14px rgba(31,111,235,.3)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(_SI.sparkle, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, "MEJOR VENTANA PARA ESTUDIAR"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      marginTop: 4,
      fontVariantNumeric: "tabular-nums",
      textWrap: "balance"
    }
  }, best.day, " \xB7 ", window.fmtTime(best.s), " \u2014 ", window.fmtTime(best.e)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-2)",
      marginTop: 2
    }
  }, best.e - best.s, " h sin clases para los dos")), /*#__PURE__*/React.createElement(_SI.chevR, {
    size: 14,
    style: {
      color: "var(--text-3)"
    }
  })), mutual.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 10
    }
  }, "COMPA\xD1EROS EN COM\xDAN \xB7 ", mutual.length), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, mutual.slice(0, 8).map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => {
      onClose();
      onSelectFriend?.(f);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      width: 56,
      transitionProperty: "transform",
      transitionDuration: "150ms"
    },
    title: f.name
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: f.initials,
    color: f.color,
    size: 36,
    online: f.online
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: "var(--text-2)",
      fontWeight: 600,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
      maxWidth: "100%"
    }
  }, f.name.split(" ")[0]))), mutual.length > 8 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 99,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 11,
      fontWeight: 800,
      color: "var(--text-2)",
      fontVariantNumeric: "tabular-nums",
      alignSelf: "flex-start",
      marginTop: 0
    }
  }, "+", mutual.length - 8))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "ETIQUETAS"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6
    }
  }, (window.FRIEND_TAGS || []).map(tag => {
    const active = tags.includes(tag.id);
    return /*#__PURE__*/React.createElement("button", {
      key: tag.id,
      onClick: () => {
        handleTagToggle(tag.id);
        notify?.(active ? `${tag.label} quitado` : `Marcado como ${tag.label}`, active ? "info" : "success");
      },
      className: "chip",
      style: {
        background: active ? `${tag.color}22` : "var(--surface-2)",
        color: active ? tag.color : "var(--text-2)",
        border: active ? `1px solid ${tag.color}55` : ".5px solid var(--hairline)",
        cursor: "pointer",
        fontWeight: active ? 700 : 500,
        fontSize: 12
      }
    }, tag.emoji, " ", tag.label);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 8
    }
  }, "NOTA PRIVADA"), /*#__PURE__*/React.createElement("textarea", {
    defaultValue: window.FriendNotesStore.getNote(friend.id),
    onBlur: e => window.FriendNotesStore.setNote(friend.id, e.target.value),
    placeholder: "A\xF1ade una nota sobre este compa\xF1ero...",
    rows: 2,
    style: {
      width: "100%",
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      borderRadius: 10,
      padding: "8px 10px",
      fontSize: 13,
      color: "var(--text)",
      outline: "none",
      resize: "vertical"
    }
  }))));
}

// ───────────────────────────────────────────────────────────────────
// Compare sheet — interactive grid with tap-to-inspect, current time line,
// best window highlight, and per-day summary.
// ───────────────────────────────────────────────────────────────────
function CompareSheet({
  friend,
  open,
  onClose,
  sim,
  notify,
  onProposeStudy
}) {
  const [picked, setPicked] = React.useState(null); // { day, h, kind: "me|them|both|free" }
  React.useEffect(() => {
    if (!open) setPicked(null);
  }, [open, friend?.id]);
  if (!friend || !open) return null;
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const myClasses = window.SCHED;
  const theirClasses = friend.schedule || [];
  const HOUR_START = 7;
  const HOUR_END = 22;
  const HOURS = HOUR_END - HOUR_START;
  const best = window.SocialHelpers.bestStudyWindow(friend.id);
  const totals = window.SocialHelpers.freeHoursByDay(friend.id);
  const totalFree = totals.reduce((s, d) => s + d.hours, 0);
  const findClass = (list, h, day) => list.find(c => c.day === day && h >= c.s && h < c.e);
  const cellInfo = (day, h) => {
    const mc = findClass(myClasses, h, day);
    const tc = findClass(theirClasses, h, day);
    if (mc && tc) return {
      kind: "both",
      mine: mc,
      theirs: tc
    };
    if (mc) return {
      kind: "me",
      mine: mc
    };
    if (tc) return {
      kind: "them",
      theirs: tc
    };
    return {
      kind: "free"
    };
  };
  return /*#__PURE__*/React.createElement(_SS, {
    open: open,
    onClose: onClose,
    title: `Horario vs ${friend.name.split(" ")[0]}`,
    height: "86vh"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 18px 22px",
      overflowY: "auto",
      maxHeight: "calc(86vh - 70px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginBottom: 12,
      background: totalFree > 0 ? "var(--accent-tint)" : "var(--surface-2)",
      borderColor: "transparent"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "display",
    style: {
      fontSize: 36,
      color: "var(--accent)",
      fontVariantNumeric: "tabular-nums",
      lineHeight: 1
    }
  }, totalFree), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--text)",
      textWrap: "balance"
    }
  }, "horas libres juntos"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)"
    }
  }, "de lunes a viernes esta semana")), best && /*#__PURE__*/React.createElement("button", {
    onClick: () => onProposeStudy?.(friend, best),
    className: "btn btn-primary btn-pill",
    style: {
      flexShrink: 0,
      fontSize: 11.5
    },
    title: "Proponer estudiar en la mejor ventana"
  }, /*#__PURE__*/React.createElement(_SI.sparkle, {
    size: 12
  }), " Mejor: ", best.day, " ", best.s, "h"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginBottom: 10,
      fontSize: 11,
      color: "var(--text-2)",
      flexWrap: "wrap"
    }
  }, [{
    label: "Tú",
    bg: "var(--accent)"
  }, {
    label: friend.name.split(" ")[0],
    bg: friend.color
  }, {
    label: "Ambos",
    bg: "var(--success)"
  }, {
    label: "Libre",
    bg: "rgba(16,185,129,.18)",
    border: ".5px dashed rgba(16,185,129,.5)"
  }].map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: 3,
      background: l.bg,
      border: l.border || "none"
    }
  }), l.label))), days.map(day => {
    const isToday = sim?.day === day;
    const dayTotal = totals.find(t => t.day === day)?.hours || 0;
    return /*#__PURE__*/React.createElement("div", {
      key: day,
      style: {
        marginBottom: 10,
        padding: 10,
        borderRadius: 12,
        background: isToday ? "var(--accent-tint)" : "transparent",
        border: isToday ? ".5px solid var(--accent)" : ".5px solid transparent"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12,
        fontWeight: 800,
        color: isToday ? "var(--accent)" : "var(--text)"
      }
    }, day, isToday ? " · HOY" : ""), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11,
        color: dayTotal > 0 ? "var(--accent)" : "var(--text-3)",
        fontWeight: 700,
        fontVariantNumeric: "tabular-nums"
      }
    }, dayTotal, "h libres")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 2,
        height: 28,
        position: "relative"
      }
    }, Array.from({
      length: HOURS
    }, (_, i) => i + HOUR_START).map(h => {
      const info = cellInfo(day, h);
      const isBest = best && best.day === day && h >= best.s && h < best.e;
      let bg = "var(--surface-2)";
      let border = "none";
      if (info.kind === "both") bg = "var(--success)";else if (info.kind === "me") bg = "var(--accent)";else if (info.kind === "them") bg = friend.color;else {
        bg = "rgba(16,185,129,.18)";
        border = ".5px dashed rgba(16,185,129,.45)";
      }
      return /*#__PURE__*/React.createElement("button", {
        key: h,
        onClick: () => setPicked({
          day,
          h,
          ...info
        }),
        title: `${h}:00 - ${h + 1}:00`,
        style: {
          flex: 1,
          borderRadius: 4,
          background: bg,
          border,
          cursor: "pointer",
          padding: 0,
          position: "relative",
          transitionProperty: "transform, box-shadow",
          transitionDuration: "120ms",
          transitionTimingFunction: "ease-out",
          outline: isBest ? "1.5px solid var(--accent)" : "none",
          outlineOffset: isBest ? "1px" : "0"
        },
        onMouseEnter: e => {
          e.currentTarget.style.transform = "translateY(-1px)";
        },
        onMouseLeave: e => {
          e.currentTarget.style.transform = "translateY(0)";
        }
      });
    }), isToday && sim && sim.hour >= HOUR_START && sim.hour <= HOUR_END && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: `${(sim.hour - HOUR_START) / HOURS * 100}%`,
        top: -3,
        bottom: -3,
        width: 2,
        background: "var(--accent)",
        borderRadius: 99,
        boxShadow: "0 0 0 2px var(--accent-glow)",
        pointerEvents: "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: -3,
        top: -3,
        width: 8,
        height: 8,
        borderRadius: 99,
        background: "var(--accent)",
        boxShadow: "0 0 0 2px var(--bg-elev)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 6,
        top: -8,
        fontSize: 8.5,
        fontWeight: 800,
        color: "var(--accent)",
        background: "var(--bg-elev)",
        borderRadius: 99,
        padding: "1px 5px"
      }
    }, "Ahora"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 9,
        color: "var(--text-3)",
        marginTop: 3,
        fontVariantNumeric: "tabular-nums"
      }
    }, /*#__PURE__*/React.createElement("span", null, HOUR_START), /*#__PURE__*/React.createElement("span", null, Math.floor((HOUR_START + HOUR_END) / 2)), /*#__PURE__*/React.createElement("span", null, HOUR_END)));
  }), picked && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginTop: 10,
      borderColor: picked.kind === "free" ? "var(--success)" : "var(--hairline)",
      borderLeftWidth: 3,
      borderLeftStyle: "solid"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      color: picked.kind === "free" ? "var(--success)" : "var(--text-2)"
    }
  }, picked.day, " \xB7 ", picked.h, ":00 \u2014 ", picked.h + 1, ":00"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setPicked(null),
    className: "iconbtn iconbtn-flat",
    title: "Cerrar"
  }, /*#__PURE__*/React.createElement(_SI.x, {
    size: 14
  }))), picked.kind === "both" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "Los dos en clase"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 4
    }
  }, "T\xFA: ", /*#__PURE__*/React.createElement("b", null, window.subj(picked.mine.sid).short), " \xB7 ", picked.mine.room), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)"
    }
  }, "Ellos: ", /*#__PURE__*/React.createElement("b", null, window.subj(picked.theirs.sid).short), " \xB7 ", picked.theirs.room)), picked.kind === "me" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, "T\xFA est\xE1s en clase"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("b", null, window.subj(picked.mine.sid).short), " \xB7 ", picked.mine.bldg, " \xB7 ", picked.mine.room)), picked.kind === "them" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, friend.name.split(" ")[0], " en clase"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("b", null, window.subj(picked.theirs.sid).short), " \xB7 ", picked.theirs.bldg, " \xB7 ", picked.theirs.room)), picked.kind === "free" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: "var(--success)"
    }
  }, "Ventana libre para los dos"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-3)",
      marginTop: 4
    }
  }, "Una hora donde ninguno tiene clase."), /*#__PURE__*/React.createElement("button", {
    onClick: () => onProposeStudy?.(friend, {
      day: picked.day,
      s: picked.h,
      e: picked.h + 1
    }),
    className: "btn btn-primary",
    style: {
      width: "100%",
      marginTop: 10,
      height: 38,
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement(_SI.send, {
    size: 12
  }), " Proponer estudiar en este hueco")))));
}

// ───────────────────────────────────────────────────────────────────
// Chat thread — date separators, reactions, read receipts, typing
// indicator, rich attachments (schedule snippet, free-slot proposal).
// ───────────────────────────────────────────────────────────────────
const CHAT_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🔥"];
function ChatMessageBubble({
  m,
  isMe,
  friend,
  onReact,
  showAvatar
}) {
  const [reactOpen, setReactOpen] = React.useState(false);
  const longPressTimer = React.useRef(null);
  const reactions = m.reactions || {};
  const totalReactions = Object.values(reactions).reduce((sum, arr) => sum + arr.length, 0);
  const startLongPress = () => {
    longPressTimer.current = setTimeout(() => setReactOpen(true), 400);
  };
  const cancelLongPress = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  };

  // Attachment renderers
  const renderAttachment = () => {
    if (!m.attachment) return null;
    const a = m.attachment;
    if (a.kind === "freeSlot") {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 6,
          padding: 10,
          borderRadius: 12,
          background: isMe ? "rgba(255,255,255,.15)" : "var(--accent-tint)",
          color: isMe ? "#fff" : "var(--accent)",
          display: "flex",
          gap: 8,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement(_SI.clock, {
        size: 16
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 11.5,
          fontWeight: 800,
          letterSpacing: "0.04em",
          opacity: 0.85
        }
      }, a.label || "VENTANA LIBRE"), /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 13,
          fontWeight: 700,
          marginTop: 2
        }
      }, a.day, " \xB7 ", window.fmtTime(a.s), " \u2014 ", window.fmtTime(a.e))));
    }
    if (a.kind === "classLocation") {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 6,
          padding: 10,
          borderRadius: 12,
          background: isMe ? "rgba(255,255,255,.15)" : "var(--surface-2)",
          color: isMe ? "#fff" : "var(--text-2)",
          display: "flex",
          gap: 8,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement(_SI.mapPin, {
        size: 16
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 11.5,
          fontWeight: 800,
          letterSpacing: "0.04em",
          opacity: 0.85
        }
      }, "UBICACI\xD3N"), /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 13,
          fontWeight: 700,
          marginTop: 2
        }
      }, a.bldg, " \xB7 ", a.room)));
    }
    if (a.kind === "schedule") {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 6,
          padding: 10,
          borderRadius: 12,
          background: isMe ? "rgba(255,255,255,.15)" : "var(--surface-2)",
          color: isMe ? "#fff" : "var(--text-2)"
        }
      }, /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 11.5,
          fontWeight: 800,
          letterSpacing: "0.04em",
          opacity: 0.85,
          marginBottom: 4
        }
      }, "MI HORARIO"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6,
          flexWrap: "wrap"
        }
      }, (a.preview || []).map((c, i) => /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          fontSize: 11,
          padding: "3px 7px",
          borderRadius: 99,
          background: isMe ? "rgba(255,255,255,.18)" : "var(--surface-solid)",
          fontWeight: 700
        }
      }, c.day, " ", c.s, "h"))));
    }
    return null;
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: isMe ? "row-reverse" : "row",
      alignItems: "flex-end",
      gap: 6,
      marginTop: showAvatar ? 8 : 2,
      position: "relative"
    }
  }, !isMe && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      flexShrink: 0
    }
  }, showAvatar && /*#__PURE__*/React.createElement(_SA, {
    initials: friend.initials,
    color: friend.color,
    size: 26
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "78%",
      display: "flex",
      flexDirection: "column",
      alignItems: isMe ? "flex-end" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onMouseDown: startLongPress,
    onMouseUp: cancelLongPress,
    onMouseLeave: cancelLongPress,
    onTouchStart: startLongPress,
    onTouchEnd: cancelLongPress,
    onContextMenu: e => {
      e.preventDefault();
      setReactOpen(true);
    },
    style: {
      padding: m.attachment && !m.text ? "8px 10px" : "8px 13px",
      borderRadius: 18,
      background: isMe ? "linear-gradient(135deg, var(--accent), var(--accent-2))" : "var(--surface-2)",
      color: isMe ? "#fff" : "var(--text)",
      borderBottomRightRadius: isMe ? 6 : 18,
      borderBottomLeftRadius: isMe ? 18 : 6,
      boxShadow: isMe ? "0 4px 12px rgba(31,111,235,.18)" : "0 1px 2px rgba(15,20,30,.04)",
      position: "relative",
      transitionProperty: "transform",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-out",
      cursor: "pointer",
      fontVariantNumeric: "tabular-nums"
    }
  }, m.text && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      lineHeight: 1.45,
      textWrap: "pretty"
    }
  }, m.text), renderAttachment()), totalReactions > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      marginTop: 4,
      justifyContent: isMe ? "flex-end" : "flex-start"
    }
  }, Object.entries(reactions).map(([emoji, users]) => /*#__PURE__*/React.createElement("button", {
    key: emoji,
    onClick: () => onReact(m.id, emoji),
    style: {
      fontSize: 11.5,
      padding: "2px 7px",
      borderRadius: 99,
      background: users.includes(0) ? "var(--accent-tint)" : "var(--surface-solid)",
      border: users.includes(0) ? ".5px solid var(--accent)" : ".5px solid var(--hairline)",
      display: "inline-flex",
      gap: 3,
      alignItems: "center",
      fontWeight: 700,
      color: "var(--text-2)",
      transitionProperty: "transform",
      transitionDuration: "150ms"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12
    }
  }, emoji), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10
    }
  }, users.length)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      alignItems: "center",
      marginTop: 3,
      paddingInline: 4,
      fontSize: 9.5,
      color: "var(--text-3)",
      fontVariantNumeric: "tabular-nums"
    }
  }, /*#__PURE__*/React.createElement("span", null, window.SocialHelpers.fmtMessageTime(m.ts)), isMe && (m.read ? /*#__PURE__*/React.createElement(_SI.doubleCheck, {
    size: 11,
    style: {
      color: "var(--accent)"
    }
  }) : /*#__PURE__*/React.createElement(_SI.check, {
    size: 11,
    stroke: 2.4,
    style: {
      color: "var(--text-3)"
    }
  })))), reactOpen && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: () => setReactOpen(false),
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 60
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -42,
      [isMe ? "right" : "left"]: 32,
      padding: "5px 8px",
      background: "var(--surface-solid)",
      border: ".5px solid var(--hairline)",
      borderRadius: 99,
      boxShadow: "var(--shadow-lg)",
      display: "flex",
      gap: 4,
      zIndex: 61,
      animation: "reactPopIn .18s cubic-bezier(.16,1,.3,1)"
    }
  }, CHAT_REACTIONS.map(emoji => /*#__PURE__*/React.createElement("button", {
    key: emoji,
    onClick: () => {
      onReact(m.id, emoji);
      setReactOpen(false);
    },
    style: {
      width: 30,
      height: 30,
      borderRadius: 99,
      fontSize: 17,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transitionProperty: "transform, background-color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-out"
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = "scale(1.25)";
      e.currentTarget.style.background = "var(--surface-2)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.background = "transparent";
    }
  }, emoji)))));
}
function ChatThread({
  friend,
  open,
  onClose,
  notify
}) {
  const [msgs, setMsgs] = React.useState(() => friend ? window.ChatStore.threadWith(friend.id) : []);
  const [text, setText] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [showAttach, setShowAttach] = React.useState(false);
  const endRef = React.useRef(null);
  const typingTimer = React.useRef(null);

  // Refresh msgs when friend changes
  React.useEffect(() => {
    if (friend) setMsgs(window.ChatStore.threadWith(friend.id));
  }, [friend?.id]);

  // Mark messages as read when opening / receiving
  React.useEffect(() => {
    if (open && friend) {
      const changed = window.ChatStore.markRead(friend.id);
      if (changed) setMsgs(window.ChatStore.threadWith(friend.id));
    }
  }, [open, friend?.id]);

  // Auto-scroll on new messages
  React.useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, [msgs.length, typing]);
  if (!friend || !open) return null;
  const quickReplies = ["¿Vas a clase?", "¿Me pasas los apuntes?", "¿Estudiamos?", "Voy en camino", "👍"];
  const refresh = () => setMsgs(window.ChatStore.threadWith(friend.id));
  const send = (t, attachment) => {
    const body = (t || "").trim();
    if (!body && !attachment) return;
    if (attachment) window.ChatStore.sendAttachment(friend.id, {
      ...attachment,
      text: body
    });else window.ChatStore.send(friend.id, body);
    refresh();
    setText("");
    setShowAttach(false);
    // Simulate friend typing + auto-reply + mark my recent messages as "seen"
    clearTimeout(typingTimer.current);
    setTyping(true);
    typingTimer.current = setTimeout(() => {
      setTyping(false);
      const reply = pickAutoReply(body, attachment);
      const all = window.ChatStore.read();
      // Mark my outgoing messages to this friend as read
      const seenTs = Date.now();
      all.forEach(m => {
        if (m.from === 0 && m.to === friend.id && !m.read) m.read = seenTs;
      });
      if (reply) {
        all.push({
          id: `m${Date.now()}-r`,
          from: friend.id,
          to: 0,
          text: reply,
          ts: Date.now(),
          reactions: {}
        });
      }
      window.ChatStore.write(all);
      refresh();
    }, 1100 + Math.random() * 900);
  };
  const onReact = (mid, emoji) => {
    window.ChatStore.toggleReaction(mid, emoji);
    refresh();
  };
  const attachSchedule = () => {
    const preview = window.SCHED.filter(c => c.day === "Vie").slice(0, 3).map(c => ({
      day: c.day,
      s: c.s
    }));
    send("Te paso mi horario del viernes", {
      kind: "schedule",
      preview
    });
  };
  const attachNextClass = () => {
    const next = window.SCHED[0];
    send("Te veo aquí:", {
      kind: "classLocation",
      bldg: next.bldg,
      room: next.room
    });
  };
  const attachFreeSlot = () => {
    const best = window.SocialHelpers.bestStudyWindow(friend.id);
    if (!best) {
      notify?.("Sin ventanas libres en común", "info");
      return;
    }
    send("¿Te parece esta ventana?", {
      kind: "freeSlot",
      ...best,
      label: "MEJOR VENTANA"
    });
  };
  return /*#__PURE__*/React.createElement(_SS, {
    open: open,
    onClose: onClose,
    height: "86vh"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "2px 18px 12px",
      borderBottom: ".5px solid var(--hairline)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: friend.initials,
    color: friend.color,
    size: 40,
    online: friend.online
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      textWrap: "balance"
    }
  }, friend.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: friend.online ? "var(--success)" : "var(--text-3)",
      marginTop: 1
    }
  }, friend.online ? "En línea" : "Última vez hace 12m")), /*#__PURE__*/React.createElement("button", {
    className: "iconbtn iconbtn-flat",
    onClick: onClose,
    title: "Cerrar"
  }, /*#__PURE__*/React.createElement(_SI.x, {
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      height: "calc(86vh - 70px - 12px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto",
      padding: "12px 18px 4px",
      display: "flex",
      flexDirection: "column"
    }
  }, msgs.length === 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      color: "var(--text-3)",
      fontSize: 13,
      marginTop: 40
    }
  }, "Inicia la conversaci\xF3n \uD83D\uDC4B"), msgs.map((m, i) => {
    const isMe = m.from === 0;
    const prev = msgs[i - 1];
    const next = msgs[i + 1];
    const showSeparator = window.SocialHelpers.needsSeparator(prev?.ts, m.ts);
    // Avatar shown only on first of a run from the friend
    const showAvatar = !isMe && (!next || next.from !== m.from || next.ts - m.ts > 5 * 60 * 1000);
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: m.id
    }, showSeparator && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        margin: "12px 0 6px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 1,
        background: "var(--hairline)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--text-3)",
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        fontVariantNumeric: "tabular-nums"
      }
    }, window.SocialHelpers.fmtDayLabel(m.ts)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 1,
        background: "var(--hairline)"
      }
    })), /*#__PURE__*/React.createElement(ChatMessageBubble, {
      m: m,
      isMe: isMe,
      friend: friend,
      onReact: onReact,
      showAvatar: showAvatar
    }));
  }), typing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 6,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: friend.initials,
    color: friend.color,
    size: 26
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "10px 14px",
      borderRadius: 18,
      borderBottomLeftRadius: 6,
      background: "var(--surface-2)",
      display: "inline-flex",
      gap: 4,
      alignItems: "center"
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 6,
      height: 6,
      borderRadius: 99,
      background: "var(--text-3)",
      animation: "typingDot 1.2s ease-in-out infinite",
      animationDelay: `${i * 0.15}s`
    }
  })))), /*#__PURE__*/React.createElement("div", {
    ref: endRef
  })), showAttach && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 18px",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 6,
      borderTop: ".5px solid var(--hairline)",
      background: "var(--surface-2)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: attachSchedule,
    className: "card",
    style: {
      padding: 10,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(_SI.calendar, {
    size: 18,
    style: {
      color: "var(--accent)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--text)"
    }
  }, "Mi horario")), /*#__PURE__*/React.createElement("button", {
    onClick: attachNextClass,
    className: "card",
    style: {
      padding: 10,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(_SI.mapPin, {
    size: 18,
    style: {
      color: "#10b981"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--text)"
    }
  }, "Ubicaci\xF3n")), /*#__PURE__*/React.createElement("button", {
    onClick: attachFreeSlot,
    className: "card",
    style: {
      padding: 10,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "center",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(_SI.clock, {
    size: 18,
    style: {
      color: "#a855f7"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--text)"
    }
  }, "Ventana libre"))), /*#__PURE__*/React.createElement("div", {
    className: "hs",
    style: {
      padding: "8px 18px 4px",
      display: "flex",
      gap: 6,
      overflowX: "auto",
      flexShrink: 0
    }
  }, quickReplies.map((qr, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => send(qr),
    className: "chip",
    style: {
      whiteSpace: "nowrap",
      fontSize: 11.5,
      flexShrink: 0,
      fontWeight: 600
    }
  }, qr))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 18px 22px",
      display: "flex",
      gap: 8,
      flexShrink: 0,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "iconbtn",
    onClick: () => setShowAttach(s => !s),
    title: "Adjuntar",
    "aria-label": "Adjuntar",
    style: {
      width: 40,
      height: 40,
      background: showAttach ? "var(--accent-tint)" : "var(--surface-2)",
      color: showAttach ? "var(--accent)" : "var(--text-2)",
      flexShrink: 0,
      transitionProperty: "background-color, color",
      transitionDuration: "150ms"
    }
  }, /*#__PURE__*/React.createElement(_SI.plus, {
    size: 18
  })), /*#__PURE__*/React.createElement("input", {
    value: text,
    onChange: e => setText(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") send(text);
    },
    placeholder: "Escribe un mensaje...",
    style: {
      flex: 1,
      background: "var(--surface-2)",
      border: ".5px solid var(--hairline)",
      borderRadius: 22,
      padding: "10px 16px",
      fontSize: 14,
      color: "var(--text)",
      outline: "none",
      minWidth: 0
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => send(text),
    disabled: !text.trim(),
    style: {
      borderRadius: 99,
      width: 44,
      height: 44,
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      opacity: text.trim() ? 1 : 0.5,
      transitionProperty: "opacity, transform",
      transitionDuration: "150ms"
    }
  }, /*#__PURE__*/React.createElement(_SI.send, {
    size: 16
  })))));
}

// Lightweight "AI" auto-reply so the demo feels alive. Keeps it deterministic-ish
// per content type rather than fully random.
function pickAutoReply(text, attachment) {
  if (attachment?.kind === "freeSlot") return "🔥 Sí me sirve esa ventana, ahí nos vemos.";
  if (attachment?.kind === "classLocation") return "Va, llegando.";
  if (attachment?.kind === "schedule") return "Va, déjame revisar y te aviso.";
  const t = (text || "").toLowerCase();
  if (!t) return "👍";
  // Intent matches BEFORE the generic "?" fallback so "¿Estudiamos?" doesn't
  // get the boring "Déjame pensarlo".
  if (t.includes("estudi")) return "Va, ¿en la biblio o en cafetería?";
  if (t.includes("apuntes") || t.includes("notas")) return "Sí, te los paso al rato 👌";
  if (t.includes("hola") || t.includes("buenas") || t.includes("ey")) return "¡Hey! ¿Qué pasó?";
  if (t.includes("clase")) return "Sí voy a entrar, ¿tú?";
  if (t.includes("camino") || t.includes("llegando")) return "Te espero, ya casi 👍";
  if (t.includes("👍")) return "👌";
  if (t.includes("?")) return "Déjame pensarlo y te digo en un rato.";
  return "Bien pensado.";
}
function GroupsSection({
  notify,
  onSelectFriend
}) {
  const [groups] = React.useState(() => window.GroupStore.read());
  const [sel, setSel] = React.useState(null);
  const getFriend = id => window.FRIENDS.find(f => f.id === id);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, groups.map(g => {
    const subj = window.subj(g.sid);
    return /*#__PURE__*/React.createElement("button", {
      key: g.id,
      className: "card",
      onClick: () => setSel(g),
      style: {
        padding: 14,
        display: "flex",
        gap: 12,
        alignItems: "center",
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 44,
        borderRadius: 14,
        background: `linear-gradient(135deg,${g.color},${g.color}aa)`,
        color: "#fff",
        fontWeight: 700,
        fontSize: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 4px 12px ${g.color}33`
      }
    }, /*#__PURE__*/React.createElement(_SI.users, {
      size: 20
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("h5", {
      style: {
        fontSize: 14,
        fontWeight: 700
      }
    }, g.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)"
      }
    }, subj.short, " \xB7 ", g.members.length, " miembros")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex"
      }
    }, g.members.slice(0, 3).map((mid, i) => {
      const f = getFriend(mid);
      return f ? /*#__PURE__*/React.createElement("div", {
        key: mid,
        style: {
          marginLeft: i ? -8 : 0
        }
      }, /*#__PURE__*/React.createElement(_SA, {
        initials: f.initials,
        color: f.color,
        size: 24
      })) : null;
    })), /*#__PURE__*/React.createElement(_SI.chevR, {
      size: 14,
      style: {
        color: "var(--text-3)"
      }
    }));
  })), /*#__PURE__*/React.createElement(_SS, {
    open: !!sel,
    onClose: () => setSel(null),
    title: sel && sel.name || "Grupo"
  }, sel && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      display: "flex",
      gap: 12,
      alignItems: "center",
      background: "var(--accent-tint)",
      borderColor: "transparent"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: sel.color,
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(_SI.users, {
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 15,
      fontWeight: 800
    }
  }, sel.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-2)"
    }
  }, window.subj(sel.sid).short, " \xB7 Creado ", window.SocialHelpers.timeAgo(sel.created)))), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: -4
    }
  }, "MIEMBROS (", sel.members.length, ")"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, sel.members.map((mid, i) => {
    const f = getFriend(mid);
    if (!f) return null;
    const isLeader = sel.leader === mid;
    return /*#__PURE__*/React.createElement("button", {
      key: mid,
      onClick: () => {
        setSel(null);
        onSelectFriend && onSelectFriend(f);
      },
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        textAlign: "left",
        borderTop: i ? ".5px solid var(--hairline)" : "none"
      }
    }, /*#__PURE__*/React.createElement(_SA, {
      initials: f.initials,
      color: f.color,
      size: 36,
      online: f.online
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 600
      }
    }, f.name), isLeader && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "var(--accent)",
        marginLeft: 6
      }
    }, "\u2605 L\xEDder")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-3)"
      }
    }, f.career));
  })))));
}
function ContactCardSheet({
  open,
  onClose,
  notify
}) {
  // No hooks here, but keep guard after derived values for consistency
  const u = window.STUDENT;
  if (!open) return null;
  const slug = `${(u.handle || "@upi").replace("@", "")}-${String(u.group || "grupo").toLowerCase()}`;
  const link = `https://upi.plus/u/${slug}`;
  const Qr = window.QrPreview;
  const avgs = Object.values(window.SUBJECT_STATE).map(s => window.avg(s)).filter(v => v != null);
  const gpa = avgs.length ? (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(2) : u.gpa;
  const copyInfo = () => {
    const text = `${u.name}\n${u.handle} · ${u.career} · Sem ${u.semester}\n${u.email}\n${link}`;
    navigator.clipboard?.writeText(text);
    notify?.("Tarjeta copiada", "success");
  };
  const shareCard = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mi tarjeta UPI+",
          text: `${u.name} (${u.handle}) · ${u.career}`,
          url: link
        });
        notify?.("Tarjeta compartida", "success");
      } catch (err) {}
      return;
    }
    navigator.clipboard?.writeText(link);
    notify?.("Link copiado", "success");
  };
  return /*#__PURE__*/React.createElement(_SS, {
    open: open,
    onClose: onClose,
    title: "Mi tarjeta"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 22px 26px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      borderRadius: 22,
      background: "linear-gradient(135deg, var(--accent), #6366f1)",
      color: "#fff",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 20px 40px rgba(31,111,235,.28)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 200 200",
    style: {
      position: "absolute",
      inset: 0,
      opacity: 0.18,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "160",
    cy: "40",
    r: "60",
    stroke: "white",
    strokeWidth: "0.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "160",
    cy: "40",
    r: "38",
    stroke: "white",
    strokeWidth: "0.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "160",
    r: "44",
    stroke: "white",
    strokeWidth: "0.5",
    fill: "none"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: u.initials,
    color: "rgba(255,255,255,.22)",
    size: 62
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10.5,
      opacity: 0.75,
      letterSpacing: "0.08em",
      fontWeight: 700
    }
  }, "UPI+ \xB7 TARJETA"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      marginTop: 2,
      letterSpacing: "-0.02em"
    }
  }, u.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      opacity: 0.85,
      marginTop: 2
    }
  }, u.handle))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      marginTop: 14,
      fontSize: 11.5,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      opacity: 0.65,
      fontSize: 10,
      letterSpacing: "0.08em",
      fontWeight: 700
    }
  }, "CARRERA"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginTop: 2
    }
  }, u.career, " \xB7 Sem ", u.semester)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      opacity: 0.65,
      fontSize: 10,
      letterSpacing: "0.08em",
      fontWeight: 700
    }
  }, "GRUPO"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginTop: 2
    }
  }, u.group)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      opacity: 0.65,
      fontSize: 10,
      letterSpacing: "0.08em",
      fontWeight: 700
    }
  }, "GPA"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      marginTop: 2
    },
    className: "mono"
  }, gpa))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: 12,
      background: "rgba(255,255,255,.18)",
      borderRadius: 14,
      display: "flex",
      gap: 12,
      alignItems: "center",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 78,
      height: 78,
      padding: 6,
      background: "white",
      borderRadius: 10,
      flexShrink: 0
    }
  }, Qr ? /*#__PURE__*/React.createElement(Qr, {
    text: link,
    size: 21
  }) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10,
      opacity: 0.75,
      letterSpacing: "0.08em",
      fontWeight: 700
    }
  }, "ESCANEA PARA AGREGAR"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      marginTop: 3,
      wordBreak: "break-all"
    }
  }, link.replace("https://", "")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10.5,
      opacity: 0.7,
      marginTop: 4
    }
  }, u.email)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.4fr",
      gap: 8,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: copyInfo,
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement(_SI.copy, {
    size: 14
  }), " Copiar info"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: shareCard,
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement(_SI.share, {
    size: 14
  }), " Compartir tarjeta")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-3)",
      textAlign: "center",
      marginTop: 14,
      lineHeight: 1.5
    }
  }, "La tarjeta se genera al momento con tus datos actuales. Tu correo IPN nunca se publica sin tu permiso.")));
}
function ActivityFeedCard({
  onSelectFriend
}) {
  const [expanded, setExpanded] = React.useState(false);
  const items = React.useMemo(() => window.ActivityFeed.generate(), []);
  if (!items.length) return null;
  const shown = expanded ? items : items.slice(0, 3);
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 14,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(_SI.zap, {
    size: 14,
    style: {
      color: "var(--accent)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, "ACTIVIDAD RECIENTE")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setExpanded(!expanded),
    style: {
      fontSize: 11,
      color: "var(--accent)",
      fontWeight: 600,
      background: "none",
      border: "none",
      cursor: "pointer"
    }
  }, expanded ? "Menos" : "Ver más")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 15,
      top: 4,
      bottom: 4,
      width: 1.5,
      background: "var(--hairline)"
    }
  }), shown.map((item, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => onSelectFriend && onSelectFriend(item.friend),
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      padding: "6px 0",
      textAlign: "left",
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: item.friend.initials,
    color: item.friend.color,
    size: 30,
    online: item.friend.online
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, item.friend.name.split(" ")[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-3)"
    }
  }, item.type === "connect" ? " se conectó contigo" : item.type === "status" ? ` · ${item.text}` : " está en línea")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10,
      color: "var(--text-3)"
    }
  }, window.SocialHelpers.timeAgo(item.ts)))))));
}
function SocialScreenV2({
  onBack,
  sim,
  notify
}) {
  const [mode, setMode] = React.useState("people");
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(null);
  const [compareTarget, setCompareTarget] = React.useState(null);
  const [chatTarget, setChatTarget] = React.useState(null);
  const [cardOpen, setCardOpen] = React.useState(false);
  const [connectedIds, setConnectedIds] = React.useState(() => window.Connections.read());
  const [tagsTick, setTagsTick] = React.useState(0); // re-render after tag toggles
  const isConnected = id => connectedIds.includes(id);
  const searchRef = React.useRef(null);
  const bumpTagsTick = () => setTagsTick(n => n + 1);
  const currentClass = sim ? window.SCHED.find(c => c.day === sim.day && sim.hour >= c.s && sim.hour < c.e) : null;
  const spotlight = currentClass ? window.FRIENDS.filter(f => f.shared.includes(currentClass.sid)).slice(0, 4) : window.FRIENDS.filter(f => f.online).slice(0, 4);

  // eslint-disable-next-line no-unused-vars
  const _t = tagsTick; // ensure recompute
  const favIds = window.FriendNotesStore.allWithTag("fav");
  const isSubjView = filter === "subject";
  const filtered = window.FRIENDS.filter(f => {
    if (filter === "all") return true;
    if (filter === "now") return f.online;
    if (filter === "connected") return isConnected(f.id);
    if (filter === "career") return f.career === window.STUDENT.career;
    if (filter === "fav") return favIds.includes(f.id);
    if (filter === "subject") return true; // shown grouped below
    return true;
  }).filter(f => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${f.name} ${f.handle} ${f.career}`.toLowerCase().includes(q);
  });

  // Subject grouping
  const subjGroups = React.useMemo(() => {
    const map = {};
    filtered.forEach(f => f.shared.forEach(sid => {
      if (!map[sid]) map[sid] = [];
      if (!map[sid].find(x => x.id === f.id)) map[sid].push(f);
    }));
    return Object.entries(map).sort((a, b) => b[1].length - a[1].length);
  }, [filtered]);
  const [collapsed, setCollapsed] = React.useState({});
  const toggleCollapse = sid => setCollapsed(p => ({
    ...p,
    [sid]: !p[sid]
  }));
  const refreshConn = () => setConnectedIds(window.Connections.read());
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(_ST, {
    title: "Compa\xF1eros",
    subtitle: `${window.FRIENDS.length} contactos`,
    onBack: onBack,
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: () => setCardOpen(true),
      title: "Mi tarjeta"
    }, /*#__PURE__*/React.createElement(_SI.qr, {
      size: 18
    })), /*#__PURE__*/React.createElement("button", {
      className: "iconbtn",
      onClick: () => searchRef.current?.focus(),
      title: "Buscar"
    }, /*#__PURE__*/React.createElement(_SI.search, {
      size: 18
    })))
  }), /*#__PURE__*/React.createElement("div", {
    className: "screen-body hs screen-pad",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(_SSeg, {
    value: mode,
    onChange: setMode,
    options: [{
      id: "people",
      label: "Personas"
    }, {
      id: "chats",
      label: "Chats"
    }]
  })), mode === "people" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "hs scroll-row",
    style: {
      marginBottom: 12
    }
  }, [{
    id: "all",
    label: "Todos"
  }, {
    id: "fav",
    label: `⭐ Favoritos${favIds.length ? ` · ${favIds.length}` : ""}`
  }, {
    id: "now",
    label: "En línea"
  }, {
    id: "connected",
    label: `Conectados${connectedIds.length ? ` · ${connectedIds.length}` : ""}`
  }, {
    id: "career",
    label: window.STUDENT.career
  }, {
    id: "subject",
    label: "Por materia"
  }].map(opt => {
    const active = filter === opt.id;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.id,
      onClick: () => setFilter(opt.id),
      className: active ? "chip chip-accent" : "chip",
      style: {
        flexShrink: 0,
        fontSize: 12
      }
    }, opt.label);
  })), /*#__PURE__*/React.createElement("div", {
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
  }, /*#__PURE__*/React.createElement(_SI.search, {
    size: 16,
    stroke: 1.8,
    style: {
      color: "var(--text-3)"
    }
  }), /*#__PURE__*/React.createElement("input", {
    ref: searchRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Buscar compa\xF1ero...",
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
  }, /*#__PURE__*/React.createElement(_SI.x, {
    size: 14
  }))), /*#__PURE__*/React.createElement("button", {
    className: "card",
    onClick: () => spotlight[0] && setSelected(spotlight[0]),
    style: {
      width: "100%",
      padding: 14,
      marginBottom: 14,
      background: "var(--accent-tint)",
      borderColor: "transparent",
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(_SI.sparkle, {
    size: 14,
    stroke: 2.4,
    style: {
      color: "var(--accent)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, currentClass ? "EN CLASE CONTIGO AHORA" : "EN LÍNEA")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, spotlight.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      marginLeft: i ? -10 : 0
    }
  }, /*#__PURE__*/React.createElement(_SA, {
    initials: f.initials,
    color: f.color,
    size: 32,
    ring: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 8,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 700
    }
  }, spotlight.length, " compa\xF1eros"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-2)"
    }
  }, currentClass ? `${window.subj(currentClass.sid).short} · ${currentClass.room}, ${currentClass.bldg}` : "Disponibles para colaborar")))), /*#__PURE__*/React.createElement(ActivityFeedCard, {
    onSelectFriend: setSelected
  }), isSubjView ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow",
    style: {
      marginBottom: 6
    }
  }, "AGRUPADO POR MATERIA \xB7 ", subjGroups.length), subjGroups.map(([sid, friends]) => {
    const ss = window.subj(sid);
    const isCollapsed = !!collapsed[sid];
    return /*#__PURE__*/React.createElement("div", {
      key: sid,
      className: "card",
      style: {
        padding: 0,
        overflow: "hidden",
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => toggleCollapse(sid),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px",
        width: "100%",
        textAlign: "left",
        background: isCollapsed ? "transparent" : `${ss.color}0d`
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 28,
        borderRadius: 2,
        background: ss.color,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        color: "var(--text)",
        lineHeight: 1.2
      }
    }, ss.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11,
        color: "var(--text-3)",
        marginTop: 2
      }
    }, friends.length, " compa\xF1ero", friends.length === 1 ? "" : "s")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 800,
        color: ss.color,
        background: `${ss.color}1f`,
        padding: "3px 8px",
        borderRadius: 99
      }
    }, friends.length), isCollapsed ? /*#__PURE__*/React.createElement(_SI.chevR, {
      size: 14,
      style: {
        color: "var(--text-3)"
      }
    }) : /*#__PURE__*/React.createElement(_SI.chevD, {
      size: 14,
      style: {
        color: "var(--text-3)"
      }
    })), !isCollapsed && /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: ".5px solid var(--hairline)"
      }
    }, friends.map((f, i) => /*#__PURE__*/React.createElement("button", {
      key: f.id,
      onClick: () => setSelected(f),
      style: {
        width: "100%",
        display: "flex",
        gap: 10,
        alignItems: "center",
        padding: "10px 14px",
        textAlign: "left",
        borderTop: i ? ".5px solid var(--hairline)" : "none"
      }
    }, /*#__PURE__*/React.createElement(_SA, {
      initials: f.initials,
      color: f.color,
      size: 34,
      online: f.online
    }), /*#__PURE__*/React.createElement("div", {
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
    }, f.name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 10.5,
        color: "var(--text-3)",
        marginTop: 1
      }
    }, f.career, " \xB7 Sem ", f.sem, " \xB7 GPA ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, f.gpa.toFixed(1)))), isConnected(f.id) && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9.5,
        fontWeight: 800,
        color: "var(--success)",
        background: "rgba(22,163,74,.12)",
        padding: "2px 6px",
        borderRadius: 99
      }
    }, "Conectado"), /*#__PURE__*/React.createElement(_SI.chevR, {
      size: 13,
      style: {
        color: "var(--text-3)"
      }
    })))));
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, filtered.map(f => {
    const unread = window.ChatStore.unreadCount(f.id);
    const fTags = window.FriendNotesStore.getTags(f.id);
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      onClick: () => setSelected(f),
      className: "card",
      style: {
        padding: 12,
        display: "flex",
        gap: 12,
        alignItems: "center",
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement(_SA, {
      initials: f.initials,
      color: f.color,
      size: 44,
      online: f.online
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
        fontWeight: 600,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, f.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "var(--text-3)"
      }
    }, f.handle)), f.status ? /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--accent)",
        fontWeight: 500,
        marginTop: 1
      }
    }, "\uD83D\uDCAC ", f.status) : /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 11.5,
        color: "var(--text-3)"
      }
    }, f.career, " \xB7 Sem ", f.sem, " \xB7 GPA ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, f.gpa.toFixed(1))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 4,
        marginTop: 5,
        flexWrap: "wrap"
      }
    }, fTags.map(tid => {
      const tag = (window.FRIEND_TAGS || []).find(t => t.id === tid);
      return tag ? /*#__PURE__*/React.createElement("span", {
        key: tid,
        title: tag.label,
        style: {
          fontSize: 9.5,
          padding: "2px 6px",
          borderRadius: 99,
          background: `${tag.color}22`,
          color: tag.color,
          fontWeight: 800,
          letterSpacing: "0.02em"
        }
      }, tag.emoji, " ", tag.label) : null;
    }), f.shared.slice(0, 2).map(sid => {
      const ss = window.subj(sid);
      return /*#__PURE__*/React.createElement("span", {
        key: sid,
        style: {
          fontSize: 10,
          padding: "2px 6px",
          borderRadius: 6,
          background: `${ss.color}22`,
          color: ss.color,
          fontWeight: 700
        }
      }, ss.short);
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "btn btn-pill",
      style: {
        background: isConnected(f.id) ? "var(--success)" : "var(--accent-tint)",
        color: isConnected(f.id) ? "#fff" : "var(--accent)",
        border: 0,
        fontSize: 11
      }
    }, isConnected(f.id) ? "Conectado" : "Ver"), unread > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        background: "var(--accent-tint)",
        color: "var(--accent)",
        fontSize: 9.5,
        fontWeight: 800,
        padding: "2px 6px",
        borderRadius: 99
      }
    }, unread, " mensaje", unread === 1 ? "" : "s")));
  })), !isSubjView && filtered.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 28,
      textAlign: "center",
      marginTop: 8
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
  }, /*#__PURE__*/React.createElement(Icon.users, {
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
  }, "Sin compa\xF1eros que coincidan"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.5
    }
  }, "Ajusta los filtros o cambia la b\xFAsqueda.")), isSubjView && subjGroups.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 28,
      textAlign: "center",
      marginTop: 8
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
  }, "Sin materias en com\xFAn"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-3)",
      lineHeight: 1.5
    }
  }, "A\xFAn no compartes materia con nadie de tus contactos."))), mode === "chats" && (() => {
    const chatFriends = window.FRIENDS.filter(f => {
      const t = window.ChatStore.threadWith(f.id);
      return t.length > 0;
    }).sort((a, b) => {
      const la = window.ChatStore.lastMessage(a.id);
      const lb = window.ChatStore.lastMessage(b.id);
      return (lb ? lb.ts : 0) - (la ? la.ts : 0);
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, chatFriends.length === 0 && /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        padding: 18,
        textAlign: "center",
        color: "var(--text-3)"
      }
    }, "Sin conversaciones a\xFAn. Abre el perfil de alguien para chatear."), chatFriends.map(f => {
      const last = window.ChatStore.lastMessage(f.id);
      const unread = window.ChatStore.unreadCount(f.id);
      return /*#__PURE__*/React.createElement("button", {
        key: f.id,
        onClick: () => setChatTarget(f),
        className: "card",
        style: {
          padding: 12,
          display: "flex",
          gap: 12,
          alignItems: "center",
          textAlign: "left"
        }
      }, /*#__PURE__*/React.createElement(_SA, {
        initials: f.initials,
        color: f.color,
        size: 44,
        online: f.online
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline"
        }
      }, /*#__PURE__*/React.createElement("h5", {
        style: {
          fontSize: 14,
          fontWeight: unread ? 700 : 600
        }
      }, f.name), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: "var(--text-3)"
        }
      }, last ? window.SocialHelpers.timeAgo(last.ts) : "")), /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 12,
          color: unread ? "var(--text)" : "var(--text-3)",
          fontWeight: unread ? 600 : 400,
          marginTop: 2,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }
      }, last ? (last.from === 0 ? "Tú: " : "") + last.text : "")), unread > 0 && /*#__PURE__*/React.createElement("span", {
        style: {
          background: "var(--accent)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 700,
          width: 22,
          height: 22,
          borderRadius: 99,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }
      }, unread));
    }));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 24
    }
  })), /*#__PURE__*/React.createElement(EnhancedProfileSheet, {
    friend: selected,
    open: !!selected,
    onClose: () => {
      setSelected(null);
      refreshConn();
      bumpTagsTick();
    },
    notify: notify,
    onChat: f => setChatTarget(f),
    onCompare: f => setCompareTarget(f),
    onTagsChanged: bumpTagsTick,
    onSelectFriend: f => setTimeout(() => setSelected(f), 200)
  }), /*#__PURE__*/React.createElement(CompareSheet, {
    friend: compareTarget,
    open: !!compareTarget,
    onClose: () => setCompareTarget(null),
    sim: sim,
    notify: notify,
    onProposeStudy: (f, w) => {
      window.ChatStore.sendAttachment(f.id, {
        kind: "freeSlot",
        ...w,
        label: "PROPUESTA DE ESTUDIO",
        text: `¿Estudiamos ${w.day} ${w.s}–${w.e}?`
      });
      setCompareTarget(null);
      notify?.("Propuesta enviada", "success");
      setChatTarget(f);
    }
  }), /*#__PURE__*/React.createElement(ChatThread, {
    friend: chatTarget,
    open: !!chatTarget,
    onClose: () => setChatTarget(null),
    notify: notify
  }), /*#__PURE__*/React.createElement(ContactCardSheet, {
    open: cardOpen,
    onClose: () => setCardOpen(false),
    notify: notify
  }));
}

// Override the Social screen registration
window.Screens = window.Screens || {};
window.Screens.Social = SocialScreenV2;
})();
