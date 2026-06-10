// Generated from social-helpers.jsx. Do not edit directly.
(() => {
// social-helpers.jsx — persistence + utilities for Compañeros features

const CHAT_KEY = "horario_chat_v1";
const GROUPS_KEY = "horario_groups_v1";
window.ChatStore = {
  read() {
    try {
      const raw = localStorage.getItem(CHAT_KEY);
      const p = raw ? JSON.parse(raw) : null;
      return Array.isArray(p) ? p : [...(window.CHAT_SEED || [])];
    } catch (e) {
      return [...(window.CHAT_SEED || [])];
    }
  },
  write(msgs) {
    try {
      localStorage.setItem(CHAT_KEY, JSON.stringify(msgs));
    } catch (e) {}
  },
  send(toId, text, extras = {}) {
    const msgs = window.ChatStore.read();
    const message = {
      id: `m${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      from: 0,
      to: toId,
      text,
      ts: Date.now(),
      reactions: {},
      ...extras
    };
    msgs.push(message);
    window.ChatStore.write(msgs);
    window.BackendAPI?.sendChatMessage?.(toId, {
      text: message.text,
      attachment: message.attachment || null
    });
    return msgs;
  },
  sendAttachment(toId, attachment) {
    // attachment: { kind: "schedule" | "location" | "freeSlot", ... }
    return window.ChatStore.send(toId, attachment.text || "", {
      attachment
    });
  },
  threadWith(friendId) {
    return window.ChatStore.read().filter(m => m.from === friendId && m.to === 0 || m.from === 0 && m.to === friendId).sort((a, b) => a.ts - b.ts);
  },
  lastMessage(friendId) {
    const t = window.ChatStore.threadWith(friendId);
    return t.length ? t[t.length - 1] : null;
  },
  unreadCount(friendId) {
    return window.ChatStore.threadWith(friendId).filter(m => m.from === friendId && !m.read).length;
  },
  markRead(friendId) {
    const msgs = window.ChatStore.read();
    let changed = false;
    msgs.forEach(m => {
      if (m.from === friendId && m.to === 0 && !m.read) {
        m.read = Date.now();
        changed = true;
      }
    });
    if (changed) window.ChatStore.write(msgs);
    if (changed) window.BackendAPI?.markChatRead?.(friendId);
    return changed;
  },
  toggleReaction(messageId, emoji) {
    const msgs = window.ChatStore.read();
    const m = msgs.find(x => x.id === messageId);
    if (!m) return null;
    m.reactions = m.reactions || {};
    // From the user's perspective (id 0): if reaction exists from 0, remove. Else add.
    const current = m.reactions[emoji] || [];
    const meIdx = current.indexOf(0);
    if (meIdx >= 0) current.splice(meIdx, 1);else current.push(0);
    if (current.length === 0) delete m.reactions[emoji];else m.reactions[emoji] = current;
    window.ChatStore.write(msgs);
    window.BackendAPI?.updateChatMessage?.(messageId, {
      reactions: m.reactions
    });
    return m;
  }
};
window.GroupStore = {
  read() {
    try {
      const raw = localStorage.getItem(GROUPS_KEY);
      const p = raw ? JSON.parse(raw) : null;
      return Array.isArray(p) ? p : [...(window.STUDY_GROUPS || [])];
    } catch (e) {
      return [...(window.STUDY_GROUPS || [])];
    }
  },
  write(groups) {
    try {
      localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
    } catch (e) {}
  },
  create(name, sid, memberIds) {
    const groups = window.GroupStore.read();
    const s = window.subj(sid);
    const group = {
      id: `g${Date.now()}`,
      name,
      sid,
      color: s.color,
      members: memberIds,
      leader: 0,
      created: Date.now()
    };
    groups.push(group);
    window.GroupStore.write(groups);
    window.BackendAPI?.saveGroup?.(group);
    return groups;
  }
};

// Schedule comparison utilities
window.ScheduleCompare = {
  // Find free time slots both users share on a given day
  freeSlots(mySchedule, theirSchedule, day) {
    const hours = [];
    for (let h = 7; h < 22; h++) {
      const myBusy = mySchedule.some(c => c.day === day && h >= c.s && h < c.e);
      const theirBusy = theirSchedule.some(c => c.day === day && h >= c.s && h < c.e);
      if (!myBusy && !theirBusy) hours.push(h);
    }
    // Merge consecutive hours into ranges
    const ranges = [];
    let start = null;
    hours.forEach((h, i) => {
      if (start === null) start = h;
      if (i === hours.length - 1 || hours[i + 1] !== h + 1) {
        ranges.push({
          s: start,
          e: h + 1
        });
        start = null;
      }
    });
    return ranges;
  },
  // Get all free windows across all days
  allFreeWindows(friendId) {
    const friend = window.FRIENDS.find(f => f.id === friendId);
    if (!friend || !friend.schedule) return [];
    const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
    const results = [];
    days.forEach(day => {
      const slots = window.ScheduleCompare.freeSlots(window.SCHED, friend.schedule, day);
      slots.forEach(s => results.push({
        day,
        ...s
      }));
    });
    return results;
  },
  compatibility(friendId) {
    const friend = window.FRIENDS.find(f => f.id === friendId);
    if (!friend) return 0;
    const total = Object.keys(window.SUBJECTS).length;
    return Math.round(friend.shared.length / total * 100);
  }
};
window.SocialHelpers = {
  timeAgo(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "ahora";
    if (mins < 60) return `hace ${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `hace ${hrs}h`;
    return `hace ${Math.floor(hrs / 24)}d`;
  },
  fmtMessageTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString("es-MX", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  },
  // True if msgA and msgB are far enough apart (or on different days) to
  // warrant a date separator between them.
  needsSeparator(prevTs, nextTs) {
    if (!prevTs) return true;
    const a = new Date(prevTs);
    const b = new Date(nextTs);
    return a.toDateString() !== b.toDateString();
  },
  fmtDayLabel(ts) {
    const d = new Date(ts);
    const today = new Date();
    const ydy = new Date();
    ydy.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return "Hoy";
    if (d.toDateString() === ydy.toDateString()) return "Ayer";
    return d.toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "short"
    });
  },
  // "Other friends who share at least one subject with this friend AND with you."
  // For demo purposes, all FRIENDS are considered to be in your circle.
  mutualFriends(friendId) {
    const target = window.FRIENDS.find(f => f.id === friendId);
    if (!target) return [];
    const targetSubs = new Set(target.shared);
    return window.FRIENDS.filter(f => f.id !== friendId).filter(f => f.shared.some(s => targetSubs.has(s)));
  },
  // Find the longest contiguous free window across the week.
  bestStudyWindow(friendId) {
    const wins = window.ScheduleCompare.allFreeWindows(friendId);
    if (!wins.length) return null;
    return wins.slice().sort((a, b) => b.e - b.s - (a.e - a.s))[0];
  },
  // Total free hours per day (Mon-Fri).
  freeHoursByDay(friendId) {
    const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
    return days.map(day => {
      const wins = window.ScheduleCompare.freeSlots(window.SCHED, window.FRIENDS.find(f => f.id === friendId)?.schedule || [], day);
      const hours = wins.reduce((sum, w) => sum + (w.e - w.s), 0);
      return {
        day,
        hours,
        wins
      };
    });
  }
};

// Notes & tags per friend
const NOTES_KEY = "horario_friend_notes_v1";
const TAGS = [{
  id: "fav",
  emoji: "⭐",
  label: "Favorito",
  color: "#f59e0b"
}, {
  id: "team",
  emoji: "📚",
  label: "Equipo",
  color: "#0ea5e9"
}, {
  id: "tutor",
  emoji: "🎓",
  label: "Tutor",
  color: "#8b5cf6"
}, {
  id: "active",
  emoji: "🔥",
  label: "Activo",
  color: "#ef4444"
}];
window.FRIEND_TAGS = TAGS;
window.FriendNotesStore = {
  _read() {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },
  _write(data) {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(data));
    } catch (e) {}
  },
  getNote(friendId) {
    return (window.FriendNotesStore._read()[friendId] || {}).note || "";
  },
  setNote(friendId, note) {
    const data = window.FriendNotesStore._read();
    data[friendId] = data[friendId] || {};
    data[friendId].note = note;
    window.FriendNotesStore._write(data);
    window.BackendAPI?.saveFriendNote?.(friendId, data[friendId]);
  },
  getTags(friendId) {
    return (window.FriendNotesStore._read()[friendId] || {}).tags || [];
  },
  toggleTag(friendId, tagId) {
    const data = window.FriendNotesStore._read();
    data[friendId] = data[friendId] || {};
    data[friendId].tags = data[friendId].tags || [];
    const idx = data[friendId].tags.indexOf(tagId);
    if (idx >= 0) data[friendId].tags.splice(idx, 1);else data[friendId].tags.push(tagId);
    window.FriendNotesStore._write(data);
    window.BackendAPI?.saveFriendNote?.(friendId, data[friendId]);
    return data[friendId].tags;
  },
  hasFav(friendId) {
    return window.FriendNotesStore.getTags(friendId).includes("fav");
  },
  allWithTag(tagId) {
    const data = window.FriendNotesStore._read();
    return Object.entries(data).filter(([, v]) => (v.tags || []).includes(tagId)).map(([k]) => parseInt(k));
  }
};

// Activity feed generator — real timestamps where we have them, deterministic
// fallback (hash-based) where we don't, so cards don't flicker every render.
function _stableSeedTs(seed, baseMs) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h = (h ^ seed.charCodeAt(i)) >>> 0;
    h = h * 16777619 >>> 0;
  }
  // Deterministic 0..1
  const r = (h >>> 0) / 0xffffffff;
  return Date.now() - r * baseMs;
}
window.ActivityFeed = {
  generate() {
    const items = [];
    const conns = window.Connections.read();
    const meta = window.Connections.meta && window.Connections.meta() || {};

    // Real connection events (use stored ts)
    conns.forEach(id => {
      const f = window.FRIENDS.find(x => x.id === id);
      if (!f) return;
      const ts = meta[id] || _stableSeedTs(`conn-${id}`, 86400000 * 2);
      items.push({
        type: "connect",
        friend: f,
        ts,
        text: `aceptó tu conexión`,
        icon: "users",
        tone: "var(--accent)"
      });
    });

    // New tagged friends (from FriendNotesStore) — favoritos
    if (window.FriendNotesStore) {
      const favIds = window.FriendNotesStore.allWithTag("fav");
      favIds.forEach(id => {
        const f = window.FRIENDS.find(x => x.id === id);
        if (!f) return;
        items.push({
          type: "fav",
          friend: f,
          ts: _stableSeedTs(`fav-${id}`, 3600000 * 12),
          text: "marcado como favorito",
          icon: "star",
          tone: "#f59e0b"
        });
      });
    }

    // Status updates
    window.FRIENDS.filter(f => f.status).forEach(f => {
      items.push({
        type: "status",
        friend: f,
        text: f.status,
        icon: "message",
        tone: "var(--text-2)",
        ts: f.lastSeen || _stableSeedTs(`status-${f.id}`, 3600000 * 2)
      });
    });

    // Online events (deterministic)
    window.FRIENDS.filter(f => f.online).slice(0, 4).forEach(f => {
      items.push({
        type: "online",
        friend: f,
        text: "está en línea",
        icon: "zap",
        tone: "var(--success)",
        ts: _stableSeedTs(`online-${f.id}`, 1800000)
      });
    });

    // Deduplicate per friend keeping most recent
    const byFriend = {};
    items.forEach(it => {
      const key = `${it.type}-${it.friend.id}`;
      if (!byFriend[key] || byFriend[key].ts < it.ts) byFriend[key] = it;
    });
    return Object.values(byFriend).sort((a, b) => b.ts - a.ts).slice(0, 6);
  }
};
})();
