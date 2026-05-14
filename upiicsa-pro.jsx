import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  MapPin, User, Search, BookOpen, X, ChevronDown,
  CheckCircle, Circle, Trash2, FileText, Save, ExternalLink,
  Calculator, TrendingUp, ChevronRight, Coffee, Settings,
  Palette, Check, LayoutGrid, List, ArrowRight, CalendarDays,
  CheckSquare, Terminal, Play, RotateCcw,
  Skull, Shield, Briefcase, Eraser, LogOut,
  Lock, Mail, Camera, Plus, Star, BarChart2, Home,
  ClipboardList, GraduationCap, Clock, Filter, SortAsc, ChevronUp, AlertCircle, ChevronLeft, Bell, Award,
  Users, UserPlus, MessageCircle, Globe, BookMarked, Flame,
  SlidersHorizontal, Download, Info,
  Edit2, Eye, Copy, Tag, Bold, Italic, Link, Minus
} from "lucide-react";

// ─── THEMES — Discord Premium + extras ────────────────────────────────────────
const THEMES = {

  // ─── OSCUROS (6) ─────────────────────────────────────────────────────────

  discord:{
    name:"Discord",desc:"El clásico. Famoso por algo.",
    accent:"#5865f2",
    prev:"linear-gradient(135deg,#1e1f22 0%,#2b2d31 50%,#5865f2 100%)",
    C:{bg:"#313338",panel:"rgba(43,45,49,.98)",elev:"rgba(30,31,34,.98)",bdr:"rgba(255,255,255,.06)",
       acc:"#5865f2",atext:"#ffffff",tm:"#dbdee1",td:"#80848e",
       inp:"rgba(30,31,34,.95)",b1:"#5865f218",b2:"#5865f20c",b3:"#5865f208",noise:".018",dark:true}
  },

  onyx:{
    name:"Onyx",desc:"AMOLED puro. Máximo contraste.",
    accent:"#7c3aed",
    prev:"linear-gradient(135deg,#000000 0%,#0d0d10 50%,#7c3aed 100%)",
    C:{bg:"#0d0d10",panel:"rgba(18,18,22,.99)",elev:"rgba(12,12,15,.99)",bdr:"rgba(255,255,255,.07)",
       acc:"#7c3aed",atext:"#ffffff",tm:"#f0f0f4",td:"#5a5a6a",
       inp:"rgba(8,8,11,.95)",b1:"#7c3aed18",b2:"#7c3aed0c",b3:"#7c3aed08",noise:".012",dark:true}
  },

  midnight:{
    name:"Midnight",desc:"Azul marino. Foco total.",
    accent:"#00b0f4",
    prev:"linear-gradient(135deg,#0f1923 0%,#1a2535 50%,#00b0f4 100%)",
    C:{bg:"#131d2b",panel:"rgba(18,27,40,.98)",elev:"rgba(11,18,28,.98)",bdr:"rgba(255,255,255,.07)",
       acc:"#00b0f4",atext:"#001825",tm:"#c8dff0",td:"#445a70",
       inp:"rgba(9,14,22,.95)",b1:"#00b0f418",b2:"#00b0f40c",b3:"#00b0f408",noise:".02",dark:true}
  },

  crimson:{
    name:"Crimson",desc:"Rojo intenso. Energía máxima.",
    accent:"#ed4245",
    prev:"linear-gradient(135deg,#1a0f11 0%,#221417 50%,#ed4245 100%)",
    C:{bg:"#1a0f11",panel:"rgba(28,16,18,.98)",elev:"rgba(20,11,13,.98)",bdr:"rgba(255,255,255,.06)",
       acc:"#ed4245",atext:"#ffffff",tm:"#f0d8da",td:"#7a5055",
       inp:"rgba(14,8,9,.95)",b1:"#ed424518",b2:"#ed42450c",b3:"#ed424508",noise:".02",dark:true}
  },

  neon:{
    name:"Neon",desc:"Cyberpunk. Verde sobre negro.",
    accent:"#00ff94",
    prev:"linear-gradient(135deg,#010d07 0%,#031409 50%,#00ff94 100%)",
    C:{bg:"#030f08",panel:"rgba(6,20,12,.98)",elev:"rgba(3,13,7,.98)",bdr:"rgba(0,255,148,.1)",
       acc:"#00ff94",atext:"#001a0d",tm:"#b0ffd8",td:"#2a7a50",
       inp:"rgba(2,9,5,.95)",b1:"#00ff9418",b2:"#00ff940c",b3:"#00ff9408",noise:".012",dark:true}
  },

  galaxy:{
    name:"Galaxy",desc:"Espacio profundo. Nitro vibes.",
    accent:"#c084fc",
    prev:"linear-gradient(135deg,#06041a 0%,#0e0a2e 40%,#c084fc 75%,#38bdf8 100%)",
    C:{bg:"#06041a",panel:"rgba(12,9,32,.98)",elev:"rgba(7,5,22,.98)",bdr:"rgba(192,132,252,.1)",
       acc:"#c084fc",atext:"#1a0030",tm:"#e8d8ff",td:"#6040a0",
       inp:"rgba(4,3,14,.95)",b1:"#c084fc18",b2:"#c084fc0c",b3:"#c084fc08",noise:".015",dark:true}
  },

  // ─── CLAROS (3) ──────────────────────────────────────────────────────────

  blizzard:{
    name:"Blizzard",desc:"Discord claro oficial.",
    accent:"#5865f2",
    prev:"linear-gradient(135deg,#e3e5e8 0%,#f2f3f5 50%,#5865f2 100%)",
    C:{bg:"#f2f3f5",panel:"rgba(255,255,255,.97)",elev:"rgba(242,243,245,.97)",bdr:"rgba(0,0,0,.09)",
       acc:"#5865f2",atext:"#ffffff",tm:"#2e3338",td:"#747f8d",
       inp:"rgba(228,230,232,.95)",b1:"#5865f215",b2:"#5865f20a",b3:"#5865f207",noise:".004",dark:false}
  },

  paper:{
    name:"Paper",desc:"Papel limpio. Para leer horas.",
    accent:"#0891b2",
    prev:"linear-gradient(135deg,#dceef3 0%,#f5f9fa 50%,#0891b2 100%)",
    C:{bg:"#f5f9fa",panel:"rgba(255,255,255,.97)",elev:"rgba(232,240,244,.97)",bdr:"rgba(0,0,0,.07)",
       acc:"#0891b2",atext:"#ffffff",tm:"#0c2a33",td:"#557080",
       inp:"rgba(220,232,238,.95)",b1:"#0891b215",b2:"#0891b20a",b3:"#0891b207",noise:".003",dark:false}
  },

  mint:{
    name:"Mint",desc:"Verde fresco. Productividad zen.",
    accent:"#059669",
    prev:"linear-gradient(135deg,#c8ead6 0%,#f0faf4 50%,#059669 100%)",
    C:{bg:"#f0faf4",panel:"rgba(255,255,255,.97)",elev:"rgba(220,244,230,.97)",bdr:"rgba(0,0,0,.07)",
       acc:"#059669",atext:"#ffffff",tm:"#052e1c",td:"#2d6a4a",
       inp:"rgba(208,238,220,.95)",b1:"#05966915",b2:"#0596690a",b3:"#05966907",noise:".003",dark:false}
  },

};

const RINGS = [
  {id:"pink",    a:"#ec4899",b:"#9333ea", tw:"from-pink-500 to-purple-600"},
  {id:"fire",    a:"#fbbf24",b:"#ef4444", tw:"from-yellow-400 to-red-500"},
  {id:"cyber",   a:"#34d399",b:"#06b6d4", tw:"from-emerald-400 to-cyan-500"},
  {id:"ocean",   a:"#60a5fa",b:"#6366f1", tw:"from-blue-400 to-indigo-500"},
  {id:"rose",    a:"#f43f5e",b:"#fb7185", tw:"from-rose-500 to-pink-400"},
  {id:"violet",  a:"#a855f7",b:"#ec4899", tw:"from-violet-500 to-fuchsia-500"},
  {id:"gold",    a:"#f59e0b",b:"#fde68a", tw:"from-amber-500 to-yellow-300"},
  {id:"aurora",  a:"#818cf8",b:"#34d399", tw:"from-indigo-400 to-emerald-400"},
  {id:"sunset",  a:"#f97316",b:"#fbbf24", tw:"from-orange-500 to-amber-400"},
  {id:"mono",    a:"#e4e4e7",b:"#71717a", tw:"from-zinc-300 to-zinc-500"},
];
// Compat helper
const RING_GRADS = RINGS.map(r=>r.tw);
const getRingGrad = ring => RINGS.find(r=>r.tw===ring||r.id===ring)||RINGS[0];

// ─── SUBJECT COLOR PALETTE ────────────────────────────────────────────────────
const SUBJ_COLORS = {
  bases:       {grad:"from-violet-500 to-purple-700",  solid:"#7c3aed", light:"rgba(124,58,237,.15)"},
  metodologia: {grad:"from-sky-400 to-blue-600",       solid:"#0ea5e9", light:"rgba(14,165,233,.15)"},
  conta:       {grad:"from-amber-400 to-orange-600",   solid:"#f59e0b", light:"rgba(245,158,11,.15)"},
  comunicaciones:{grad:"from-emerald-400 to-teal-600", solid:"#10b981", light:"rgba(16,185,129,.15)"},
  modelos:     {grad:"from-red-400 to-rose-600",       solid:"#ef4444", light:"rgba(239,68,68,.15)"},
  estadistica: {grad:"from-fuchsia-400 to-pink-600",   solid:"#e879f9", light:"rgba(232,121,249,.15)"},
  probabilidad:{grad:"from-cyan-400 to-indigo-600",    solid:"#6366f1", light:"rgba(99,102,241,.15)"},
  teoria:      {grad:"from-lime-400 to-green-600",     solid:"#84cc16", light:"rgba(132,204,22,.15)"},
  construccion:{grad:"from-orange-400 to-red-600",     solid:"#f97316", light:"rgba(249,115,22,.15)"},
};
const getSubjColor = sid => SUBJ_COLORS[sid] || {grad:"from-gray-500 to-gray-700",solid:"#6b7280",light:"rgba(107,114,128,.15)"};

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css = C => `
@viewport{width:device-width;}
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700;9..40,900&family=DM+Mono:wght@400;500&display=swap');

/* ── VARIABLES ── */
:root{
  --bg:${C.bg}; --panel:${C.panel}; --elev:${C.elev||C.panel}; --bdr:${C.bdr};
  --acc:${C.acc}; --at:${C.atext}; --tm:${C.tm}; --td:${C.td};
  --inp-bg:${C.inp||( C.dark===false?'rgba(228,230,232,.9)':'rgba(30,31,34,.9)')};
  --inp-focus:${C.dark===false?'rgba(255,255,255,.97)':'rgba(24,25,28,.97)'};
  --pbar-bg:${C.dark===false?'rgba(0,0,0,.1)':'rgba(255,255,255,.08)'};
  --acc-glow:${C.acc}22;
  --card-bg:${C.elev||C.panel};
  --shadow:${C.dark===false?'0 1px 6px rgba(0,0,0,.1),0 4px 16px rgba(0,0,0,.07)':'0 1px 3px rgba(0,0,0,.5)'};
  --shadow-md:${C.dark===false?'0 4px 20px rgba(0,0,0,.12)':'0 8px 32px rgba(0,0,0,.6)'};
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--tm);-webkit-font-smoothing:antialiased;}
.mono{font-family:'DM Mono',monospace;}

/* ── NOISE OVERLAY ── */
.noise{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:${C.noise};mix-blend-mode:${C.dark===false?"multiply":"screen"};
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}

/* ── GLASS CARD ── */
.g{background:var(--panel);backdrop-filter:blur(8px);
  -webkit-backdrop-filter:blur(8px);
  border:1px solid var(--bdr);
  box-shadow:var(--shadow);}

/* ── SCROLLBAR HIDE ── */
.hs::-webkit-scrollbar{display:none;}.hs{-ms-overflow-style:none;scrollbar-width:none;}

/* ── HOVER CARD ── */
.ch{transition:transform .18s cubic-bezier(.16,1,.3,1),box-shadow .18s ease,border-color .18s ease,background .18s ease;cursor:pointer;}
.ch:hover{transform:translateY(-2px);border-color:var(--acc)!important;background:var(--elev)!important;
  box-shadow:${C.dark===false?"0 4px 16px rgba(0,0,0,.1)":"0 8px 24px rgba(0,0,0,.5)"},0 0 0 1px var(--acc)40;}

/* ── PROGRESS BAR ── */
.pbar{height:3px;border-radius:9999px;overflow:hidden;background:var(--pbar-bg);}
.pfill{height:100%;border-radius:9999px;background:var(--acc);transition:width .65s cubic-bezier(.25,.8,.25,1);box-shadow:0 0 8px var(--acc);}

/* ── INPUTS ── */
.inp{background:var(--inp-bg);border:1px solid var(--bdr);color:var(--tm);
  font-family:'DM Sans',sans-serif;font-size:.875rem;
  transition:border-color .2s,box-shadow .2s,background .2s;outline:none;
  border-radius:.75rem;padding:.58rem .875rem;width:100%;}
.inp::placeholder{color:var(--td);opacity:.55;}
.inp:focus{background:var(--inp-focus);border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-glow);}
.sel{appearance:none;
  background-image:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(100,100,110,.55)' stroke-width='2.5'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat:no-repeat;background-position:right .7rem center;background-size:1em;padding-right:2.1rem!important;}

/* ── ACCENT UTILS ── */
.acc-bg{background:var(--acc);color:var(--at);}
.acc-c{color:var(--acc);}

/* ── ANIMATED BLOBS ── */
@keyframes blobA{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(40px,-30px) scale(1.08)}66%{transform:translate(-20px,50px) scale(.94)}}
@keyframes blobB{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-50px,30px) scale(1.05)}66%{transform:translate(30px,-40px) scale(.96)}}
@keyframes blobC{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(25px,20px) scale(1.06)}}
.blob-a{animation:blobA 18s ease-in-out infinite;}
.blob-b{animation:blobB 22s ease-in-out infinite;}
.blob-c{animation:blobC 14s ease-in-out infinite;}

/* ── UI ANIMATIONS ── */
@keyframes fu{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} .fu{animation:fu .3s cubic-bezier(.16,1,.3,1) forwards;}
@keyframes flt{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}} .flt{animation:flt 7s ease-in-out infinite;}

@keyframes sp{0%{opacity:0;transform:scale(.75)}70%{transform:scale(1.05)}100%{opacity:1;transform:scale(1)}} .sp{animation:sp .38s cubic-bezier(.16,1,.3,1) forwards;}
@keyframes tin{from{opacity:0;transform:translateX(110%)}to{opacity:1;transform:translateX(0)}} .tin{animation:tin .28s cubic-bezier(.16,1,.3,1) forwards;}
@keyframes tout{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(110%)}} .tout{animation:tout .25s ease-in forwards;}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}} .pulse{animation:pulse 2s ease-in-out infinite;}
@keyframes conf{0%{opacity:1;transform:translateY(0) rotate(0deg) scale(1)}100%{opacity:0;transform:translateY(-80px) rotate(360deg) scale(.4)}}
@keyframes slideUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}} .su{animation:slideUp .22s ease forwards;}
@keyframes slideSheet{from{opacity:0;transform:translateY(48px)}to{opacity:1;transform:translateY(0)}} .sheet{animation:slideSheet .38s cubic-bezier(.16,1,.3,1) forwards;}

/* ── DAY PILLS ── */
@keyframes pillSelect{0%{box-shadow:0 0 0 0 var(--acc)}30%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
@keyframes pillTextPop{0%{transform:scale(.9)}60%{transform:scale(1.06)}100%{transform:scale(1)}}
.day-pill{cursor:pointer;border:none;text-align:center;position:relative;overflow:hidden;
  transition:background .28s cubic-bezier(.16,1,.3,1),border-color .28s,box-shadow .28s;transform:none!important;}
.day-pill:hover{box-shadow:0 0 0 1.5px var(--acc)!important;}
.day-pill-active{animation:pillSelect .45s cubic-bezier(.16,1,.3,1);}
.day-pill-active .pill-date{animation:pillTextPop .32s cubic-bezier(.16,1,.3,1);}

/* ── NAVBAR BTNS ── */
.nb-btn{display:flex;align-items:center;justify-content:center;cursor:pointer;border:none;transition:all .18s cubic-bezier(.16,1,.3,1);}
.nb-btn:hover{transform:scale(1.1);}

/* ── BOTTOM NAV ── */
.bnav-item{display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;border:none;transition:all .25s cubic-bezier(.16,1,.3,1);position:relative;}
.bnav-item:active{transform:scale(.93);}

/* ─────────── MOBILE RESPONSIVE ─────────── */
@media(max-width:640px){
  /* Hide desktop nav pills, show mobile clock */
  .nav-left,.nav-center{display:none!important;}
  .mobile-clock{display:flex!important;}
  .nb-right-labels,.dev-label{display:none!important;}
  /* Content */
  .main-content{padding:72px 10px 12px!important;}
  .stats-row{grid-template-columns:repeat(2,1fr)!important;}
  .home-grid{grid-template-columns:1fr!important;}
  /* Week pills horizontal scroll */
  .week-pills-grid{gap:4px!important;}
  .week-pills-grid .day-pill{padding:9px 4px 8px!important;border-radius:12px!important;}
  .week-pills-grid .day-pill .pill-date{font-size:1.5rem!important;}
  .subj-grid{grid-template-columns:1fr!important;}
  .kanban-wrap{overflow-x:auto!important;grid-template-columns:minmax(240px,80vw) minmax(240px,80vw) minmax(240px,80vw)!important;padding-bottom:8px;}
  .note-toc{display:none!important;}
  .cal-layout{grid-template-columns:1fr!important;}
  .cal-day-panel{border-top:1px solid var(--bdr);min-height:auto!important;}
  .modal-inner{width:calc(100vw - 16px)!important;max-width:100%!important;border-radius:22px 22px 16px 16px!important;}
  .sched-form-grid{grid-template-columns:1fr!important;}
  .sched-form-grid .span2{grid-column:span 1!important;}
  .agenda-card-time{flex-wrap:wrap!important;}
  .task-filters{flex-wrap:nowrap!important;overflow-x:auto!important;}
  .bnav-item{padding:8px 5px 7px!important;}
}
@media(max-width:400px){
  .week-pills-grid{gap:3px!important;}
  .week-pills-grid .day-pill .pill-date{font-size:1.2rem!important;}
  .main-content{padding:70px 8px 10px!important;}
}
@media(min-width:641px) and (max-width:900px){
  .nav-center{display:none!important;}
}
.bnav-item,.day-pill{touch-action:manipulation;-webkit-tap-highlight-color:transparent;}
button{-webkit-tap-highlight-color:transparent;}
@keyframes gradShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
/* ─── PREMIUM BACKGROUND SYSTEM ─────────────────────────────────────── */
@keyframes orbFloat1{0%{transform:translate(0px,0px) scale(1)}15%{transform:translate(38px,-55px) scale(1.06)}35%{transform:translate(-28px,-18px) scale(0.93)}55%{transform:translate(62px,32px) scale(1.09)}78%{transform:translate(-22px,48px) scale(0.96)}100%{transform:translate(0px,0px) scale(1)}}
@keyframes orbFloat2{0%{transform:translate(0px,0px) scale(1)}20%{transform:translate(-52px,40px) scale(0.94)}42%{transform:translate(30px,60px) scale(1.07)}62%{transform:translate(-40px,-35px) scale(0.97)}82%{transform:translate(55px,-25px) scale(1.05)}100%{transform:translate(0px,0px) scale(1)}}
@keyframes orbFloat3{0%{transform:translate(0px,0px) scale(1)}25%{transform:translate(45px,28px) scale(1.04)}50%{transform:translate(-35px,55px) scale(0.92)}75%{transform:translate(20px,-42px) scale(1.08)}100%{transform:translate(0px,0px) scale(1)}}
@keyframes meshShift{0%,100%{background-position:0% 50%}33%{background-position:100% 30%}66%{background-position:50% 100%}}
@keyframes ringRot1{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes ringRot2{0%{transform:rotate(0deg)}100%{transform:rotate(-360deg)}}
@keyframes ringPulse{0%,100%{opacity:0.07;transform:scale(1)}50%{opacity:0.17;transform:scale(1.04)}}
@keyframes ringPulse2{0%,100%{opacity:0.05;transform:scale(1)}50%{opacity:0.12;transform:scale(1.06)}}
@keyframes driftA{0%,100%{transform:translate(0px,0px);opacity:0.25}50%{transform:translate(8px,-14px);opacity:0.85}}
@keyframes driftB{0%,100%{transform:translate(0px,0px);opacity:0.18}50%{transform:translate(-11px,9px);opacity:0.75}}
@keyframes driftC{0%,100%{transform:translate(0px,0px);opacity:0.3}50%{transform:translate(6px,12px);opacity:0.9}}
@keyframes shardFloat1{0%,100%{transform:translateY(0px) rotate(0deg) scale(1);opacity:0.15}50%{transform:translateY(-22px) rotate(18deg) scale(1.06);opacity:0.28}}
@keyframes shardFloat2{0%,100%{transform:translateY(0px) rotate(0deg) scale(1);opacity:0.1}50%{transform:translateY(-18px) rotate(-14deg) scale(0.94);opacity:0.22}}
@keyframes shardFloat3{0%,100%{transform:translateY(0px) rotate(0deg) scale(1);opacity:0.12}50%{transform:translateY(-28px) rotate(22deg) scale(1.08);opacity:0.25}}
@keyframes rayPulse{0%,100%{opacity:0.04}50%{opacity:0.1}}
@keyframes constellLine{0%,100%{opacity:0.05}50%{opacity:0.18}}
@keyframes starFade{0%,100%{opacity:0.18}50%{opacity:0.9}}
@keyframes starTwinkle{0%,100%{opacity:0.12;transform:scale(1)}50%{opacity:0.95;transform:scale(1.6)}}

/* ── SAKURA premium ── */
@keyframes petalFall{
  0%  {transform:translateY(-8vh) translateX(0px)   rotate(0deg)   scale(1);   opacity:0}
  5%  {opacity:1}
  92% {opacity:.8}
  100%{transform:translateY(108vh) translateX(80px) rotate(900deg) scale(.6); opacity:0}
}
@keyframes petalDrift{
  0%  {transform:translateY(-8vh) translateX(0px)   rotate(0deg)   scale(.9);  opacity:0}
  5%  {opacity:1}
  50% {transform:translateY(50vh)  translateX(-60px) rotate(360deg) scale(1.1)}
  100%{transform:translateY(108vh) translateX(-20px) rotate(720deg) scale(.5); opacity:0}
}
@keyframes petalSway{
  0%  {transform:translateY(-8vh) translateX(20px)  rotate(180deg) scale(.8);  opacity:0}
  5%  {opacity:.9}
  100%{transform:translateY(108vh) translateX(100px) rotate(1080deg) scale(.4);opacity:0}
}
@keyframes mistFloat{
  0%,100%{transform:translateX(0) scale(1);opacity:.18}
  33%{transform:translateX(-30px) scale(1.05);opacity:.25}
  66%{transform:translateX(20px)  scale(.96); opacity:.15}
}
@keyframes mistFloat2{
  0%,100%{transform:translateX(0) scale(1);opacity:.12}
  33%{transform:translateX(40px)  scale(1.08);opacity:.2}
  66%{transform:translateX(-25px) scale(.94);opacity:.1}
}
@keyframes coreGlow{
  0%,100%{opacity:.3;transform:scale(1)}
  50%{opacity:.55;transform:scale(1.06)}
}

/* ── AURORA premium ── */
@keyframes auroraBand1{
  0%  {background-position:0%   30%;opacity:.7}
  25% {background-position:80%  60%;opacity:1}
  50% {background-position:100% 20%;opacity:.6}
  75% {background-position:30%  80%;opacity:.9}
  100%{background-position:0%   30%;opacity:.7}
}
@keyframes auroraBand2{
  0%  {background-position:100% 50%;opacity:.5}
  33% {background-position:20%  10%;opacity:.8}
  66% {background-position:70%  90%;opacity:.4}
  100%{background-position:100% 50%;opacity:.5}
}
@keyframes auroraBand3{
  0%  {background-position:50% 0%;  opacity:.6}
  50% {background-position:50% 100%;opacity:1}
  100%{background-position:50% 0%;  opacity:.6}
}
@keyframes auroraWave{
  0%,100%{transform:scaleX(1)   scaleY(1)   translateY(0)}
  33%{transform:scaleX(1.08) scaleY(1.12) translateY(-15px)}
  66%{transform:scaleX(.94)  scaleY(.96)  translateY(8px)}
}
@keyframes shootingStar{
  0%  {transform:translateX(0)    translateY(0)    opacity:0;width:2px}
  5%  {opacity:1}
  100%{transform:translateX(300px) translateY(120px) opacity:0;width:80px}
}

/* ── SYNTHWAVE premium ── */
@keyframes synthSunStripe{
  0%,100%{opacity:.6}
  50%{opacity:.9}
}
@keyframes scanline{
  0%{transform:translateY(-100%)}
  100%{transform:translateY(100vh)}
}
@keyframes synthGlitch{
  0%,95%,100%{transform:translateX(0);opacity:1}
  96%{transform:translateX(-3px);opacity:.9}
  97%{transform:translateX(4px); opacity:.85}
  98%{transform:translateX(-2px);opacity:.95}
}
@keyframes synthHorizonPulse{
  0%,100%{box-shadow:0 0 30px 6px rgba(240,0,255,.5),0 0 60px 12px rgba(0,255,255,.25)}
  50%{box-shadow:0 0 50px 12px rgba(240,0,255,.8),0 0 100px 24px rgba(0,255,255,.4)}
}
@keyframes holoPulse{0%,100%{filter:hue-rotate(0deg) brightness(1)}50%{filter:hue-rotate(20deg) brightness(1.08)}}
/* Week pills fill row */
.week-pills-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;}
/* Animated theme glow */
.theme-animated .g{border-color:transparent!important;animation:holoPulse 4s ease-in-out infinite;}
`;

// ─── SCHEDULE DATA ────────────────────────────────────────────────────────────
const INIT_SCHED = [
  {id:"x1",sid:"bases",        day:"Lunes",    s:11,e:13,name:"Diseño de Bases de Datos",       prof:"Martinez Vazquez Gustavo",     room:"215",       bldg:"CI",grp:"4CM43"},
  {id:"l1",sid:"metodologia",  day:"Lunes",    s:13,e:14,name:"Metodología de la Investigación",prof:"Del Castillo Neumann Enrique", room:"3",         bldg:"CB",grp:"2CM21"},
  {id:"l2",sid:"conta",        day:"Lunes",    s:17,e:18,name:"Contabilidad y Costos",          prof:"Gonsen Huerta Ricardo",        room:"304",       bldg:"CS",grp:"4CV40"},
  {id:"l3",sid:"comunicaciones",day:"Lunes",   s:18,e:20,name:"Comunicación de Datos",          prof:"Chavez Perez Jose Luis",       room:"Sala Redes",bldg:"CI",grp:"4CV41"},
  {id:"m1",sid:"modelos",      day:"Martes",   s:14,e:16,name:"Modelos Determinísticos",        prof:"Escamilla Garcia Pablo",       room:"306",       bldg:"CI",grp:"4CV40"},
  {id:"m2",sid:"estadistica",  day:"Martes",   s:18,e:20,name:"Estadística",                   prof:"Aguilar Perez Enrique",        room:"111",       bldg:"CB",grp:"4CV40"},
  {id:"m3",sid:"probabilidad", day:"Martes",   s:20,e:22,name:"Probabilidad",                  prof:"Ramirez Barbosa Erika",        room:"304",       bldg:"CB",grp:"3TV30"},
  {id:"x2",sid:"modelos",      day:"Miércoles",s:14,e:16,name:"Modelos Determinísticos",        prof:"Escamilla Garcia Pablo",       room:"306",       bldg:"CI",grp:"4CV40"},
  {id:"x3",sid:"teoria",       day:"Miércoles",s:16,e:18,name:"Teoría de Comp. y Compiladores", prof:"Mortera Zenteno Carlos",       room:"201",       bldg:"CI",grp:"4CV41"},
  {id:"x4",sid:"construccion", day:"Miércoles",s:20,e:21,name:"Construcción de Software",       prof:"Cruz Martinez Ramon",          room:"Sala SUN",  bldg:"CI",grp:"4CV40"},
  {id:"j1",sid:"conta",        day:"Jueves",   s:16,e:18,name:"Contabilidad y Costos",          prof:"Gonsen Huerta Ricardo",        room:"304",       bldg:"CS",grp:"4CV40"},
  {id:"j2",sid:"comunicaciones",day:"Jueves",  s:18,e:20,name:"Comunicación de Datos",          prof:"Chavez Perez Jose Luis",       room:"Sala Prog.",bldg:"CI",grp:"4CV41"},
  {id:"j3",sid:"construccion", day:"Jueves",   s:20,e:22,name:"Construcción de Software",       prof:"Cruz Martinez Ramon",          room:"115-A",     bldg:"CI",grp:"4CV40"},
  {id:"v1",sid:"bases",        day:"Viernes",  s:11,e:13,name:"Diseño de Bases de Datos",       prof:"Martinez Vazquez Gustavo",     room:"Sala Pon.", bldg:"CI",grp:"4CM43"},
  {id:"v2",sid:"metodologia",  day:"Viernes",  s:13,e:15,name:"Metodología de la Investigación",prof:"Del Castillo Neumann Enrique", room:"2",         bldg:"CB",grp:"2CM21"},
  {id:"v3",sid:"teoria",       day:"Viernes",  s:16,e:18,name:"Teoría de Comp. y Compiladores", prof:"Mortera Zenteno Carlos",       room:"307",       bldg:"CI",grp:"4CV41"},
  {id:"v4",sid:"estadistica",  day:"Viernes",  s:18,e:20,name:"Estadística",                   prof:"Aguilar Perez Enrique",        room:"104",       bldg:"CB",grp:"4CV40"},
  {id:"v5",sid:"probabilidad", day:"Viernes",  s:20,e:22,name:"Probabilidad",                  prof:"Ramirez Barbosa Erika",        room:"308",       bldg:"CB",grp:"3TV30"},
];

const DOW   = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const SDAYS = ["Lunes","Martes","Miércoles","Jueves","Viernes"];
const HOURS  = [11,12,13,14,15,16,17,18,19,20,21];

// ─── TOASTS ───────────────────────────────────────────────────────────────────
let _tid=0;
function Toasts({list,rm}){
  if(!list.length)return null;
  return(
    <div style={{position:"fixed",bottom:80,right:20,zIndex:9999,display:"flex",flexDirection:"column",gap:7,alignItems:"flex-end"}}>
      {list.map(t=>(
        <div key={t.id} className={`g ${t.out?"tout":"tin"}`}
          style={{display:"flex",alignItems:"center",gap:10,padding:"11px 13px",borderRadius:13,minWidth:210,maxWidth:290,
            borderColor:t.type==="success"?"rgba(52,211,153,.3)":"rgba(248,113,113,.3)"}}>
          <span style={{fontSize:15}}>{t.type==="success"?"✅":"⚠️"}</span>
          <div style={{flex:1,minWidth:0}}>
            {t.title&&<p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".08em",color:"var(--td)",marginBottom:1}}>{t.title}</p>}
            <p style={{fontSize:".8rem",fontWeight:500,color:"var(--tm)",lineHeight:1.3}}>{t.msg}</p>
          </div>
          <button onClick={()=>rm(t.id)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--td)",padding:1,flexShrink:0}}><X size={12}/></button>
        </div>
      ))}
    </div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmtRoom=(b,r)=>{if(!r)return b;if(r.startsWith("Sala")||r.includes("-"))return r;return `${b}·${r}`;};
const avgG=g=>{const v=[g?.p1,g?.p2,g?.p3].map(x=>parseFloat(x)).filter(x=>!isNaN(x));return v.length?+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1):null;};
const neededG=g=>{const a=parseFloat(g?.p1)||0,b=parseFloat(g?.p2)||0,n=18-(a+b);if(n<=0)return 0;if(n>10)return -1;return +n.toFixed(1);};
const fmt2=(n)=>String(n).padStart(2,"0");
const countdown=(secs)=>{if(secs<=0)return"00:00";const m=Math.floor(secs/60),s=secs%60;return`${fmt2(m)}:${fmt2(s)}`;};

// ─── MINI GRADE BAR ───────────────────────────────────────────────────────────
function GradeBar({val,max=10}){
  const n=parseFloat(val),pct=isNaN(n)?0:(n/max)*100;
  const col=isNaN(n)?"var(--bdr)":n>=6?"#34d399":n>=5?"#fbbf24":"#f87171";
  return(
    <div style={{height:4,borderRadius:9999,background:"var(--pbar-bg)",overflow:"hidden",width:"100%"}}>
      <div style={{height:"100%",borderRadius:9999,background:col,width:`${pct}%`,transition:"width .5s cubic-bezier(.25,.8,.25,1)",boxShadow:isNaN(n)?"none":`0 0 6px ${col}`}}/>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
const EMPTY_DET = {absences:0,notes:"",grades:{p1:"",p2:"",p3:""},links:[]};

// ─── MOCK STUDENT DATA (social layer) ──────────────────────────────────────
const MOCK_STUDENTS = [
  {id:1,  name:"Braulio Mendoza",     email:"braulio@ipn.mx",   career:"ISC",  semester:6, gpa:8.7, bio:"Dev ☕ | Amante de React y café frío",   ring:"from-blue-500 to-cyan-400",   ringA:"#3b82f6",ringB:"#22d3ee",   subjects:["bases","modelos","construccion"],   online:true,  avatar:null},
  {id:2,  name:"Estephanie Torres",   email:"este@ipn.mx",      career:"ISC",  semester:6, gpa:9.1, bio:"🎯 Algoritmos y buen diseño UI",           ring:"from-pink-500 to-rose-400",   ringA:"#ec4899",ringB:"#fb7185",   subjects:["bases","teoria","estadistica"],     online:true,  avatar:null},
  {id:3,  name:"Ana Daniela Rojas",   email:"anad@ipn.mx",      career:"IIA",  semester:4, gpa:7.4, bio:"Datos, datos y más datos 📊",              ring:"from-violet-500 to-purple-400",ringA:"#8b5cf6",ringB:"#a78bfa",  subjects:["modelos","probabilidad"],           online:false, avatar:null},
  {id:4,  name:"Carlos Ramírez",      email:"carlox@ipn.mx",    career:"ISC",  semester:8, gpa:6.9, bio:"Último semestre sobreviviendo 🫡",          ring:"from-amber-400 to-orange-500",ringA:"#fbbf24",ringB:"#f97316",  subjects:["metodologia","comunicaciones"],     online:false, avatar:null},
  {id:5,  name:"Valeria Gutiérrez",   email:"vale@ipn.mx",      career:"LCD",  semester:4, gpa:9.4, bio:"Machine Learning & matcha latte ✨",        ring:"from-emerald-400 to-teal-500",ringA:"#34d399",ringB:"#14b8a6",  subjects:["estadistica","probabilidad"],       online:true,  avatar:null},
  {id:6,  name:"Diego Fuentes",       email:"diegof@ipn.mx",    career:"ISC",  semester:6, gpa:7.8, bio:"Backend dev | Go y café negro ⚙️",          ring:"from-slate-400 to-gray-500",  ringA:"#94a3b8",ringB:"#6b7280",  subjects:["bases","construccion","conta"],     online:false, avatar:null},
  {id:7,  name:"Mariana López",       email:"mlopez@ipn.mx",    career:"IIA",  semester:6, gpa:8.3, bio:"Sistemas embebidos & hardware 🔧",           ring:"from-lime-400 to-green-500",  ringA:"#a3e635",ringB:"#22c55e",  subjects:["teoria","comunicaciones"],          online:true,  avatar:null},
  {id:8,  name:"Kevin Solano",        email:"kevins@ipn.mx",    career:"ISC",  semester:2, gpa:7.1, bio:"Primer año y ya con deuda técnica 😂",       ring:"from-red-400 to-pink-500",    ringA:"#f87171",ringB:"#ec4899",  subjects:["modelos","estadistica"],            online:false, avatar:null},
];

const CAREERS = ["ISC","IIA","LCD","IEM","IM","IE","IQ","CP","LAE","LEI"];


// notes constants
const NOTE_TYPES_DATA = [
  {id:"apunte",  label:"Apunte",  color:"#a78bfa", emoji:"📝"},
  {id:"resumen", label:"Resumen", color:"#38bdf8", emoji:"📋"},
  {id:"formula", label:"Formula", color:"#34d399", emoji:"🔢"},
  {id:"examen",  label:"Examen",  color:"#f87171", emoji:"📌"},
];
const NOTE_TEMPLATES = [
  {id:"blank", label:"En blanco", emoji:"📄", desc:"Página vacía", type:"apunte", body:""},
  {id:"clase", label:"Apunte de clase", emoji:"🎓", desc:"Estructura para tomar notas en clase", type:"apunte",
   body:"# [Tema de la clase]\n\n**Fecha:** \n**Profesor:** \n\n## Conceptos clave\n- \n- \n- \n\n## Desarrollo\n\n\n\n## Ejemplos\n\n\n\n## Dudas\n- \n- \n\n## Tarea / lecturas\n- "},
  {id:"resumen", label:"Resumen", emoji:"📋", desc:"Para sintetizar un tema completo", type:"resumen",
   body:"# Resumen — [Tema]\n\n## TL;DR\n> Idea principal en 1-2 líneas\n\n## Puntos clave\n1. \n2. \n3. \n\n## Definiciones importantes\n- **Término:** definición\n- **Término:** definición\n\n## Conexiones con otros temas\n- \n\n## Ejemplos representativos\n\n"},
  {id:"formulas", label:"Formulario", emoji:"🔢", desc:"Lista de fórmulas y cuándo usarlas", type:"formula",
   body:"# Formulario — [Materia / unidad]\n\n## Fórmula 1: [nombre]\n`expresión`\n- **Cuándo usarla:** \n- **Variables:** \n- **Ejemplo:** \n\n---\n\n## Fórmula 2: [nombre]\n`expresión`\n- **Cuándo usarla:** \n- **Variables:** \n- **Ejemplo:** \n\n---\n\n## Notas / casos especiales\n- "},
  {id:"examen", label:"Estudio para examen", emoji:"📌", desc:"Checklist y preguntas tipo", type:"examen",
   body:"# Estudio examen — [Materia]\n\n**Fecha del examen:** \n**Temas que entran:** \n\n## Checklist de preparación\n- [ ] Repasar apuntes de clase\n- [ ] Resolver ejercicios del libro\n- [ ] Revisar exámenes anteriores\n- [ ] Hacer formulario\n- [ ] Dormir bien la noche anterior\n\n## Temas y nivel de dominio\n| Tema | ¿Lo domino? |\n|---|---|\n|  | □ |\n|  | □ |\n|  | □ |\n\n## Preguntas tipo\n1. \n2. \n3. \n\n## Cosas que SIEMPRE me preguntan\n- "},
  {id:"proyecto", label:"Proyecto / entrega", emoji:"💼", desc:"Para organizar entregables grandes", type:"apunte",
   body:"# Proyecto — [Nombre]\n\n**Fecha de entrega:** \n**Equipo:** \n**Mi rol:** \n\n## Objetivo\n\n\n## Entregables\n- [ ] \n- [ ] \n- [ ] \n\n## Avance por sección\n### Sección 1\n- \n\n### Sección 2\n- \n\n## Recursos / referencias\n- \n\n## Pendientes\n- "},
  {id:"reunion", label:"Reunión / junta", emoji:"👥", desc:"Minutas de equipo o asesoría", type:"apunte",
   body:"# Reunión — [Tema]\n\n**Fecha:** \n**Asistentes:** \n\n## Agenda\n1. \n2. \n3. \n\n## Acuerdos / decisiones\n- \n- \n\n## Pendientes (con responsable)\n- [ ] @ — \n- [ ] @ — \n\n## Próxima reunión\n"},
];
const noteTypeInfo  = function(id){ return NOTE_TYPES_DATA.find(function(t){return t.id===id;})||NOTE_TYPES_DATA[0]; };
const noteWordCount = function(str){ var s=(str||"").trim(); if(!s)return 0; return s.split(" ").filter(Boolean).length; };
const noteRelTime   = function(ts){ var d=Date.now()-ts; if(d>=86400000)return "hace "+Math.floor(d/86400000)+"d"; if(d>=3600000)return "hace "+Math.floor(d/3600000)+"h"; if(d>=60000)return "hace "+Math.floor(d/60000)+"m"; return "hace un momento"; };
const noteReadingTime = function(str){ var w=(str||"").trim().split(/\s+/).filter(Boolean).length; var min=Math.max(1,Math.ceil(w/200)); return min+" min"; };
const extractHeadings = function(src){
  if(!src) return [];
  var lines = src.split("\n");
  var heads = [];
  var slugify = function(s){ return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50)||"h"; };
  for(var i=0;i<lines.length;i++){
    var t = lines[i].trim();
    if(/^#\s/.test(t)){ heads.push({level:1,text:t.replace(/^#\s+/,""),id:"note-h-"+slugify(t.replace(/^#\s+/,""))+"-"+i}); }
    else if(/^##\s/.test(t)){ heads.push({level:2,text:t.replace(/^##\s+/,""),id:"note-h-"+slugify(t.replace(/^##\s+/,""))+"-"+i}); }
    else if(/^###\s/.test(t)){ heads.push({level:3,text:t.replace(/^###\s+/,""),id:"note-h-"+slugify(t.replace(/^###\s+/,""))+"-"+i}); }
  }
  return heads;
};
// Lightweight markdown -> HTML safe-ish (escapes first, then applies replacements)
const escapeHtml = function(s){ return (s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); };
const renderNoteMD = function(src,allNotes,curId){
  if(!src) return "";
  var lines = src.split("\n");
  var out = [];
  var inList = false, inOL = false;
  var closeLists = function(){ if(inList){out.push("</ul>");inList=false;} if(inOL){out.push("</ol>");inOL=false;} };
  // Build title -> id index for backlinks
  var titleIndex = {};
  if(allNotes && allNotes.length){
    for(var ni=0; ni<allNotes.length; ni++){
      var nx = allNotes[ni];
      if(nx.id===curId) continue;
      if(nx.title){ titleIndex[nx.title.trim().toLowerCase()] = nx.id; }
    }
  }
  var inlineFmt = function(s){
    s = escapeHtml(s);
    // Backlinks: [[título]] — replace BEFORE other markdown links to avoid conflict
    s = s.replace(/\[\[([^\]]+)\]\]/g, function(_, target){
      var key = target.trim().toLowerCase();
      var id = titleIndex[key];
      if(id){
        return '<a href="#" data-noteref="'+id+'" style="color:inherit;background:rgba(127,127,127,.18);padding:1px 6px;border-radius:5px;text-decoration:none;font-weight:700">↗ '+escapeHtml(target)+'</a>';
      }
      return '<span style="opacity:.55;background:rgba(248,113,113,.12);padding:1px 6px;border-radius:5px;border:1px dashed rgba(248,113,113,.35)">↗ '+escapeHtml(target)+' (no encontrado)</span>';
    });
    // Images: ![alt](url)
    s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:8px;margin:6px 0;display:block"/>');
    s = s.replace(/`([^`]+)`/g, '<code style="background:rgba(127,127,127,.18);padding:1px 5px;border-radius:4px;font-family:DM Mono,monospace;font-size:.92em">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s])\*([^*\s][^*]*[^*\s]|[^*\s])\*/g, '$1<em>$2</em>');
    s = s.replace(/~~([^~]+)~~/g, '<del style="opacity:.6">$1</del>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:3px">$1</a>');
    return s;
  };
  for(var i=0;i<lines.length;i++){
    var line = lines[i];
    var t = line.trim();
    if(!t){ closeLists(); out.push("<br/>"); continue; }
    // Headings
    var slugify = function(s){ return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50)||"h"; };
    if(/^###\s/.test(t)){ closeLists(); var hT=t.replace(/^###\s+/,""); out.push('<h4 id="note-h-'+slugify(hT)+'-'+i+'" style="font-weight:800;font-size:1rem;margin:8px 0 4px">'+inlineFmt(hT)+'</h4>'); continue; }
    if(/^##\s/.test(t)){ closeLists(); var hT2=t.replace(/^##\s+/,""); out.push('<h3 id="note-h-'+slugify(hT2)+'-'+i+'" style="font-weight:900;font-size:1.15rem;margin:10px 0 5px">'+inlineFmt(hT2)+'</h3>'); continue; }
    if(/^#\s/.test(t)){ closeLists(); var hT3=t.replace(/^#\s+/,""); out.push('<h2 id="note-h-'+slugify(hT3)+'-'+i+'" style="font-weight:900;font-size:1.35rem;letter-spacing:-.02em;margin:12px 0 6px">'+inlineFmt(hT3)+'</h2>'); continue; }
    // Checkbox lines (must come before regular list)
    if(/^[-*]\s\[([ xX])\]\s/.test(t)){
      if(inOL){out.push("</ol>");inOL=false;}
      if(!inList){out.push('<ul style="margin:4px 0 8px;padding-left:6px;list-style:none">');inList=true;}
      var checked = /^[-*]\s\[[xX]\]\s/.test(t);
      var rest = t.replace(/^[-*]\s\[[ xX]\]\s+/, "");
      out.push('<li style="margin-bottom:3px;display:flex;align-items:flex-start;gap:8px"><span data-cbline="'+i+'" data-cbchecked="'+(checked?"1":"0")+'" style="display:inline-flex;flex-shrink:0;width:14px;height:14px;border-radius:3px;border:1.5px solid currentColor;background:'+(checked?"currentColor":"transparent")+';align-items:center;justify-content:center;color:'+(checked?"#34d399":"inherit")+';margin-top:4px;cursor:pointer">'+(checked?'<span style="color:#fff;font-size:10px;font-weight:900;line-height:1">✓</span>':'')+'</span><span style="'+(checked?"opacity:.55;text-decoration:line-through":"")+'">'+inlineFmt(rest)+'</span></li>');
      continue;
    }
    // Lists
    if(/^[-*]\s/.test(t)){ if(inOL){out.push("</ol>");inOL=false;} if(!inList){out.push('<ul style="margin:4px 0 8px;padding-left:22px">');inList=true;} out.push('<li style="margin-bottom:3px">'+inlineFmt(t.replace(/^[-*]\s+/,""))+'</li>'); continue; }
    if(/^\d+\.\s/.test(t)){ if(inList){out.push("</ul>");inList=false;} if(!inOL){out.push('<ol style="margin:4px 0 8px;padding-left:24px">');inOL=true;} out.push('<li style="margin-bottom:3px">'+inlineFmt(t.replace(/^\d+\.\s+/,""))+'</li>'); continue; }
    // Blockquote
    if(/^>\s/.test(t)){ closeLists(); out.push('<blockquote style="border-left:3px solid currentColor;opacity:.75;padding:2px 0 2px 12px;margin:6px 0">'+inlineFmt(t.replace(/^>\s+/,""))+'</blockquote>'); continue; }
    // Horizontal rule
    if(/^---+$/.test(t)){ closeLists(); out.push('<hr style="border:none;border-top:1px solid currentColor;opacity:.18;margin:12px 0"/>'); continue; }
    // Default paragraph
    closeLists();
    out.push('<p style="margin:4px 0;line-height:1.7">'+inlineFmt(t)+'</p>');
  }
  closeLists();
  return out.join("");
};

export default function App(){
  // ── AUTH
  const [user,setUser]   = useState(()=>{try{const s=localStorage.getItem("upiicsa_user");return s?JSON.parse(s):null;}catch{return null;}});
  const [aMode,setAMode] = useState("login");
  const [aForm,setAForm] = useState({name:"",email:"",password:"",career:"ISC",semester:"6",bio:""});
  const [authErr,setAuthErr] = useState("");

  // ── SOCIAL
  const [selStudent,setSelStudent]   = useState(null);
  const [socialSearch,setSocialSearch] = useState("");
  const [socialFilter,setSocialFilter] = useState("all"); // "all"|"same_career"|"same_sem"
  const [profTab,setProfTab]           = useState("perfil"); // "perfil"|"academico"|"actividad"

  // ── TIME
  const [now,setNow]     = useState(new Date());
  const [sim,setSim]     = useState(null);
  const ct               = sim||now;

  // ── NAVIGATION
  const [section,setSectRaw]= useState("home");  // "home" | "subjects" | "tasks"
  const setSect = s => { setSectRaw(s); setSearch(""); };
  const [weekOffset,setWeekOff] = useState(0);

  // ── UI
  const initDay = ()=>{const d=new Date().getDay();return(d===0||d===6)?"Lunes":DOW[d];};
  const [selDay,setSelDay]     = useState(initDay);
  const [search,setSearch]     = useState("");
  const [subjFilter,setSubjFilter] = useState("all"); // "all"|"pending"|"exams"|"failing"|"absent"
  const [selCls,setSelCls]     = useState(null);
  const [vMode,setVMode]       = useState("agenda");
  const [mTab,setMTab]         = useState("tasks");
  const [showSett,setShowSett] = useState(false);
  const [showSched,setShowSched]= useState(false);
  const [showDev,setShowDev]   = useState(false);
  const [showProf,setShowProf] = useState(false);
  const [showDone,setShowDone] = useState(false);
  const [settConfirm,setSettConfirm] = useState(null); // null|"tasks"|"sched"|"nuke"
  const [taskFilter,setTF]     = useState("all"); // "all"|"task"|"project"|"exam"

  // ── STATS
  const [statTab,setStatTab]   = useState("gpa");
  const [taskSort,setTS]       = useState("subj"); // "subj"|"type"|"name"
  const [taskViewMode,setTVM]  = useState("list"); // "list"|"kanban"
  const [dragTaskId,setDragTaskId] = useState(null);
  const [dragOverCol,setDragOverCol] = useState(null);
  // Quick-add task composer
  const [quickTaskText,setQuickTaskText] = useState("");
  const [quickTaskSid,setQuickTaskSid]   = useState("");
  const [quickTaskType,setQuickTaskType] = useState("task");
  const [quickTaskDue,setQuickTaskDue]   = useState("");
  // Inline edit task
  const [editingTaskId,setEditingTaskId] = useState(null);
  const [editTaskText,setEditTaskText]   = useState("");
  const fRef = useRef(null);

  // ── NOTES
  const [notes,setNotes]       = useState(()=>{try{const s=localStorage.getItem("upiicsa_notes");return s?JSON.parse(s):[];}catch{return[];}});
  const [selNote,setSelNote]   = useState(null); // id of open note
  const [noteSearch,setNSrch]  = useState("");
  const [noteFilter,setNFilt]  = useState("all"); // "all"|"pinned"|sid|"tag:xxxx"
  const [noteSort,setNSort]    = useState("updated"); // "updated"|"created"|"alpha"
  const [noteView,setNView]    = useState("grid"); // "grid"|"list"
  const noteBodyRef            = useRef(null);
  const [notePreview,setNPrev] = useState(false);  // toggle markdown preview
  const [tagInput,setTagInput] = useState("");
  const [showNoteStats,setShowNoteStats] = useState(false); // info panel
  const [tplPicker,setTplPicker] = useState(null);  // null | {sid:string|null}  — null = closed
  const [confirmDeleteNote,setConfirmDeleteNote] = useState(false);

  // ── COMMAND PALETTE
  const [cmdOpen,setCmdOpen]   = useState(false);
  const [cmdQ,setCmdQ]         = useState("");
  const [cmdIdx,setCmdIdx]     = useState(0);
  const cmdInputRef            = useRef(null);
  const [showHelp,setShowHelp] = useState(false);

  // ── CALENDAR
  const [calOffset,setCalOffset] = useState(0); // months offset from current
  const [calSelDay,setCalSelDay] = useState(null); // {y,m,d} or null
  const [showNotifs,setShowNotifs] = useState(false);

  // ── DATA
  const [theme,setTheme]   = useState(()=>{try{return localStorage.getItem("upiicsa_theme")||"discord";}catch{return"discord";}});
  const [tasks,setTasks]   = useState(()=>{try{const s=localStorage.getItem("upiicsa_tasks");return s?JSON.parse(s):[];}catch{return[];}});
  const [tType,setTType]   = useState("task");
  const [details,setDets]  = useState(()=>{try{const s=localStorage.getItem("upiicsa_dets");return s?JSON.parse(s):{};}catch{return{};}});
  const [sched,setSched]   = useState(()=>{try{const s=localStorage.getItem("upiicsa_sched");return s?JSON.parse(s):INIT_SCHED;}catch{return INIT_SCHED;}});
  const [ntxt,setNtxt]     = useState("");
  const [dueDate,setDueDate]= useState("");
  const [nlinkUrl,setNlinkUrl] = useState("");
  const [nlinkLabel,setNlinkLabel] = useState("");
  const [nCls,setNCls]     = useState({name:"",prof:"",bldg:"",room:"",grp:"",day:"Lunes",s:"12",e:"14",sid:"bases"});

  // ── TOASTS
  const [toasts,setToasts] = useState([]);
  const toast = useCallback((msg,type="success",title="")=>{
    const id=++_tid;
    setToasts(t=>[...t,{id,msg,type,title,out:false}]);
    setTimeout(()=>{
      setToasts(t=>t.map(x=>x.id===id?{...x,out:true}:x));
      setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),300);
    },3200);
  },[]);
  const rmToast = id=>setToasts(t=>t.filter(x=>x.id!==id));

  // ── VIEWPORT META (mobile)
  useEffect(()=>{
    let m=document.querySelector('meta[name=viewport]');
    if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m);}
    m.content='width=device-width,initial-scale=1,viewport-fit=cover,maximum-scale=1';
  },[]);

  // ── CLOCK (1s)
  useEffect(()=>{const i=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(i);},[]);

  // ── LOCALSTORAGE PERSISTENCE
  useEffect(()=>{try{if(user)localStorage.setItem("upiicsa_user",JSON.stringify(user));else localStorage.removeItem("upiicsa_user");}catch{}},[user]);
  useEffect(()=>{try{localStorage.setItem("upiicsa_tasks",JSON.stringify(tasks));}catch{}},[tasks]);
  useEffect(()=>{try{localStorage.setItem("upiicsa_dets",JSON.stringify(details));}catch{}},[details]);
  useEffect(()=>{try{localStorage.setItem("upiicsa_sched",JSON.stringify(sched));}catch{}},[sched]);
  useEffect(()=>{try{localStorage.setItem("upiicsa_theme",theme);}catch{}},[theme]);
  useEffect(()=>{try{localStorage.setItem("upiicsa_notes",JSON.stringify(notes));}catch{}},[notes]);
  // Reset delete confirm when switching notes or sections
  useEffect(()=>{ setConfirmDeleteNote(false); },[selNote, section]);
  // Migrate old notes (add tags + lastOpenedAt fields silently if missing)
  useEffect(()=>{
    if(notes.length===0)return;
    var needsMigration = notes.some(function(n){ return !n.tags || typeof n.lastOpenedAt!=="number"; });
    if(!needsMigration)return;
    setNotes(function(p){ return p.map(function(n){
      var m = Object.assign({},n);
      if(!m.tags) m.tags = [];
      if(typeof m.lastOpenedAt !== "number") m.lastOpenedAt = m.updatedAt || m.createdAt || Date.now();
      return m;
    }); });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);


  // ── ESCAPE CLOSES MODALS + NUM KEYS 1-5 SELECT DAYS + CMD+K + SHORTCUTS
  useEffect(()=>{
    const h=e=>{
      const inInput = ["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName) ||
                      document.activeElement?.isContentEditable;

      // Cmd/Ctrl+K → open command palette
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
        e.preventDefault();
        setCmdOpen(v=>!v);
        setCmdQ("");
        setCmdIdx(0);
        return;
      }

      // "/" → open command palette (outside inputs)
      if(e.key==="/" && !inInput && !e.ctrlKey && !e.metaKey){
        e.preventDefault();
        setCmdOpen(true);
        setCmdQ("");
        setCmdIdx(0);
        return;
      }

      // Single-key shortcuts (outside inputs, no modifiers)
      if(!inInput && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey){
        const k = e.key.toLowerCase();
        // Letters to navigate
        if(k==="h"){ setSect("home"); return; }
        if(k==="m"){ setSect("subjects"); return; }
        if(k==="t"){ setSect("tasks"); return; }
        if(k==="a"){ setSect("stats"); return; }  // Apuntes
        if(k==="s"){ setSect("social"); return; }
        if(k==="n"){
          // Open template picker
          e.preventDefault();
          setTplPicker({sid:null});
          setSect("stats");
          return;
        }
      }

      // "?" → open help modal (needs shift, hence check separately)
      if(e.key==="?" && !inInput){
        e.preventDefault();
        setShowHelp(true);
        return;
      }

      // 1-5 → select day when not in input
      if(/^[1-5]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!inInput){
        setSelDay(SDAYS[parseInt(e.key)-1]);
        return;
      }
      if(e.key!=="Escape")return;
      if(showHelp)setShowHelp(false);
      else if(showNotifs)setShowNotifs(false);
      else if(tplPicker)setTplPicker(null);
      else if(cmdOpen)setCmdOpen(false);
      else if(selStudent)setSelStudent(null);
      else if(selCls)setSelCls(null);
      else if(showSett)setShowSett(false);
      else if(showSched)setShowSched(false);
      else if(showProf)setShowProf(false);
      else if(showDev)setShowDev(false);
    };
    window.addEventListener("keydown",h);
    return()=>window.removeEventListener("keydown",h);
  },[selStudent,selCls,showSett,showSched,showProf,showDev,cmdOpen,showHelp,showNotifs,tplPicker]);

  const T  = THEMES[theme]||THEMES.discord;
  const C  = T.C;

  // ── SCHEDULE DERIVED
  const filtered  = useMemo(()=>sched.filter(i=>i.name.toLowerCase().includes(search.toLowerCase())||i.prof.toLowerCase().includes(search.toLowerCase())),[sched,search]);
  const dayItems  = useMemo(()=>filtered.filter(i=>i.day===selDay).sort((a,b)=>a.s-b.s),[filtered,selDay]);
  const todayName = DOW[ct.getDay()];
  const todayCls  = sched.filter(c=>c.day===todayName);
  const uSubjIds  = [...new Set(sched.map(s=>s.sid))];

  // ── CURRENT/NEXT CLASS
  const {curCls,nxtCls} = useMemo(()=>{
    const hr=ct.getHours()+ct.getMinutes()/60;
    const cur=sched.find(c=>c.day===todayName&&hr>=c.s&&hr<c.e);
    const nxt=sched.filter(c=>c.day===todayName&&c.s>hr).sort((a,b)=>a.s-b.s)[0];
    return{curCls:cur,nxtCls:nxt};
  },[sched,ct,todayName]);

  const prog  = c=>{ if(!c)return 0;const n=ct.getHours()+ct.getMinutes()/60;return Math.min(Math.max(((n-c.s)/(c.e-c.s))*100,0),100); };
  const minsLeft=c=>{ if(!c)return 0;return Math.max(0,c.e*60-(ct.getHours()*60+ct.getMinutes())); };
  const secsToNext=useMemo(()=>{
    if(!nxtCls)return 0;
    const n=ct.getHours()*3600+ct.getMinutes()*60+ct.getSeconds();
    return Math.max(0,nxtCls.s*3600-n);
  },[nxtCls,ct]);

  // ── WEEK DATES
  const wDates=useMemo(()=>{
    const c=new Date(),d=c.getDay();
    let m=new Date(c);
    if(d===0)m.setDate(c.getDate()+1);
    else if(d===6)m.setDate(c.getDate()+2);
    else m.setDate(c.getDate()-(d-1));
    m.setDate(m.getDate()+weekOffset*7);
    return Array.from({length:5},(_,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);return x;});
  },[weekOffset]);

  // ── GREET
  const greet=()=>{const h=ct.getHours();return h<12?"Buenos días":h<18?"Buenas tardes":"Buenas noches";};

  // ── AUTH
  const doAuth=()=>{
    setAuthErr("");
    if(aMode==="login"){
      if(!aForm.email||!aForm.password){setAuthErr("Completa todos los campos.");return;}
      setUser({name:"Compañero",email:aForm.email,avatar:null,ring:"from-pink-500 to-purple-600",
               career:"ISC",semester:"6",bio:""});
    }else{
      if(!aForm.name||!aForm.email||!aForm.password){setAuthErr("Completa todos los campos.");return;}
      setUser({name:aForm.name,email:aForm.email,avatar:null,ring:"from-pink-500 to-purple-600",
               career:aForm.career||"ISC",semester:aForm.semester||"6",bio:aForm.bio||""});
    }
  };
  const logout   = ()=>{setUser(null);setShowProf(false);};
  const closeModal = ()=>{setSelCls(null);setNtxt("");setTType("task");setDueDate("");setNlinkUrl("");setNlinkLabel("");};
  const uploadImg= e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onloadend=()=>setUser(p=>({...p,avatar:r.result}));r.readAsDataURL(f);}};
  const setRing  = g=>setUser(p=>({...p,ring:g}));

  // ── TASKS
  const addTask=(sid,due="")=>{
    if(!ntxt.trim())return;
    const newTask={id:Date.now(),sid,text:ntxt,done:false,type:tType,due,createdAt:Date.now()};
    setTasks(t=>[...t,newTask]);
    setNtxt("");setTType("task");setDueDate("");
    toast(`Tarea añadida a ${sched.find(c=>c.sid===sid)?.name?.split(" ")[0]||"General"}`,"success");
  };
  const toggleTask=id=>{
    setTasks(prev=>prev.map(x=>x.id===id?{...x,done:!x.done,doneAt:!x.done?Date.now():null}:x));
  };
  const delTask   = id=>setTasks(t=>t.filter(x=>x.id!==id));
  const getSubjTasks=sid=>tasks.filter(t=>t.sid===sid);
  const pendCount =sid=>tasks.filter(t=>t.sid===sid&&!t.done).length;
  const gPending  =tasks.filter(t=>!t.done);
  const donePct   =tasks.length>0?Math.round(((tasks.length-gPending.length)/tasks.length)*100):0;

  // ── DETAILS
  const getDet  = useCallback(sid=>details[sid]||EMPTY_DET,[details]);
  const updDet  = (sid,f,v)=>setDets(p=>{const c=p[sid]||EMPTY_DET;return{...p,[sid]:{...c,[f]:v}};});
  const updAbs  = (sid,d)=>{
    setDets(p=>{
      const c=p[sid]||EMPTY_DET;
      const prev=c.absences||0;
      const next=Math.max(0,prev+d);
      if(d>0&&next>=3&&prev<3) toast("Llevas 3+ faltas — ¡en riesgo de perder la materia!","error","⚠️ ADVERTENCIA");
      return{...p,[sid]:{...c,absences:next}};
    });
  };


  // ── SCHEDULE EDITOR
  const addCls=()=>{
    if(!nCls.name.trim()||!nCls.bldg.trim())return;
    const newS = parseInt(nCls.s);
    const newE = parseInt(nCls.e);
    if(isNaN(newS) || isNaN(newE) || newE<=newS){
      toast("Verifica las horas (la salida debe ser después de la entrada)","error");
      return;
    }
    // Conflict detection: any existing class on the same day with overlapping time?
    const conflict = sched.find(c=>{
      if(c.day !== nCls.day) return false;
      // Overlap: not (newE <= c.s || newS >= c.e)
      return !(newE <= c.s || newS >= c.e);
    });
    if(conflict){
      toast(`Conflicto con "${conflict.name}" (${conflict.s}-${conflict.e})`,"error");
      return;
    }
    const sid=nCls.sid||nCls.name.toLowerCase().replace(/\s+/g,"_").substring(0,20);
    setSched(s=>[...s,{id:`c${Date.now()}`,sid,...nCls,s:newS,e:newE}]);
    setNCls({name:"",prof:"",bldg:"",room:"",grp:"",day:"Lunes",s:"12",e:"14"});
    toast("Materia agregada","success");
  };
  const delCls  = id=>{setSched(s=>s.filter(x=>x.id!==id));toast("Materia eliminada","success");};
  const resetSem= ()=>{setSched([]);setTasks([]);setDets({});toast("Nuevo semestre iniciado","success");};

  // ── DEV
  const simTime=(type,val)=>{
    const t=new Date(ct);
    if(type==="day"){const d=DOW.indexOf(val)-t.getDay();t.setDate(t.getDate()+d);}
    else t.setHours(parseInt(val),0,0,0);
    setSim(new Date(t));
  };
  const nukeData=()=>{setTasks([]);setDets({});setSched(INIT_SCHED);setNotes([]);toast("Datos reiniciados","success");};

  // ── TASKS VIEW FILTER/SORT
  const allTasksView = useMemo(()=>{
    const now=new Date();
    let t=[...tasks];
    if(taskFilter==="overdue") t=t.filter(x=>!x.done&&x.due&&new Date(x.due+"T23:59")<now);
    else if(taskFilter!=="all") t=t.filter(x=>x.type===taskFilter);
    if(taskSort==="name") t.sort((a,b)=>a.text.localeCompare(b.text));
    else if(taskSort==="type") t.sort((a,b)=>a.type.localeCompare(b.type));
    else if(taskSort==="due") t.sort((a,b)=>{
      if(!a.due&&!b.due)return 0; if(!a.due)return 1; if(!b.due)return -1;
      return new Date(a.due)-new Date(b.due);
    });
    else t.sort((a,b)=>a.sid.localeCompare(b.sid));
    // Always show pending before done
    t.sort((a,b)=>Number(a.done)-Number(b.done));
    return t;
  },[tasks,taskFilter,taskSort]);

  // ── SUBJECTS AGGREGATE
  const subjList = useMemo(()=>{ // filtered by search
    const sq=search.toLowerCase();
    return uSubjIds.filter(sid=>{
      if(!sq)return true;
      const cls=sched.filter(c=>c.sid===sid);
      return cls.some(c=>c.name.toLowerCase().includes(sq)||c.prof.toLowerCase().includes(sq));
    }).map(sid=>{
      const cls=sched.filter(c=>c.sid===sid);
      const name=cls[0]?.name||sid;
      const prof=cls[0]?.prof||"";
      const det=getDet(sid);
      const av=avgG(det.grades);
      const pend=pendCount(sid);
      const done=tasks.filter(t=>t.sid===sid&&t.done).length;
      return{sid,name,prof,cls,det,av,pend,done};
    }).sort((a,b)=>a.name.localeCompare(b.name));
  },[uSubjIds,sched,getDet,tasks,search]);

  // ─────────────────────────────────────────────────────────────────────────
  // SHARED UI PIECES
  // ════════════════════════════════════════════════════════════════════════════
  // ── LOGIN SCREEN
  // ════════════════════════════════════════════════════════════════════════════

  // notes actions
  const noteCBg      = C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.04)";
  const noteCBdr     = C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.06)";
  const noteOpenNote = notes.find(function(n){ return n.id===selNote; })||null;
  const createNote   = function(sid){
    var n={id:Date.now(),title:"",body:"",sid:sid||null,type:"apunte",pinned:false,tags:[],lastOpenedAt:Date.now(),createdAt:Date.now(),updatedAt:Date.now()};
    setNotes(function(p){ return [n].concat(p); });
    setSelNote(n.id);
    setTimeout(function(){if(noteBodyRef.current)noteBodyRef.current.focus();},80);
  };
  const createNoteFromTemplate = function(tpl,sid){
    var n={id:Date.now(),title:"",body:tpl.body||"",sid:sid||null,type:tpl.type||"apunte",pinned:false,tags:[],lastOpenedAt:Date.now(),createdAt:Date.now(),updatedAt:Date.now()};
    setNotes(function(p){ return [n].concat(p); });
    setSelNote(n.id);
    setTplPicker(null);
    setTimeout(function(){
      if(noteBodyRef.current){
        noteBodyRef.current.focus();
        // Position cursor at the start so user can type the title first
        noteBodyRef.current.selectionStart = noteBodyRef.current.selectionEnd = 0;
      }
    },80);
  };
  const updateNote   = function(id,patch){
    setNotes(function(p){ return p.map(function(n){ return n.id===id ? Object.assign({},n,patch,{updatedAt:Date.now()}) : n; }); });
  };
  const touchNoteOpened = function(id){
    setNotes(function(p){ return p.map(function(n){ return n.id===id ? Object.assign({},n,{lastOpenedAt:Date.now()}) : n; }); });
  };
  const deleteNote   = function(id){ setNotes(function(p){return p.filter(function(n){return n.id!==id;});}); setSelNote(null); toast("Apunte eliminado"); };
  const pinNote      = function(id){ setNotes(function(p){return p.map(function(n){return n.id===id ? Object.assign({},n,{pinned:!n.pinned}) : n;});}); };
  const addNoteTag   = function(id,tag){ var t=tag.trim().toLowerCase().slice(0,20); if(!t)return; setNotes(function(p){return p.map(function(n){if(n.id!==id)return n;var existing=n.tags||[];if(existing.indexOf(t)>=0)return n;return Object.assign({},n,{tags:existing.concat([t])});});}); };
  const removeNoteTag= function(id,tag){ setNotes(function(p){return p.map(function(n){if(n.id!==id)return n;return Object.assign({},n,{tags:(n.tags||[]).filter(function(x){return x!==tag;})});});}); };
  const makeTaskFromNote = function(note){
    if(!note.title.trim()&&!note.body.trim())return;
    var text=(note.title.trim()||note.body.trim()).slice(0,60);
    var sid=note.sid||uSubjIds[0]||"bases";
    setTasks(function(p){return p.concat([{id:Date.now(),text:text,sid:sid,done:false,type:"task",due:"",createdAt:Date.now()}]);});
    toast("Tarea creada","success");
  };
  const noteVisible  = notes
    .filter(function(n){
      if(noteFilter==="pinned")return n.pinned;
      if(noteFilter.indexOf("tag:")===0){ var t=noteFilter.slice(4); return (n.tags||[]).indexOf(t)>=0; }
      if(noteFilter!=="all")return n.sid===noteFilter;
      return true;
    })
    .filter(function(n){
      if(!noteSearch.trim())return true;
      var q=noteSearch.toLowerCase();
      if((n.title||"").toLowerCase().indexOf(q)>=0)return true;
      if((n.body||"").toLowerCase().indexOf(q)>=0)return true;
      if((n.tags||[]).some(function(t){return t.toLowerCase().indexOf(q)>=0;}))return true;
      return false;
    })
    .sort(function(a,b){ if(a.pinned!==b.pinned)return b.pinned?1:-1; if(noteSort==="alpha")return (a.title||"").localeCompare(b.title||""); if(noteSort==="created")return b.createdAt-a.createdAt; return b.updatedAt-a.updatedAt; });

  if(!user)return(
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:16,position:"relative",overflow:"hidden"}}>
      <style>{css(C)}</style>
      <div className="noise"/>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0}}>
        <div style={{position:"absolute",top:"-20%",left:"10%",width:"55vw",height:"55vw",borderRadius:"50%",filter:"blur(130px)",background:C.b1}}/>
        <div style={{position:"absolute",bottom:"10%",right:"-10%",width:"40vw",height:"40vw",borderRadius:"50%",filter:"blur(100px)",background:C.b2}}/>
      </div>
      <div className="g fu" style={{position:"relative",zIndex:2,width:"100%",maxWidth:420,borderRadius:28,padding:36,boxShadow:"0 32px 80px rgba(0,0,0,.6)"}}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <div className="acc-bg flt" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:54,height:54,borderRadius:18,marginBottom:14,boxShadow:"0 8px 24px rgba(0,0,0,.3)"}}>
            <BookOpen size={26}/>
          </div>
          <h1 style={{fontWeight:900,fontSize:"1.7rem",letterSpacing:"-.03em",marginBottom:4,color:C.tm}}>UPIICSA Pro</h1>
          <p style={{color:C.td,fontSize:".875rem"}}>Gestiona tu vida académica.</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          {aMode==="register"&&(
            <>
            <div>
              <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Nombre</label>
              <div style={{position:"relative"}}>
                <User size={13} style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:C.td}}/>
                <input className="inp" style={{paddingLeft:34}} type="text" placeholder="Tu nombre completo" value={aForm.name} onChange={e=>setAForm({...aForm,name:e.target.value})}/>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div>
                <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Carrera</label>
                <select className="inp sel" value={aForm.career} onChange={e=>setAForm({...aForm,career:e.target.value})}>
                  {CAREERS.map(c=><option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Semestre</label>
                <select className="inp sel" value={aForm.semester} onChange={e=>setAForm({...aForm,semester:e.target.value})}>
                  {[1,2,3,4,5,6,7,8,9,10].map(s=><option key={s} value={s}>{s}°</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Bio (opcional)</label>
              <input className="inp" type="text" placeholder="Cuéntale algo a tus compañeros…" value={aForm.bio} onChange={e=>setAForm({...aForm,bio:e.target.value})} maxLength={80}/>
            </div>
            </>
          )}
          <div>
            <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Correo Institucional</label>
            <div style={{position:"relative"}}>
              <Mail size={13} style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:C.td}}/>
              <input className="inp" style={{paddingLeft:34}} type="email" placeholder="alumno@ipn.mx" value={aForm.email} onChange={e=>setAForm({...aForm,email:e.target.value})} onKeyDown={e=>e.key==="Enter"&&doAuth()}/>
            </div>
          </div>
          <div>
            <label style={{display:"block",fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:5,marginLeft:2}}>Contraseña</label>
            <div style={{position:"relative"}}>
              <Lock size={13} style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:C.td}}/>
              <input className="inp" style={{paddingLeft:34}} type="password" placeholder="••••••••" value={aForm.password} onChange={e=>setAForm({...aForm,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&doAuth()}/>
            </div>
          </div>
          {authErr&&<p style={{fontSize:".75rem",color:"#f87171",textAlign:"center",background:"rgba(248,113,113,.08)",padding:"8px 12px",borderRadius:10,border:"1px solid rgba(248,113,113,.18)"}}>{authErr}</p>}
          <button className="acc-bg" onClick={doAuth}
            style={{width:"100%",padding:"13px",borderRadius:14,fontWeight:800,fontSize:".9rem",border:"none",cursor:"pointer",boxShadow:"0 8px 24px rgba(0,0,0,.3)",marginTop:2}}>
            {aMode==="login"?"Iniciar Sesión":"Crear Cuenta"}
          </button>
        </div>
        <p style={{textAlign:"center",marginTop:16,fontSize:".78rem",color:C.td}}>
          {aMode==="login"?"¿No tienes cuenta? ":"¿Ya tienes cuenta? "}
          <button onClick={()=>setAMode(m=>m==="login"?"register":"login")} style={{color:C.acc,fontWeight:700,background:"none",border:"none",cursor:"pointer",fontSize:".78rem"}}>{aMode==="login"?"Regístrate":"Inicia Sesión"}</button>
        </p>
        {/* DEV PANEL */}
        <div style={{marginTop:20,borderRadius:14,padding:"13px 15px",border:"1px dashed rgba(251,191,36,.28)",background:"rgba(251,191,36,.04)"}}>
          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
            <Terminal size={12} style={{color:"#fbbf24"}}/>
            <span style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".1em",color:"#fbbf24"}}>Dev Panel</span>
            <span style={{marginLeft:"auto",fontSize:".56rem",color:"rgba(251,191,36,.45)",background:"rgba(251,191,36,.07)",padding:"2px 7px",borderRadius:999,border:"1px solid rgba(251,191,36,.13)"}}>SOLO DESARROLLO</span>
          </div>
          <button onClick={()=>setUser({name:"Dev User",email:"dev@ipn.mx",avatar:null,ring:"from-yellow-400 to-orange-500"})}
            style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:7,background:"rgba(251,191,36,.1)",border:"1px solid rgba(251,191,36,.2)",color:"#fde68a",borderRadius:10,padding:"9px",fontWeight:700,fontSize:".83rem",cursor:"pointer"}}>
            <Play size={14}/> Skip Login — Entrar como Dev
          </button>
        </div>
      </div>
    </div>
  );


  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.tm,fontFamily:"'DM Sans',sans-serif",overflowX:"hidden",paddingBottom:"calc(72px + env(safe-area-inset-bottom,0px))"}}>
      <style>{css(C)}</style>
      <div className="noise"/>

      {C.dark===false?(
        <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden",background:C.bg}}>
          <div style={{position:"absolute",top:"-18%",right:"-8%",width:"clamp(260px,44vw,500px)",height:"clamp(260px,44vw,500px)",borderRadius:"50%",filter:"blur(100px)",background:C.acc+"16",animation:"blobA 18s ease-in-out infinite"}}/>
          <div style={{position:"absolute",bottom:"-12%",left:"-6%",width:"clamp(220px,36vw,420px)",height:"clamp(220px,36vw,420px)",borderRadius:"50%",filter:"blur(90px)",background:C.acc+"0d",animation:"blobB 22s ease-in-out infinite"}}/>
        </div>
      ):(
        <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden",background:C.bg}}>
          <div style={{position:"absolute",top:"-18%",right:"-8%",width:"clamp(300px,52vw,580px)",height:"clamp(300px,52vw,580px)",borderRadius:"50%",filter:"blur(130px)",background:C.b1,animation:"blobA 18s ease-in-out infinite"}}/>
          <div style={{position:"absolute",bottom:"-12%",left:"-6%",width:"clamp(250px,42vw,480px)",height:"clamp(250px,42vw,480px)",borderRadius:"50%",filter:"blur(110px)",background:C.b2,animation:"blobB 22s ease-in-out infinite"}}/>
          <div style={{position:"absolute",top:"40%",left:"20%",width:"clamp(180px,28vw,340px)",height:"clamp(180px,28vw,340px)",borderRadius:"50%",filter:"blur(90px)",background:C.b3,animation:"blobC 14s ease-in-out infinite"}}/>
        </div>
      )}

      <Toasts list={toasts} rm={rmToast}/>


      {/* ════════════════════════════════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════════════════════════════════ */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,padding:"8px 10px"}}>
        <div style={{maxWidth:1280,margin:"0 auto",display:"flex",alignItems:"stretch",gap:5,height:52,minWidth:0}}>

          {/* LEFT — Progreso del semestre (hidden on mobile) */}
          <div className="g nav-left" style={{display:"flex",alignItems:"center",gap:10,padding:"0 14px 0 12px",borderRadius:18,flex:"1 1 auto",minWidth:0,overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,.35)"}}>
            <div style={{width:32,height:32,borderRadius:10,background:C.acc+"22",border:"1px solid "+C.acc+"33",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <BookOpen size={14} style={{color:C.acc}}/>
            </div>
            <div style={{minWidth:0,flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
                <span style={{fontSize:".72rem",fontWeight:800,color:C.tm,lineHeight:1}}>{uSubjIds.length} materias</span>
                <span style={{fontSize:".6rem",fontWeight:700,color:C.acc}}>{donePct}%</span>
              </div>
              <div style={{height:3,borderRadius:9999,background:C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.08)",overflow:"hidden"}}>
                <div style={{height:"100%",borderRadius:9999,background:C.acc,width:donePct+"%",transition:"width .6s ease"}}/>
              </div>
              <span style={{fontSize:".52rem",color:C.td,marginTop:2,display:"block"}}>{gPending.length} tareas pendientes</span>
            </div>
          </div>

          {/* CENTER — Reloj + clase actual */}
          <div className="g nav-center" style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:12,borderRadius:18,padding:"0 16px",boxShadow:"0 4px 20px rgba(0,0,0,.35)"}}>
            {/* Clock */}
            <div style={{textAlign:"center"}}>
              <div className="mono" style={{fontSize:"1.2rem",fontWeight:500,color:C.tm,letterSpacing:".06em",lineHeight:1}}>
                {fmt2(ct.getHours())}:{fmt2(ct.getMinutes())}
                <span style={{fontSize:".72rem",color:C.td,marginLeft:1}}>:{fmt2(ct.getSeconds())}</span>
              </div>
              <div style={{fontSize:".56rem",color:C.td,marginTop:2,textTransform:"uppercase",letterSpacing:".1em",fontWeight:700}}>
                {ct.toLocaleDateString("es-MX",{weekday:"short",day:"numeric",month:"short"})}
                {sim&&<span style={{marginLeft:5,background:"#ef4444",color:"#fff",padding:"0 4px",borderRadius:3}}>SIM</span>}
              </div>
            </div>
            {/* Divider */}
            <div style={{width:1,height:28,background:C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)"}}/>
            {/* Current class */}
            <div className="nb-class-info" style={{textAlign:"center",minWidth:0,flex:1,maxWidth:160}}>
              {curCls?(
                <>
                  <div style={{display:"flex",alignItems:"center",gap:4,justifyContent:"center",marginBottom:2}}>
                    <span className="pulse" style={{width:5,height:5,borderRadius:"50%",background:C.acc,display:"inline-block",boxShadow:`0 0 4px ${C.acc}`}}/>
                    <span style={{fontSize:".5rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".1em",color:C.acc}}>En curso</span>
                  </div>
                  <p style={{fontSize:".68rem",fontWeight:700,color:C.tm,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{curCls.name.split(" ")[0]}</p>
                </>
              ):(
                <>
                  <div style={{fontSize:".5rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:2}}>Siguiente</div>
                  <p style={{fontSize:".68rem",fontWeight:700,color:C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nxtCls?nxtCls.name.split(" ")[0]:"Libre"}</p>
                </>
              )}
            </div>
          </div>

          {/* MOBILE CLOCK */}
          <div className="g mobile-clock" style={{display:"none",alignItems:"center",justifyContent:"center",gap:8,
            padding:"0 12px",borderRadius:18,flex:"1 1 auto",overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,.35)"}}>
            <div style={{textAlign:"center"}}>
              <div className="mono" style={{fontSize:"1.08rem",fontWeight:700,color:C.tm,letterSpacing:".05em",lineHeight:1}}>
                {fmt2(ct.getHours())}:{fmt2(ct.getMinutes())}
                <span style={{fontSize:".65rem",color:C.td,marginLeft:1}}>:{fmt2(ct.getSeconds())}</span>
              </div>
              <div style={{fontSize:".5rem",color:C.td,textTransform:"uppercase",letterSpacing:".08em",fontWeight:700,marginTop:2}}>
                {ct.toLocaleDateString("es-MX",{weekday:"short",day:"numeric"})}
                {sim&&<span style={{marginLeft:4,background:"#ef4444",color:"#fff",padding:"0 3px",borderRadius:2}}>SIM</span>}
              </div>
            </div>
          </div>

          {/* RIGHT — User card only */}
          <div className="g" style={{display:"flex",alignItems:"center",gap:0,borderRadius:18,flex:"0 0 auto",overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,.35)",flexShrink:0}}>

            {/* Search button (Cmd+K) */}
            <button onClick={()=>{setCmdOpen(true);setCmdQ("");setCmdIdx(0);}}
              title="Buscar (Ctrl+K)"
              style={{
                display:"flex",alignItems:"center",gap:7,
                padding:"0 14px",height:"100%",
                background:"transparent",border:"none",cursor:"pointer",
                color:C.td,
                borderRight:`1px solid ${C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.06)"}`,
                transition:"background .15s"}}
              onMouseEnter={e=>e.currentTarget.style.background=C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.03)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <Search size={13}/>
              <span className="nb-right-labels" style={{
                fontSize:".58rem",fontWeight:700,letterSpacing:".04em",
                background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",
                padding:"2px 6px",borderRadius:5,
                border:`1px solid ${C.bdr}`,
                color:C.td,whiteSpace:"nowrap"}}>⌘K</span>
            </button>

            {/* Notifications bell */}
            {(()=>{
              const now = new Date();
              const todayStr = now.toISOString().slice(0,10);
              const overdue  = tasks.filter(t=>!t.done&&t.due&&t.due<todayStr).length;
              const dueToday = tasks.filter(t=>!t.done&&t.due===todayStr).length;
              const soon     = tasks.filter(t=>{
                if(t.done||!t.due)return false;
                const d = new Date(t.due+"T23:59");
                const diff = Math.ceil((d-now)/86400000);
                return diff>=1 && diff<=3;
              }).length;
              const absences = Object.values(details).filter(d=>d.absences>=3).length;
              const count = overdue + dueToday + soon + absences;
              const urgent = overdue>0 || absences>0 || dueToday>0;
              return(
                <button onClick={()=>setShowNotifs(v=>!v)}
                  title="Alertas"
                  style={{
                    display:"flex",alignItems:"center",justifyContent:"center",
                    padding:"0 12px",height:"100%",position:"relative",
                    background:showNotifs?(C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.04)"):"transparent",
                    border:"none",cursor:"pointer",
                    color:urgent&&!showNotifs?"#f87171":C.td,
                    borderRight:`1px solid ${C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.06)"}`,
                    transition:"background .15s"}}>
                  <Bell size={14} style={urgent?{filter:`drop-shadow(0 0 3px ${count>0?"#f8717188":"transparent"})`}:{}}/>
                  {count>0&&(
                    <span style={{
                      position:"absolute",top:8,right:7,
                      minWidth:14,height:14,padding:"0 3px",
                      background:urgent?"#ef4444":C.acc,
                      color:"#fff",
                      fontSize:".5rem",fontWeight:900,
                      borderRadius:999,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      border:`1.5px solid ${C.bg}`,
                      boxShadow:`0 0 6px ${urgent?"#f87171":C.acc}77`}}>
                      {count>9?"9+":count}
                    </span>
                  )}
                </button>
              );
            })()}

            {/* User card */}
            <div onClick={()=>{setShowProf(true);setProfTab("perfil");}} style={{display:"flex",alignItems:"center",gap:9,padding:"0 14px 0 12px",height:"100%",cursor:"pointer",position:"relative",transition:"background .15s"}}
              onMouseEnter={e=>e.currentTarget.style.background=C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.03)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>

              {/* Avatar with user ring */}
              <div style={{position:"relative",flexShrink:0}}>
                {(()=>{const nr=getRingGrad(user?.ring||"pink");return(<>
                <div style={{position:"absolute",inset:-2,borderRadius:12,
                  background:`linear-gradient(135deg,${nr.a},${nr.b})`,
                  opacity:.75,filter:"blur(2px)"}}/>
                <div style={{position:"relative",width:34,height:34,borderRadius:11,
                  background:C.dark===false?"rgba(0,0,0,.06)":"#09090b",
                  border:`1.5px solid ${nr.a}55`,
                  overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",
                  boxShadow:`0 0 8px ${nr.a}44`}}>
                  {user?.avatar
                    ?<img src={user.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    :<span style={{fontWeight:900,fontSize:".85rem",
                        background:`linear-gradient(135deg,${nr.a},${nr.b})`,
                        WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>}
                </div>
                <div style={{position:"absolute",bottom:-1,right:-1,width:8,height:8,borderRadius:"50%",
                  background:"#10b981",border:`1.5px solid ${C.bg}`,boxShadow:"0 0 4px #10b98188"}}/>
                </>);})()}
              </div>

              {/* Name + career */}
              <div className="nb-right-labels" style={{minWidth:0}}>
                <p style={{fontSize:".78rem",fontWeight:800,color:C.tm,lineHeight:1,whiteSpace:"nowrap",
                    overflow:"hidden",textOverflow:"ellipsis",maxWidth:90,marginBottom:3}}>
                  {user?.name?.split(" ")[0]}
                </p>
                <span style={{fontSize:".52rem",fontWeight:600,color:C.td,whiteSpace:"nowrap",
                  textTransform:"uppercase",letterSpacing:".07em"}}>
                  {user?.career} · {user?.semester}° sem
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ════════════════════════════════════════════════════════════════════
          CONTENT — switched by section
      ════════════════════════════════════════════════════════════════════ */}
      <div className="main-content" style={{position:"relative",zIndex:2,maxWidth:1280,margin:"0 auto",padding:"90px 13px 16px"}}>

        {/* ── HOME SECTION ────────────────────────────────────────────────── */}
        {section==="home"&&(
          <div className="fu">
            {/* Header */}
            <div style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
                <h1 style={{fontWeight:900,fontSize:"clamp(1.7rem,4.5vw,2.8rem)",letterSpacing:"-.04em",lineHeight:1.05,marginBottom:6}}>
                  {greet()},&nbsp;<span style={{color:C.acc}}>{user.name.split(" ")[0]}</span>
                </h1>
                {/* Streak chip */}
                {(()=>{
                  // Count consecutive days with at least 1 completed task
                  let streak = 0;
                  const today = new Date(); today.setHours(0,0,0,0);
                  for(let i=0;i<60;i++){
                    const d = new Date(today); d.setDate(d.getDate()-i);
                    const start = d.getTime(); const end = start+86400000;
                    const hadActivity = tasks.some(t=>t.done && t.doneAt && t.doneAt>=start && t.doneAt<end);
                    if(!hadActivity && i>0) break;
                    if(hadActivity) streak++;
                    else if(i===0) { /* today — don't break yet */ }
                    else break;
                  }
                  if(streak<2) return null;
                  const col = streak>=14?"#fbbf24":streak>=7?"#f97316":"#a78bfa";
                  return(
                    <div style={{
                      display:"flex",alignItems:"center",gap:5,
                      padding:"6px 12px",borderRadius:999,
                      background:`${col}14`,
                      border:`1px solid ${col}30`,
                      flexShrink:0,marginTop:4}}>
                      <Flame size={13} style={{color:col}}/>
                      <span style={{fontWeight:900,fontSize:".72rem",color:col}}>{streak}</span>
                      <span style={{fontSize:".62rem",color:col,opacity:.8,fontWeight:600}}>días</span>
                    </div>
                  );
                })()}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,color:C.td,fontSize:".82rem",fontWeight:500}}>
                {gPending.length>0
                  ?<><span className="pulse" style={{width:6,height:6,borderRadius:"50%",background:"#f87171",display:"inline-block",flexShrink:0}}/>
                    <span><strong style={{color:C.tm}}>{gPending.length}</strong> tarea{gPending.length!==1?"s":""} pendiente{gPending.length!==1?"s":""}</span></>
                  :<><CheckCircle size={13} style={{color:"#57f287",flexShrink:0}}/><span style={{color:"#57f287",fontWeight:600}}>Todo al día — bien jugado.</span></>}
              </div>
            </div>

            {/* Onboarding CTA — sin horario cargado */}
            {uSubjIds.length===0&&(
              <div className="g" style={{borderRadius:18,padding:"18px 20px",marginBottom:16,position:"relative",overflow:"hidden",
                border:`1px solid ${C.acc}35`,
                background:`linear-gradient(135deg,${C.acc}12,${C.acc}04)`}}>
                <div style={{position:"absolute",top:-20,right:-20,width:120,height:120,borderRadius:"50%",
                  background:`radial-gradient(circle,${C.acc}18,transparent 70%)`,pointerEvents:"none"}}/>
                <div style={{position:"relative",display:"flex",alignItems:"flex-start",gap:14,flexWrap:"wrap"}}>
                  <div style={{width:44,height:44,borderRadius:12,flexShrink:0,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    background:`${C.acc}22`,border:`1px solid ${C.acc}44`}}>
                    <CalendarDays size={20} style={{color:C.acc}}/>
                  </div>
                  <div style={{flex:1,minWidth:200}}>
                    <p style={{fontWeight:900,fontSize:"1rem",marginBottom:3}}>Carga tu horario para empezar</p>
                    <p style={{fontSize:".78rem",color:C.td,lineHeight:1.5,marginBottom:10}}>
                      Agrega tus materias, profesores y horas. Luego todo lo demás — tareas, apuntes, calificaciones — se organiza por materia automáticamente.
                    </p>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                      <button onClick={()=>setShowSched(true)} className="acc-bg"
                        style={{display:"inline-flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:10,
                          border:"none",fontWeight:800,fontSize:".78rem",cursor:"pointer"}}>
                        <Plus size={13}/>Abrir editor
                      </button>
                      <button onClick={()=>{setCmdOpen(true);setCmdQ("");}}
                        style={{display:"inline-flex",alignItems:"center",gap:6,padding:"9px 14px",borderRadius:10,
                          border:`1px solid ${C.bdr}`,background:"transparent",color:C.td,
                          fontWeight:700,fontSize:".76rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                        <Search size={12}/>Buscar acciones (⌘K)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Day progress strip — compact info row */}
            {todayCls.length>0&&(()=>{
              const hr=ct.getHours()+ct.getMinutes()/60;
              const done=todayCls.filter(c=>c.e<=hr).length;
              const inProg=todayCls.filter(c=>c.s<=hr&&c.e>hr).length;
              const pctDay=Math.round((done/todayCls.length)*100);
              return(
                <div style={{marginBottom:18,padding:"12px 16px",borderRadius:14,
                  background:C.dark===false?"rgba(255,255,255,.7)":C.panel,
                  border:`1px solid ${inProg>0?C.acc+"33":C.bdr}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <div style={{display:"flex",alignItems:"center",gap:7}}>
                      {inProg>0&&<span className="pulse" style={{width:6,height:6,borderRadius:"50%",background:C.acc,display:"inline-block",boxShadow:`0 0 5px ${C.acc}`,flexShrink:0}}/>}
                      <span style={{fontSize:".68rem",fontWeight:700,color:C.tm}}>
                        {inProg>0?"Clase en curso":"Progreso del día"}
                      </span>
                    </div>
                    <span style={{fontSize:".65rem",fontWeight:800,color:inProg>0?C.acc:C.td}}>
                      {done}/{todayCls.length} · {pctDay}%
                    </span>
                  </div>
                  <div style={{height:4,borderRadius:9999,overflow:"hidden",background:C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.07)"}}>
                    <div style={{height:"100%",borderRadius:9999,
                      background:`linear-gradient(90deg,${C.acc},${C.acc}bb)`,
                      width:`${pctDay}%`,transition:"width 1s cubic-bezier(.25,.8,.25,1)",
                      boxShadow:`0 0 6px ${C.acc}55`}}/>
                  </div>
                </div>
              );
            })()}

            {/* Stats row — 4 meaningful quick-view cards */}
            {(()=>{
              const overdueCount=tasks.filter(t=>!t.done&&t.due&&new Date(t.due+"T23:59")<new Date()).length;
              const doneCount=tasks.filter(t=>t.done).length;
              const st=[
                {l:"Clases hoy",   v:todayCls.length,        sub:curCls?"En curso ahora":"Sin clases activas",    ico:<CalendarDays size={14}/>, col:C.acc},
                {l:"Pendientes",   v:gPending.length,         sub:overdueCount>0?`⚠ ${overdueCount} vencida${overdueCount!==1?"s":""}`:gPending.length===0?"¡Todo listo!":"Sin vencer",ico:<ClipboardList size={14}/>,col:gPending.length===0?"#57f287":overdueCount>0?"#f87171":"#fbbf24"},
                {l:"Completadas",  v:doneCount,               sub:`${donePct}% del total`,                       ico:<CheckCircle size={14}/>,  col:"#57f287"},
                {l:"Materias",     v:uSubjIds.length,         sub:"este semestre",                               ico:<BookOpen size={14}/>,     col:"#a78bfa"},
              ];
              return(
                <div className="stats-row" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:8,marginBottom:20}}>
                  {st.map((s,i)=>(
                    <div key={i} style={{borderRadius:14,padding:"14px 14px 12px",
                        background:C.dark===false?"rgba(255,255,255,.72)":C.panel,
                        border:`1px solid ${s.col}28`,
                        boxShadow:C.dark===false?`0 2px 8px rgba(0,0,0,.07)`:`inset 0 1px 0 rgba(255,255,255,.04)`}}>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                        <div style={{width:30,height:30,borderRadius:9,background:`${s.col}18`,display:"flex",alignItems:"center",justifyContent:"center",color:s.col}}>{s.ico}</div>
                        <span style={{fontSize:"1.5rem",fontWeight:900,color:C.tm,lineHeight:1,letterSpacing:"-.03em"}}>{s.v}</span>
                      </div>
                      <p style={{fontSize:".7rem",fontWeight:700,color:C.tm,marginBottom:2}}>{s.l}</p>
                      <p style={{fontSize:".58rem",color:s.col,fontWeight:600,opacity:.8}}>{s.sub}</p>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* ── WEEKLY STATS PANEL — completion chart + subject distribution */}
            {uSubjIds.length>0&&tasks.filter(t=>t.done).length>0&&(()=>{
              // Build last 7 days completion data
              const now=new Date();
              const days=[];
              for(let i=6;i>=0;i--){
                const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);
                const dateStr=d.toISOString().slice(0,10);
                const count=tasks.filter(t=>{
                  if(!t.done||!t.doneAt)return false;
                  const dt=new Date(t.doneAt).toISOString().slice(0,10);
                  return dt===dateStr;
                }).length;
                days.push({
                  date:d,
                  count,
                  label:d.toLocaleDateString("es-MX",{weekday:"short"}).slice(0,2),
                  dayNum:d.getDate(),
                  isToday:i===0
                });
              }
              const maxCount=Math.max(1,...days.map(d=>d.count));
              const total7d=days.reduce((a,b)=>a+b.count,0);
              const avg=Math.round(total7d/7*10)/10;

              // Build subject distribution (pending tasks)
              const bySubject={};
              tasks.filter(t=>!t.done).forEach(t=>{
                bySubject[t.sid]=(bySubject[t.sid]||0)+1;
              });
              const subjEntries=Object.entries(bySubject)
                .map(([sid,c])=>({sid,c,name:sched.find(x=>x.sid===sid)?.name||sid,color:getSubjColor(sid).solid}))
                .sort((a,b)=>b.c-a.c).slice(0,5);
              const subjTotal=subjEntries.reduce((a,b)=>a+b.c,0);

              return(
                <div className="home-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(280px,100%),1fr))",gap:10,marginBottom:18}}>

                  {/* Mini bar chart: productivity last 7 days */}
                  <div className="g" style={{borderRadius:16,padding:"14px 16px 14px"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <TrendingUp size={13} style={{color:"#57f287"}}/>
                        <span style={{fontSize:".7rem",fontWeight:800,color:C.tm}}>Productividad · 7d</span>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <p style={{fontSize:"1.15rem",fontWeight:900,color:C.tm,lineHeight:1}}>{total7d}</p>
                        <p style={{fontSize:".52rem",color:C.td,fontWeight:600,textTransform:"uppercase",letterSpacing:".06em",marginTop:1}}>
                          {avg} promedio/día
                        </p>
                      </div>
                    </div>
                    {/* Bars */}
                    <div style={{display:"flex",alignItems:"flex-end",gap:4,height:70,marginBottom:6}}>
                      {days.map((d,i)=>{
                        const pct=(d.count/maxCount)*100;
                        const barCol=d.count===0?(C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.06)"):d.isToday?C.acc:"#57f287";
                        return(
                          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                            <div style={{flex:1,width:"100%",display:"flex",alignItems:"flex-end",position:"relative"}}>
                              <div style={{
                                width:"100%",
                                height:d.count===0?4:`${Math.max(6,pct)}%`,
                                borderRadius:"5px 5px 2px 2px",
                                background:d.count===0?barCol:`linear-gradient(180deg,${barCol},${barCol}88)`,
                                transition:"all .3s",
                                boxShadow:d.count>0&&d.isToday?`0 0 6px ${barCol}66`:"none",
                                position:"relative"}}>
                                {d.count>0&&(
                                  <span style={{
                                    position:"absolute",top:-14,left:"50%",transform:"translateX(-50%)",
                                    fontSize:".56rem",fontWeight:900,color:barCol,whiteSpace:"nowrap"}}>
                                    {d.count}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {/* Day labels */}
                    <div style={{display:"flex",gap:4}}>
                      {days.map((d,i)=>(
                        <div key={i} style={{
                          flex:1,textAlign:"center",
                          fontSize:".54rem",fontWeight:d.isToday?900:600,
                          color:d.isToday?C.acc:C.td,
                          textTransform:"uppercase",letterSpacing:".04em"}}>
                          {d.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subject distribution */}
                  <div className="g" style={{borderRadius:16,padding:"14px 16px 14px"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <BookOpen size={13} style={{color:"#a78bfa"}}/>
                        <span style={{fontSize:".7rem",fontWeight:800,color:C.tm}}>Carga por materia</span>
                      </div>
                      <span style={{fontSize:".6rem",fontWeight:700,color:C.td}}>
                        {subjTotal} pend{subjTotal!==1?"s":""}
                      </span>
                    </div>
                    {subjEntries.length===0?(
                      <div style={{padding:"14px 8px",textAlign:"center"}}>
                        <CheckCircle size={22} style={{color:"#57f287",margin:"0 auto 6px",display:"block",opacity:.5}}/>
                        <p style={{fontSize:".72rem",color:C.td,fontWeight:600}}>Sin pendientes · buen trabajo</p>
                      </div>
                    ):(
                      <div style={{display:"flex",flexDirection:"column",gap:7}}>
                        {subjEntries.map(s=>{
                          const pct=Math.round((s.c/subjTotal)*100);
                          return(
                            <div key={s.sid} onClick={()=>{const c=sched.find(x=>x.sid===s.sid);if(c){setSelCls(c);setMTab("tasks");setShowDone(false);}}}
                              style={{cursor:"pointer"}}>
                              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
                                <span style={{fontSize:".68rem",fontWeight:700,color:C.tm,
                                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"70%"}}>
                                  {s.name.split(" ").slice(0,3).join(" ")}
                                </span>
                                <span style={{fontSize:".6rem",fontWeight:700,color:s.color}}>
                                  {s.c} · {pct}%
                                </span>
                              </div>
                              <div style={{height:5,borderRadius:999,
                                background:C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.05)",
                                overflow:"hidden"}}>
                                <div style={{
                                  height:"100%",width:`${pct}%`,
                                  background:`linear-gradient(90deg,${s.color},${s.color}aa)`,
                                  borderRadius:999,
                                  transition:"width .5s"}}/>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </div>
              );
            })()}

            {/* Clase actual + Tareas pendientes */}
            <div className="home-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(300px,100%),1fr))",gap:12,marginBottom:18}}>

              {/* Tarjeta: Clase Actual */}
              <div className="g" style={{borderRadius:22,padding:24,position:"relative",overflow:"hidden",minHeight:240}}>
                <div style={{position:"absolute",inset:0,opacity:.22,transition:"all 1.2s",background:curCls?`linear-gradient(135deg,${getSubjColor(curCls.sid).solid}22,${getSubjColor(curCls.sid).solid}08)`:"transparent"}}/>
                <div style={{position:"relative",zIndex:1,height:"100%",display:"flex",flexDirection:"column"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:9999,
                        background:curCls?`${C.acc}18`:"rgba(255,255,255,.04)",
                        border:`1px solid ${curCls?C.acc+"33":"rgba(255,255,255,.07)"}`}}>
                      {curCls&&<span className="pulse" style={{width:5,height:5,borderRadius:"50%",background:C.acc,display:"inline-block",boxShadow:`0 0 5px ${C.acc}`}}/>}
                      <span style={{fontSize:".6rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".1em",color:curCls?C.acc:C.td}}>
                        {curCls?"Clase en Curso":"Sin Clase Ahora"}
                      </span>
                    </div>
                    {curCls&&(
                      <div style={{textAlign:"right"}}>
                        <p className="mono" style={{fontWeight:700,fontSize:"1.5rem",color:C.tm,lineHeight:1}}>{minsLeft(curCls)}<span style={{fontSize:".7rem",fontWeight:500,color:C.td,marginLeft:3}}>min</span></p>
                        <p style={{fontSize:".56rem",color:C.td,fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",marginTop:1}}>Restantes</p>
                      </div>
                    )}
                  </div>

                  {curCls?(
                    <>
                      <h2 style={{fontWeight:900,fontSize:"clamp(1.2rem,2.5vw,1.9rem)",letterSpacing:"-.03em",lineHeight:1.1,marginBottom:12,flex:0}}>{curCls.name}</h2>
                      <div className="pbar" style={{marginBottom:14}}><div className="pfill" style={{width:`${prog(curCls)}%`}}/></div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:12,marginBottom:14}}>
                        {[{i:<MapPin size={11}/>,l:"Aula",v:fmtRoom(curCls.bldg,curCls.room)},{i:<User size={11}/>,l:"Profesor",v:curCls.prof.split(" ").slice(0,2).join(" ")}].map((d,i)=>(
                          <div key={i} style={{display:"flex",alignItems:"center",gap:7}}>
                            <div style={{width:26,height:26,borderRadius:7,background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",color:C.acc}}>{d.i}</div>
                            <div><p style={{fontSize:".52rem",color:C.td,fontWeight:700,textTransform:"uppercase",letterSpacing:".08em"}}>{d.l}</p><p style={{fontSize:".78rem",fontWeight:700}}>{d.v}</p></div>
                          </div>
                        ))}
                      </div>
                      {/* Quick actions for current class */}
                      <div style={{display:"flex",gap:6,marginTop:"auto",paddingTop:10,borderTop:`1px solid ${C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.05)"}`}}>
                        <button onClick={()=>{createNote(curCls.sid);setSect("stats");}}
                          style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,
                            padding:"7px 10px",borderRadius:9,border:`1px solid ${getSubjColor(curCls.sid).solid}35`,
                            background:`${getSubjColor(curCls.sid).solid}12`,color:getSubjColor(curCls.sid).solid,
                            fontWeight:700,fontSize:".68rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                          <Plus size={11}/>Apunte
                        </button>
                        <button onClick={()=>{setSelCls(curCls);setMTab("tasks");setShowDone(false);}}
                          style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,
                            padding:"7px 10px",borderRadius:9,border:`1px solid ${C.bdr}`,
                            background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.04)",color:C.tm,
                            fontWeight:700,fontSize:".68rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                          <CheckSquare size={11}/>Tareas
                        </button>
                        <button onClick={()=>{setSelCls(curCls);setMTab("notes");}}
                          style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,
                            padding:"7px 10px",borderRadius:9,border:`1px solid ${C.bdr}`,
                            background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.04)",color:C.tm,
                            fontWeight:700,fontSize:".68rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                          <BookMarked size={11}/>Ver
                        </button>
                      </div>
                    </>
                  ):(
                    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center"}}>
                      {(()=>{
                        const h = ct.getHours();
                        const dow = ct.getDay(); // 0=Sun, 6=Sat
                        // Determine context
                        let icon=<Coffee size={20} style={{color:C.td}}/>;
                        let title="Tiempo Libre";
                        let subtitle=null;
                        if(dow===0||dow===6){
                          icon=<Coffee size={20} style={{color:C.td}}/>;
                          title = "Fin de semana";
                          subtitle = "Disfruta tu descanso";
                        } else if(h<7){
                          icon=<Clock size={20} style={{color:C.td}}/>;
                          title = "Madrugada";
                          subtitle = "Las clases empiezan en breve";
                        } else if(h>=22){
                          icon=<Clock size={20} style={{color:C.td}}/>;
                          title = "Buenas noches";
                          subtitle = "Hora de descansar";
                        } else if(!nxtCls){
                          icon=<CheckCircle size={20} style={{color:"#34d399"}}/>;
                          title = "Día terminado";
                          subtitle = "No tienes más clases hoy";
                        }
                        return(
                          <>
                            <div className="flt" style={{width:48,height:48,borderRadius:"50%",
                              background:C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)",
                              display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10,
                              border:`1px solid ${C.bdr}`}}>{icon}</div>
                            <p style={{fontWeight:800,fontSize:"1rem",marginBottom:4}}>{title}</p>
                            {subtitle&&!nxtCls&&<p style={{fontSize:".7rem",color:C.td,marginBottom:4}}>{subtitle}</p>}
                            {nxtCls&&<p style={{fontSize:".78rem",color:C.td}}>Próxima clase en</p>}
                            {nxtCls&&(
                              <p className="mono" style={{fontSize:"1.6rem",fontWeight:700,color:C.acc,letterSpacing:".04em",marginTop:4}}>{countdown(secsToNext)}</p>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {nxtCls&&(
                    <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.05)"}`,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
                      <button onClick={()=>{setSelCls(nxtCls);setMTab("tasks");setShowDone(false);}}
                        style={{flex:1,display:"flex",alignItems:"center",gap:6,padding:"4px 2px",
                          background:"transparent",border:"none",cursor:"pointer",color:C.td,fontSize:".8rem",
                          fontFamily:"'DM Sans',sans-serif",textAlign:"left"}}>
                        <ArrowRight size={11}/>
                        <span style={{fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",fontSize:".58rem"}}>Siguiente:</span>
                        <span style={{fontWeight:700,color:C.tm,maxWidth:170,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nxtCls.name}</span>
                      </button>
                      <span className="mono" style={{fontSize:".7rem",color:C.td,background:C.dark===false?"rgba(0,0,0,.06)":"rgba(0,0,0,.28)",padding:"2px 6px",borderRadius:5,flexShrink:0}}>{nxtCls.s}:00</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Pending tasks panel */}
              <div className="g" style={{borderRadius:22,padding:22,display:"flex",flexDirection:"column"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                      <ClipboardList size={14} style={{color:C.acc}}/>
                      <p style={{fontSize:".68rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td}}>Pendientes</p>
                    </div>
                    <p style={{fontWeight:900,fontSize:"1.8rem",lineHeight:1,letterSpacing:"-.03em"}}>
                      {gPending.length}
                      <span style={{fontSize:".85rem",fontWeight:500,color:C.td,marginLeft:5}}>tarea{gPending.length!==1?"s":""}</span>
                    </p>
                  </div>
                  {tasks.length>0&&(
                    <div style={{textAlign:"right"}}>
                      <span style={{fontSize:".78rem",fontWeight:800,color:C.acc}}>{donePct}%</span>
                      <p style={{fontSize:".54rem",color:C.td,marginBottom:4}}>completado</p>
                      <div className="pbar" style={{width:52}}><div className="pfill" style={{width:`${donePct}%`}}/></div>
                    </div>
                  )}
                </div>
                <div className="hs" style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:5}}>
                  {/* Sort by urgency: overdue first, then by due date */}
                  {gPending.length>0?(()=>{
                    const now=new Date();
                    const sorted=[...gPending].sort((a,b)=>{
                      const da=a.due?new Date(a.due+"T23:59"):null;
                      const db=b.due?new Date(b.due+"T23:59"):null;
                      if(da&&da<now&&!(db&&db<now))return -1;
                      if(db&&db<now&&!(da&&da<now))return 1;
                      if(da&&db)return da-db;
                      if(da)return -1; if(db)return 1;
                      return 0;
                    });
                    return sorted.slice(0,8).map(t=>{
                    const sub=sched.find(c=>c.sid===t.sid);
                        const TI=t.type==="project"?Briefcase:t.type==="exam"?FileText:CheckSquare;
                    const tc=t.type==="project"?"#a78bfa":t.type==="exam"?"#f87171":C.td;
                    const sc=getSubjColor(t.sid);
                    return(
                      <div key={t.id} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 11px",borderRadius:11,background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.03)",border:`1px solid ${C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.04)"}`,cursor:"pointer",position:"relative",overflow:"hidden",transition:"border-color .18s"}}
                        onClick={e=>{e.stopPropagation();if(sub){setSelCls(sub);setMTab("tasks");setShowDone(false);}}}>
                        <div style={{width:3,height:"100%",position:"absolute",left:0,top:0,background:sc.solid,borderRadius:"2px 0 0 2px"}}/>
                        <button onClick={e=>{e.stopPropagation();toggleTask(t.id);}} style={{background:"none",border:"none",cursor:"pointer",color:tc,flexShrink:0,padding:0,marginLeft:6}}><TI size={16}/></button>
                        <div style={{minWidth:0,flex:1}}>
                          <p style={{fontSize:".8rem",fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.text}</p>
                          <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"}}>
                            <p style={{fontSize:".62rem",color:C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{sub?.name?.split(" ")[0]||"General"}</p>
                            {t.due&&(()=>{const d=new Date(t.due+"T23:59"),now=new Date();const diff=Math.ceil((d-now)/86400000);return diff<0?<span style={{fontSize:".54rem",fontWeight:800,color:"#f87171"}}>Vencida</span>:diff===0?<span style={{fontSize:".54rem",fontWeight:800,color:"#fbbf24"}}>⏰Hoy</span>:diff<=2?<span style={{fontSize:".54rem",fontWeight:700,color:"#fbbf24"}}>{diff}d</span>:null;})()}
                          </div>
                        </div>
                        
                      </div>
                    );
                  });})():(
                    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"16px 0"}}>
                      <div style={{width:44,height:44,borderRadius:"50%",background:"rgba(16,185,129,.1)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:8,border:"1px solid rgba(16,185,129,.14)"}}><CheckCircle size={22} style={{color:"#10b981"}}/></div>
                      <p style={{fontWeight:800,fontSize:".9rem"}}>¡Todo Listo!</p>
                      <p style={{fontSize:".72rem",color:C.td,maxWidth:150,marginTop:3,marginBottom:10}}>Sin tareas pendientes.</p>
                      <button onClick={()=>{setSect("tasks");setTplPicker&&setTplPicker(null);}} style={{
                        display:"inline-flex",alignItems:"center",gap:5,
                        padding:"6px 14px",borderRadius:9,border:"none",cursor:"pointer",
                        background:C.acc+"18",color:C.acc,
                        fontWeight:700,fontSize:".72rem",
                        fontFamily:"'DM Sans',sans-serif"}}>
                        <Plus size={11}/>Agregar tarea
                      </button>
                    </div>
                  )}
                  {gPending.length>8&&<button onClick={()=>setSect("tasks")} style={{background:"none",border:"none",cursor:"pointer",color:C.acc,fontSize:".72rem",fontWeight:700,textAlign:"center",padding:"5px 0"}}>Ver todas ({gPending.length}) →</button>}
                </div>
              </div>
            </div>

            {/* ── UPCOMING EXAMS STRIP */}
            {(()=>{
              const now=new Date();
              const upcoming=tasks.filter(t=>t.type==="exam"&&!t.done&&t.due&&new Date(t.due+"T23:59")>=now)
                .sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,4);
              if(upcoming.length===0)return null;
              return(
                <div className="g" style={{borderRadius:18,padding:"14px 16px",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <GraduationCap size={14} style={{color:C.acc}}/>
                      <span style={{fontSize:".72rem",fontWeight:800,color:C.tm}}>Exámenes próximos</span>
                    </div>
                    <button onClick={()=>setSect("tasks")} style={{background:"none",border:"none",cursor:"pointer",color:C.acc,fontSize:".65rem",fontWeight:700}}>Ver tareas →</button>
                  </div>
                  <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:2}}>
                    {upcoming.map(t=>{
                      const diff=Math.ceil((new Date(t.due+"T23:59")-now)/86400000);
                      const col=diff<=1?"#f87171":diff<=3?"#fbbf24":C.acc;
                      const cls=sched.find(x=>x.sid===t.sid);
                      return(
                        <div key={t.id} style={{flexShrink:0,background:`${col}10`,border:`1px solid ${col}28`,
                          borderRadius:12,padding:"10px 12px",minWidth:120,maxWidth:160}}>
                          <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:4}}>
                            <span style={{fontSize:"1.4rem",fontWeight:900,color:col,lineHeight:1}}>{diff}</span>
                            <span style={{fontSize:".52rem",fontWeight:700,color:col}}>días</span>
                          </div>
                          <p style={{fontSize:".68rem",fontWeight:700,color:C.tm,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:2}}>{t.text}</p>
                          <p style={{fontSize:".58rem",color:C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{cls?.name||t.sid}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* ── WEEK SECTION ─── unified card */}
            <div className="g" style={{borderRadius:22,overflow:"hidden",marginBottom:8}}>

              {/* Card header */}
              <div style={{padding:"16px 18px 14px",borderBottom:`1px solid ${C.bdr}`,
                display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
                <div>
                  <h2 style={{fontWeight:900,fontSize:"1.05rem",letterSpacing:"-.02em",color:C.tm,
                    display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
                    <CalendarDays size={15} style={{color:C.acc}}/>Horario Semanal
                  </h2>
                  <p style={{fontSize:".6rem",color:C.td,marginLeft:22}}>
                    {wDates[0]&&`${wDates[0].toLocaleDateString("es-MX",{day:"numeric",month:"short"})} – ${wDates[4]?.toLocaleDateString("es-MX",{day:"numeric",month:"short",year:"numeric"})}`}
                  </p>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:5}}>
                  {/* Week prev/next */}
                  <button onClick={()=>setWeekOff(w=>w-1)}
                    style={{width:26,height:26,borderRadius:7,
                      background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)",
                      border:`1px solid ${C.bdr}`,cursor:"pointer",color:C.td,
                      display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <ChevronLeft size={13}/>
                  </button>
                  {weekOffset!==0&&(
                    <button onClick={()=>setWeekOff(0)}
                      style={{padding:"2px 8px",borderRadius:6,background:C.acc+"22",
                        border:`1px solid ${C.acc}44`,cursor:"pointer",color:C.acc,
                        fontSize:".55rem",fontWeight:800,fontFamily:"'DM Sans',sans-serif"}}>HOY</button>
                  )}
                  <button onClick={()=>setWeekOff(w=>w+1)}
                    style={{width:26,height:26,borderRadius:7,
                      background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)",
                      border:`1px solid ${C.bdr}`,cursor:"pointer",color:C.td,
                      display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <ChevronRight size={13}/>
                  </button>
                  <div style={{width:1,height:18,background:C.bdr,margin:"0 2px"}}/>
                  <div style={{display:"flex",
                    background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)",
                    padding:2,borderRadius:9,border:`1px solid ${C.bdr}`}}>
                    {[
                    {v:"agenda",  i:<List size={12}/>,        l:"Lista"},
                    {v:"week",    i:<LayoutGrid size={12}/>,  l:"Semana"},
                    {v:"cal",     i:<CalendarDays size={12}/>,l:"Mes"},
                  ].map(b=>(
                      <button key={b.v} onClick={()=>setVMode(b.v)}
                        style={{display:"flex",alignItems:"center",gap:3,padding:"4px 9px",borderRadius:7,
                          border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
                          background:vMode===b.v?C.acc:"transparent",
                          color:vMode===b.v?C.atext:C.td,
                          fontSize:".6rem",fontWeight:700,transition:"all .18s"}}>
                        {b.i}{b.l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Day pills — ocultas en modo Calendario */}
              {vMode!=="cal"&&(
              <div style={{padding:"12px 14px 10px",borderBottom:`1px solid ${C.bdr}`}}>
                <div className="week-pills-grid">
                {SDAYS.map((day,i)=>{
                  const ia=selDay===day, it=todayName===day;
                  const date=wDates[i];
                  const dn=date?.getDate()||"";
                  const mon=date?.toLocaleDateString("es-MX",{month:"short"})||"";
                  const dayCls=sched.filter(c=>c.day===day).sort((a,b)=>a.s-b.s);
                  const hr=ct.getHours()+ct.getMinutes()/60;
                  const doneCount=dayCls.filter(c=>c.e<=hr&&it).length;
                  const activeNow=dayCls.find(c=>c.s<=hr&&c.e>hr&&it);
                  return(
                    <button key={day} className={ia?"day-pill day-pill-active":"day-pill"} onClick={()=>setSelDay(day)}
                      style={{width:"100%",padding:"12px 6px 11px",borderRadius:16,
                        border:`1.5px solid ${ia?C.acc:it?C.dark===false?"rgba(0,0,0,.15)":"rgba(255,255,255,.12)":C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.05)"}`,
                        background:ia?`linear-gradient(160deg,${C.acc}26,${C.acc}08)`:it?C.dark===false?"rgba(255,255,255,.95)":"rgba(255,255,255,.04)":C.dark===false?"rgba(255,255,255,.7)":"rgba(255,255,255,.02)",
                        boxShadow:ia?`0 0 0 1px ${C.acc}44,0 4px 20px ${C.acc}22,inset 0 1px 0 rgba(255,255,255,.08)`:it?C.dark===false?"0 2px 10px rgba(0,0,0,.08)":"0 2px 8px rgba(0,0,0,.2)":"none",
                        transition:"all .25s cubic-bezier(.16,1,.3,1)"}}>

                      {/* Day label */}
                      <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".12em",
                          color:ia?C.acc:it?C.dark===false?C.tm+"99":"rgba(255,255,255,.6)":C.dark===false?"rgba(0,0,0,.3)":"rgba(255,255,255,.3)",
                          marginBottom:5,lineHeight:1,transition:"color .28s cubic-bezier(.16,1,.3,1)"}}>
                        {day.substring(0,3)}
                      </p>

                      {/* Big date number */}
                      <p className="pill-date" style={{fontSize:"1.9rem",fontWeight:900,lineHeight:.9,letterSpacing:"-.05em",marginBottom:5,
                          color:ia?C.tm:it?C.dark===false?C.tm:"rgba(255,255,255,.8)":C.dark===false?"rgba(0,0,0,.25)":"rgba(255,255,255,.28)"}}>
                        {dn}
                      </p>

                      {/* Month */}
                      <p style={{fontSize:".5rem",fontWeight:600,textTransform:"uppercase",letterSpacing:".1em",
                          color:ia?C.acc:it?C.dark===false?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)":C.dark===false?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",
                          marginBottom:7,lineHeight:1}}>
                        {mon}
                      </p>

                      {/* Subject color dots */}
                      <div style={{display:"flex",justifyContent:"center",gap:2,flexWrap:"wrap",marginBottom:6,minHeight:8}}>
                        {dayCls.slice(0,4).map(c=>{
                          const sc=getSubjColor(c.sid);
                          const isDone=c.e<=hr&&it;
                          const isAct=activeNow?.id===c.id;
                          return(
                            <div key={c.id} style={{width:isAct?10:6,height:6,borderRadius:999,
                              background:isDone?"rgba(255,255,255,.15)":sc.solid,
                              boxShadow:isAct?`0 0 5px ${sc.solid}`:""}}/>
                          );
                        })}
                        {dayCls.length>4&&<div style={{width:4,height:6,borderRadius:999,background:"rgba(255,255,255,.12)"}}/>}
                      </div>

                      {/* Class count or TODAY badge */}
                      {it?(
                        <div style={{display:"inline-flex",alignItems:"center",gap:3,background:ia?`${C.acc}22`:"rgba(255,255,255,.06)",padding:"2px 7px",borderRadius:999,border:`1px solid ${ia?C.acc+"44":"rgba(255,255,255,.1)"}`}}>
                          <div className="pulse" style={{width:4,height:4,borderRadius:"50%",background:ia?C.acc:"rgba(255,255,255,.5)"}}/>
                          <span style={{fontSize:".46rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".14em",color:ia?C.acc:"rgba(255,255,255,.6)"}}>HOY</span>
                        </div>
                      ):(
                        <p style={{fontSize:".5rem",fontWeight:700,
                          color:C.dark===false?"rgba(0,0,0,.3)":"rgba(255,255,255,.3)",lineHeight:1}}>
                          {dayCls.length} clase{dayCls.length!==1?"s":""}
                        </p>
                      )}
                    </button>
                  );
                })}
                </div>
              </div>
              )}

              {/* Agenda / Week view — inside the card — hidden in cal mode */}
              {vMode!=="cal"&&(
              <div style={{padding:"14px 14px 16px"}}>
              {vMode==="agenda"&&(
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {dayItems.length>0?dayItems.map((item,idx)=>{
                    const pend=pendCount(item.sid);
                    const isN=curCls?.id===item.id;
                    const sc=getSubjColor(item.sid);
                    const hr=ct.getHours()+ct.getMinutes()/60;
                    const isPast=item.e<=hr&&todayName===selDay;
                    return(
                      <div key={item.id} className="fu" onClick={()=>{setSelCls(item);setMTab("tasks");setShowDone(false);}}
                        style={{borderRadius:18,overflow:"hidden",cursor:"pointer",animationDelay:`${idx*40}ms`,
                          border:`1.5px solid ${isN?C.acc:isPast?C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)":C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.07)"}`,
                          background:isN?`linear-gradient(135deg,${sc.solid}14,${C.dark===false?"rgba(0,0,0,.04)":"rgba(0,0,0,.35)"})`:isPast?C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.015)":C.dark===false?"rgba(255,255,255,.8)":"rgba(255,255,255,.03)",
                          opacity:isPast?.6:1,
                          boxShadow:isN?`0 0 24px ${sc.solid}22,0 4px 16px rgba(0,0,0,.3)`:
                                    isPast?"":"0 2px 8px rgba(0,0,0,.18)",
                          transition:"all .22s cubic-bezier(.16,1,.3,1)"}}
                        onMouseEnter={e=>{ if(!isPast){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.borderColor=isN?C.acc:sc.solid+"66";}}}
                        onMouseLeave={e=>{ e.currentTarget.style.transform="";e.currentTarget.style.borderColor=isN?C.acc:isPast?(C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)"):(C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.07)");}}>
                        <div style={{display:"flex"}}>
                          {/* Color strip */}
                          <div style={{width:5,flexShrink:0,background:isPast?C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.08)":`linear-gradient(180deg,${sc.solid},${sc.solid}55)`}}/>
                          <div style={{flex:1,padding:"13px 16px"}}>
                            {/* Top row */}
                            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,marginBottom:7}}>
                              <div style={{minWidth:0,flex:1}}>
                                {/* Badges row */}
                                <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:4,flexWrap:"wrap"}}>
                                  {isN&&(
                                    <span style={{display:"inline-flex",alignItems:"center",gap:3,fontSize:".52rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".1em",color:sc.solid,background:`${sc.solid}18`,padding:"2px 7px",borderRadius:999,border:`1px solid ${sc.solid}33`}}>
                                      <span className="pulse" style={{width:4,height:4,borderRadius:"50%",background:sc.solid}}/>AHORA
                                    </span>
                                  )}
                                  {isPast&&<span style={{fontSize:".5rem",fontWeight:700,color:C.td,textTransform:"uppercase",letterSpacing:".08em",opacity:.7}}>Terminó</span>}
                                  <span style={{fontSize:".52rem",fontWeight:700,color:C.td,background:C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)",padding:"1px 6px",borderRadius:999}}>{item.grp}</span>
                                </div>
                                {/* Class name */}
                                <h3 style={{fontWeight:800,fontSize:".92rem",lineHeight:1.2,color:isPast?C.dark===false?"rgba(0,0,0,.3)":"rgba(255,255,255,.35)":C.tm,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{item.name}</h3>
                              </div>
                              {/* Time block */}
                              <div style={{textAlign:"right",flexShrink:0}}>
                                {isN?(
                                  <div style={{textAlign:"center",background:`${sc.solid}18`,padding:"5px 8px",borderRadius:10,border:`1px solid ${sc.solid}33`}}>
                                    <p className="mono" style={{fontSize:"1.1rem",fontWeight:900,color:sc.solid,lineHeight:1}}>{minsLeft(item)}</p>
                                    <p style={{fontSize:".48rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:`${sc.solid}aa`,marginTop:1}}>min</p>
                                  </div>
                                ):(
                                  <div>
                                    <p className="mono" style={{fontSize:".95rem",fontWeight:800,color:isPast?C.dark===false?"rgba(0,0,0,.3)":"rgba(255,255,255,.25)":C.tm,lineHeight:1}}>{item.s}:00</p>
                                    <p style={{fontSize:".56rem",color:C.td,marginTop:2}}>→ {item.e}:00</p>
                                  </div>
                                )}
                              </div>
                            </div>
                            {/* Meta row */}
                            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
                              <div style={{display:"flex",alignItems:"center",gap:6,minWidth:0}}>
                                <div style={{width:5,height:5,borderRadius:"50%",background:isPast?C.dark===false?"rgba(0,0,0,.15)":"rgba(255,255,255,.15)":sc.solid,flexShrink:0}}/>
                                <span style={{fontSize:".68rem",color:isPast?C.dark===false?"rgba(0,0,0,.3)":"rgba(255,255,255,.25)":C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                  {item.prof.split(" ").slice(0,2).join(" ")} · {fmtRoom(item.bldg,item.room)}
                                </span>
                              </div>
                              <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                                {pend>0&&(
                                  <span style={{fontSize:".52rem",fontWeight:900,background:C.acc,color:C.atext,padding:"2px 7px",borderRadius:999,boxShadow:`0 0 8px ${C.acc}55`}}>
                                    {pend} ⚡
                                  </span>
                                )}
                                <div style={{width:24,height:24,borderRadius:8,background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.04)",display:"flex",alignItems:"center",justifyContent:"center",color:C.td}}><ChevronRight size={12}/></div>
                              </div>
                            </div>
                            {/* Progress bar for current class */}
                            {isN&&(
                              <div style={{marginTop:9,height:3,borderRadius:9999,overflow:"hidden",background:C.dark===false?"rgba(0,0,0,.08)":"rgba(255,255,255,.06)"}}>
                                <div style={{height:"100%",borderRadius:9999,background:`linear-gradient(90deg,${sc.solid},${sc.solid}aa)`,width:`${prog(item)}%`,transition:"width 1s",boxShadow:`0 0 6px ${sc.solid}88`}}/>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }):(
                    <div style={{borderRadius:18,padding:"44px 20px",textAlign:"center",border:`1px dashed ${C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)"}`,background:"transparent"}}>
                      <div className="flt" style={{width:56,height:56,borderRadius:18,background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.03)",border:`1px solid ${C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.06)"}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Coffee size={24} style={{color:C.td}}/></div>
                      <p style={{fontWeight:800,fontSize:"1rem",marginBottom:5,color:C.tm}}>Sin clases este día</p>
                      <p style={{fontSize:".78rem",color:C.td,lineHeight:1.5}}>Tiempo libre para avanzar,<br/>repasar o simplemente respirar.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Week Grid - rebuilt with absolute positioning */}
              {vMode==="week"&&(()=>{
                const ROW_H = 56;           // px per hour
                const LABEL_W = 44;         // px for hour labels
                const START_H = 11;         // first hour
                const END_H   = 22;         // last hour (exclusive)
                const HOURS_LIST = Array.from({length: END_H - START_H}, (_,i) => START_H + i);
                const totalH = HOURS_LIST.length * ROW_H;

                return (
                  <div className="hs" style={{overflowX:"auto",borderRadius:10}}>
                    <div style={{minWidth:560}}>

                      {/* Day headers */}
                      <div style={{display:"flex",marginLeft:LABEL_W,borderBottom:`1px solid ${C.bdr}`,paddingBottom:8,marginBottom:0}}>
                        {SDAYS.map((d,i)=>{
                          const isT=todayName===d;
                          const date=wDates[i]?.getDate()||"";
                          return(
                            <div key={d} style={{flex:1,textAlign:"center",cursor:"pointer",padding:"4px 2px",borderRadius:8,background:isT?`${C.acc}10`:"transparent"}}
                              onClick={()=>{setVMode("agenda");setSelDay(d);}}>
                              <div style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:isT?C.acc:C.td,marginBottom:2}}>
                                {d.substring(0,3)}
                                {isT&&<span className="pulse" style={{display:"inline-block",marginLeft:3,width:4,height:4,borderRadius:"50%",background:C.acc,verticalAlign:"middle"}}/>}
                              </div>
                              <div style={{fontSize:"1rem",fontWeight:900,color:isT?C.acc:C.dark===false?"rgba(0,0,0,.2)":"rgba(255,255,255,.25)",lineHeight:1}}>{date}</div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Grid body */}
                      <div style={{display:"flex",position:"relative",paddingLeft:LABEL_W,paddingRight:4,paddingTop:0}}>

                        {/* Hour labels — absolute on left */}
                        <div style={{position:"absolute",left:0,top:0,width:LABEL_W,display:"flex",flexDirection:"column"}}>
                          {HOURS_LIST.map(hr=>(
                            <div key={hr} className="mono"
                              style={{height:ROW_H,display:"flex",alignItems:"flex-start",justifyContent:"center",paddingTop:4,
                                fontSize:".58rem",fontWeight:600,color:C.td,borderTop:`1px solid ${C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)"}`}}>
                              {hr}h
                            </div>
                          ))}
                        </div>

                        {/* One column per day */}
                        {SDAYS.map(day=>{
                          const dayCls=filtered.filter(c=>c.day===day);
                          const isTodayCol=todayName===day;

                          // Current time line
                          const nowMins=ct.getHours()*60+ct.getMinutes();
                          const startMins=START_H*60;
                          const endMins=END_H*60;
                          const nowPct=(nowMins-startMins)/(endMins-startMins);
                          const showNowLine=isTodayCol&&nowMins>=startMins&&nowMins<endMins;

                          return(
                            <div key={day} style={{flex:1,position:"relative",height:totalH,borderLeft:`1px solid ${C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.04)"}`,background:isTodayCol?C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.012)":"transparent"}}>
                              {/* Hour lines */}
                              {HOURS_LIST.map((_,i)=>(
                                <div key={i} style={{position:"absolute",left:0,right:0,top:i*ROW_H,borderTop:`1px solid ${C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)"}`,pointerEvents:"none"}}/>
                              ))}

                              {/* "Now" red line */}
                              {showNowLine&&(
                                <div style={{position:"absolute",left:0,right:0,top:`${nowPct*100}%`,zIndex:10,pointerEvents:"none"}}>
                                  <div style={{height:2,background:"#ef4444",boxShadow:"0 0 6px #ef4444",position:"relative"}}>
                                    <div style={{position:"absolute",left:-4,top:"50%",transform:"translateY(-50%)",width:8,height:8,borderRadius:"50%",background:"#ef4444"}}/>
                                  </div>
                                </div>
                              )}

                              {/* Class blocks */}
                              {dayCls.map(cl=>{
                                const sc=getSubjColor(cl.sid);
                                const top=(cl.s-START_H)*ROW_H;
                                const height=(cl.e-cl.s)*ROW_H-4;
                                const isNow=curCls?.id===cl.id;
                                const pend=pendCount(cl.sid);
                                return(
                                  <div key={cl.id}
                                    onClick={()=>{setSelCls(cl);setMTab("tasks");setShowDone(false);}}
                                    style={{position:"absolute",top:top+2,left:2,right:2,height,borderRadius:9,
                                      background:`linear-gradient(160deg,${sc.solid}dd 0%,${sc.solid}88 100%)`,
                                      border:`1px solid ${isNow?"rgba(255,255,255,.3)":sc.solid+"44"}`,
                                      cursor:"pointer",overflow:"hidden",padding:"6px 7px",
                                      display:"flex",flexDirection:"column",justifyContent:"space-between",
                                      boxShadow:isNow?`0 0 12px ${sc.solid}88,inset 0 1px 0 rgba(255,255,255,.2)`:"inset 0 1px 0 rgba(255,255,255,.1)",
                                      transition:"transform .15s,box-shadow .15s",zIndex:isNow?5:2}}
                                    onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.03)";e.currentTarget.style.zIndex="20";}}
                                    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.zIndex=isNow?"5":"2";}}>

                                    {/* Shine overlay */}
                                    <div style={{position:"absolute",top:0,left:0,right:0,height:"40%",background:"linear-gradient(180deg,rgba(255,255,255,.12),transparent)",pointerEvents:"none",borderRadius:"9px 9px 0 0"}}/>

                                    <div style={{position:"relative",zIndex:1}}>
                                      <p style={{fontSize:height>70?".66rem":".56rem",fontWeight:800,color:"#fff",lineHeight:1.2,
                                        display:"-webkit-box",WebkitLineClamp:height>70?3:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>
                                        {cl.name}
                                      </p>
                                      {height>60&&(
                                        <p style={{fontSize:".5rem",color:"rgba(255,255,255,.7)",marginTop:3,
                                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                          {cl.prof.split(" ").slice(0,2).join(" ")}
                                        </p>
                                      )}
                                    </div>

                                    <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:2}}>
                                      <span style={{fontSize:".5rem",color:"rgba(255,255,255,.65)",background:"rgba(0,0,0,.22)",padding:"1px 5px",borderRadius:4,whiteSpace:"nowrap"}}>
                                        {fmtRoom(cl.bldg,cl.room)}
                                      </span>
                                      {pend>0&&(
                                        <span style={{fontSize:".5rem",fontWeight:800,background:"rgba(0,0,0,.35)",color:"#fff",padding:"1px 5px",borderRadius:999}}>
                                          {pend}⚡
                                        </span>
                                      )}
                                    </div>

                                    {/* Progress bar for current class */}
                                    {isNow&&(
                                      <div style={{position:"absolute",bottom:0,left:0,right:0,height:3,background:"rgba(0,0,0,.3)",borderRadius:"0 0 8px 8px",overflow:"hidden"}}>
                                        <div style={{height:"100%",background:"rgba(255,255,255,.7)",width:`${prog(cl)}%`,transition:"width 1s"}}/>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}
              </div>
              )}

              {/* ═══ MODO CALENDARIO ═══ */}
              {vMode==="cal"&&(()=>{
                const baseYear   = ct.getFullYear();
                const baseMonth  = ct.getMonth();
                const viewDate   = new Date(baseYear, baseMonth+calOffset, 1);
                const year       = viewDate.getFullYear();
                const month      = viewDate.getMonth();
                const firstDow   = viewDate.getDay();
                const leadDays   = firstDow===0 ? 6 : firstDow-1;
                const daysInMonth= new Date(year, month+1, 0).getDate();
                const isCurrentMonth = calOffset===0;
                const todayNum   = ct.getDate();
                const monthKey   = year+"-"+String(month+1).padStart(2,"0");

                const byDate = {};
                tasks.forEach(t=>{
                  if(!t.due) return;
                  if(t.due.slice(0,7)!==monthKey) return;
                  const d = parseInt(t.due.slice(8,10));
                  if(!byDate[d]) byDate[d]=[];
                  byDate[d].push(t);
                });

                const cells = [];
                for(let i=0;i<leadDays;i++) cells.push({empty:true,key:"e"+i});
                for(let d=1;d<=daysInMonth;d++) cells.push({empty:false,key:"d"+d,day:d});

                const monthName    = viewDate.toLocaleDateString("es-MX",{month:"long"});
                const monthPending = tasks.filter(t=>t.due&&t.due.slice(0,7)===monthKey&&!t.done).length;
                const monthDone    = tasks.filter(t=>t.due&&t.due.slice(0,7)===monthKey&&t.done).length;
                const monthExams   = tasks.filter(t=>t.due&&t.due.slice(0,7)===monthKey&&t.type==="exam"&&!t.done).length;

                const effectiveSelDay = calSelDay && calSelDay.y===year && calSelDay.m===month
                  ? calSelDay.d
                  : (isCurrentMonth ? todayNum : null);
                const selDayData = effectiveSelDay ? (byDate[effectiveSelDay]||[]) : [];

                const selDateObj = effectiveSelDay ? new Date(year, month, effectiveSelDay) : null;
                const selDayDow  = selDateObj ? selDateObj.toLocaleDateString("es-MX",{weekday:"long"}) : "";
                const selDayLabel= selDateObj ? selDateObj.toLocaleDateString("es-MX",{day:"numeric",month:"long"}) : "";
                const isSelToday = isCurrentMonth && effectiveSelDay===todayNum;
                const isSelPast  = selDateObj && new Date(year,month,effectiveSelDay+1).getTime() < Date.now();
                const dayLetters = ["L","M","M","J","V","S","D"];

                return(
                  <div className="cal-layout" style={{
                    display:"grid",
                    gridTemplateColumns:"minmax(0,1fr) 260px",
                    gap:0,
                    borderTop:`1px solid ${C.bdr}`}}>

                    {/* ─── Grid del mes ─── */}
                    <div style={{padding:"14px 16px 16px",borderRight:`1px solid ${C.bdr}`}}>

                      {/* Mini header dentro del panel */}
                      <div style={{display:"flex",alignItems:"center",
                        justifyContent:"space-between",marginBottom:14,flexWrap:"wrap",gap:8}}>

                        <div>
                          <div style={{display:"flex",alignItems:"baseline",gap:6}}>
                            <h3 style={{fontWeight:900,fontSize:"1.1rem",letterSpacing:"-.03em",
                              color:C.tm,textTransform:"capitalize",lineHeight:1.1}}>
                              {monthName}
                            </h3>
                            <span style={{fontWeight:600,fontSize:".8rem",color:C.td}}>{year}</span>
                          </div>
                          <div style={{display:"flex",alignItems:"center",gap:8,
                            fontSize:".6rem",color:C.td,fontWeight:600,marginTop:2}}>
                            {monthPending>0&&<span style={{display:"flex",alignItems:"center",gap:3}}>
                              <span style={{width:5,height:5,borderRadius:"50%",
                                background:C.acc,boxShadow:`0 0 4px ${C.acc}66`}}/>
                              <b style={{color:C.tm}}>{monthPending}</b> pendiente{monthPending!==1?"s":""}
                            </span>}
                            {monthExams>0&&<span style={{display:"flex",alignItems:"center",gap:3}}>
                              <span style={{width:5,height:5,borderRadius:"50%",background:"#f87171"}}/>
                              <b style={{color:"#f87171"}}>{monthExams}</b> examen{monthExams!==1?"es":""}
                            </span>}
                            {monthDone>0&&<span style={{opacity:.65,display:"flex",alignItems:"center",gap:3}}>
                              <CheckCircle size={9} style={{color:"#34d399"}}/>
                              {monthDone} hecha{monthDone!==1?"s":""}
                            </span>}
                          </div>
                        </div>

                        {/* Nav */}
                        <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                          {!isCurrentMonth&&(
                            <button onClick={()=>{setCalOffset(0);setCalSelDay(null);}}
                              style={{padding:"5px 10px",height:28,borderRadius:8,
                                border:`1px solid ${C.acc}55`,background:`${C.acc}15`,
                                cursor:"pointer",color:C.acc,fontSize:".6rem",fontWeight:900,
                                letterSpacing:".06em",fontFamily:"'DM Sans',sans-serif"}}>
                              HOY
                            </button>
                          )}
                          <div style={{display:"flex",borderRadius:8,overflow:"hidden",
                            border:`1px solid ${C.bdr}`}}>
                            <button onClick={()=>{setCalOffset(v=>v-1);setCalSelDay(null);}}
                              style={{width:28,height:28,border:"none",cursor:"pointer",
                                background:"transparent",color:C.td,
                                display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <ChevronLeft size={13}/>
                            </button>
                            <div style={{width:1,background:C.bdr}}/>
                            <button onClick={()=>{setCalOffset(v=>v+1);setCalSelDay(null);}}
                              style={{width:28,height:28,border:"none",cursor:"pointer",
                                background:"transparent",color:C.td,
                                display:"flex",alignItems:"center",justifyContent:"center"}}>
                              <ChevronRight size={13}/>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Day letters */}
                      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:5}}>
                        {dayLetters.map((d,i)=>(
                          <div key={i} style={{
                            textAlign:"center",fontSize:".54rem",fontWeight:900,
                            color:i>=5?C.td+"66":C.td,
                            textTransform:"uppercase",letterSpacing:".15em",padding:"3px 0"}}>
                            {d}
                          </div>
                        ))}
                      </div>

                      {/* Cells */}
                      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
                        {cells.map(c=>{
                          if(c.empty) return <div key={c.key} style={{aspectRatio:"1"}}/>;
                          const dayTasks = byDate[c.day] || [];
                          const pending  = dayTasks.filter(t=>!t.done);
                          const isToday  = isCurrentMonth && c.day===todayNum;
                          const isSelected = effectiveSelDay===c.day;
                          const hasExam  = pending.some(t=>t.type==="exam");
                          const hasProj  = pending.some(t=>t.type==="project");
                          const hasTask  = pending.some(t=>t.type==="task"||!t.type);
                          const isPast   = isCurrentMonth && c.day<todayNum;
                          const hasOverdue = isPast && pending.length>0;

                          return(
                            <button key={c.key}
                              onClick={()=>setCalSelDay({y:year,m:month,d:c.day})}
                              style={{
                                position:"relative",aspectRatio:"1",minHeight:36,
                                borderRadius:8,display:"flex",flexDirection:"column",
                                alignItems:"center",justifyContent:"center",gap:2,
                                cursor:"pointer",outline:"none",padding:0,
                                background: isSelected
                                  ? (isToday ? C.acc : (C.dark===false?"rgba(0,0,0,.07)":"rgba(255,255,255,.08)"))
                                  : "transparent",
                                border: isToday&&!isSelected
                                  ? `1.5px solid ${C.acc}`
                                  : "1.5px solid transparent",
                                color: isSelected?(isToday?"#fff":C.tm):isToday?C.acc:isPast?C.td:C.tm,
                                fontFamily:"'DM Sans',sans-serif",
                                transition:"background .12s"}}>
                              <span style={{
                                fontSize:".8rem",lineHeight:1,letterSpacing:"-.01em",
                                fontWeight:isToday||isSelected?900:isPast?400:600}}>
                                {c.day}
                              </span>
                              {pending.length>0&&(
                                <div style={{display:"flex",gap:2,height:4,alignItems:"center"}}>
                                  {hasExam&&<span style={{width:4,height:4,borderRadius:"50%",
                                    background:isSelected&&isToday?"#fff":"#f87171"}}/>}
                                  {hasProj&&<span style={{width:4,height:4,borderRadius:"50%",
                                    background:isSelected&&isToday?"#fff":"#a78bfa"}}/>}
                                  {hasTask&&!hasExam&&!hasProj&&<span style={{width:4,height:4,borderRadius:"50%",
                                    background:isSelected&&isToday?"#fff":C.acc}}/>}
                                  {pending.length>3&&<span style={{
                                    fontSize:".42rem",fontWeight:900,lineHeight:1,
                                    color:isSelected&&isToday?"#fff":C.td}}>+{pending.length-2}</span>}
                                </div>
                              )}
                              {hasOverdue&&!isSelected&&(
                                <span style={{
                                  position:"absolute",top:3,right:3,
                                  width:4,height:4,borderRadius:"50%",
                                  background:"#f87171",
                                  boxShadow:"0 0 3px rgba(248,113,113,.7)"}}/>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Leyenda */}
                      <div style={{
                        display:"flex",alignItems:"center",gap:10,
                        marginTop:12,paddingTop:10,
                        borderTop:`1px solid ${C.bdr}`,
                        fontSize:".53rem",color:C.td,fontWeight:600,
                        textTransform:"uppercase",letterSpacing:".09em"}}>
                        <span style={{display:"flex",alignItems:"center",gap:3}}>
                          <span style={{width:5,height:5,borderRadius:"50%",background:"#f87171"}}/>Examen
                        </span>
                        <span style={{display:"flex",alignItems:"center",gap:3}}>
                          <span style={{width:5,height:5,borderRadius:"50%",background:"#a78bfa"}}/>Proyecto
                        </span>
                        <span style={{display:"flex",alignItems:"center",gap:3}}>
                          <span style={{width:5,height:5,borderRadius:"50%",background:C.acc}}/>Tarea
                        </span>
                      </div>
                    </div>

                    {/* ─── Panel del día ─── */}
                    <div className="cal-day-panel" style={{
                      padding:"14px 16px 16px",
                      display:"flex",flexDirection:"column",
                      background:C.dark===false?"rgba(0,0,0,.014)":"rgba(255,255,255,.014)",
                      minHeight:260}}>
                      {effectiveSelDay?(
                        <>
                          {/* Encabezado del día */}
                          <div style={{marginBottom:12,paddingBottom:10,
                            borderBottom:`1px solid ${C.bdr}`}}>
                            <p style={{fontSize:".52rem",fontWeight:900,
                              textTransform:"uppercase",letterSpacing:".13em",
                              color:isSelToday?C.acc:C.td,marginBottom:4}}>
                              {isSelToday?"Hoy":isSelPast?"Pasado":"Próximamente"}
                            </p>
                            <div style={{display:"flex",alignItems:"baseline",gap:7}}>
                              <span style={{
                                fontSize:"2rem",fontWeight:900,letterSpacing:"-.05em",lineHeight:1,
                                color:isSelToday?C.acc:C.tm}}>
                                {effectiveSelDay}
                              </span>
                              <div>
                                <p style={{fontSize:".62rem",fontWeight:700,color:C.tm,
                                  textTransform:"capitalize",lineHeight:1.2}}>{selDayDow}</p>
                                <p style={{fontSize:".54rem",color:C.td,textTransform:"capitalize",marginTop:1}}>
                                  {selDayLabel}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Lista de tareas */}
                          <p style={{fontSize:".54rem",fontWeight:900,
                            textTransform:"uppercase",letterSpacing:".11em",
                            color:C.td,marginBottom:7}}>
                            {selDayData.length>0
                              ? selDayData.length+" elemento"+(selDayData.length!==1?"s":"")
                              : "Sin pendientes"}
                          </p>

                          {selDayData.length>0?(
                            <div className="hs" style={{flex:1,overflowY:"auto",
                              display:"flex",flexDirection:"column",gap:5,maxHeight:280}}>
                              {selDayData.map(t=>{
                                const sub = sched.find(c=>c.sid===t.sid);
                                const sc  = getSubjColor(t.sid);
                                const ic  = t.type==="exam"?"#f87171":t.type==="project"?"#a78bfa":C.acc;
                                return(
                                  <div key={t.id} className="ch"
                                    onClick={()=>{if(sub){setSelCls(sub);setMTab("tasks");setShowDone(false);}}}
                                    style={{
                                      display:"flex",alignItems:"flex-start",gap:8,
                                      padding:"8px 10px",borderRadius:9,
                                      background:C.dark===false?"rgba(0,0,0,.03)":"rgba(255,255,255,.03)",
                                      border:`1px solid ${C.bdr}`,
                                      borderLeft:`3px solid ${sc.solid}`,
                                      cursor:sub?"pointer":"default",
                                      opacity:t.done?.55:1}}>
                                    <div style={{
                                      width:16,height:16,borderRadius:"50%",flexShrink:0,
                                      background:`${ic}20`,border:`1.5px solid ${ic}`,
                                      display:"flex",alignItems:"center",justifyContent:"center",
                                      marginTop:1}}>
                                      <span style={{width:5,height:5,borderRadius:"50%",background:ic}}/>
                                    </div>
                                    <div style={{flex:1,minWidth:0}}>
                                      <p style={{
                                        fontSize:".72rem",fontWeight:700,color:t.done?C.td:C.tm,
                                        textDecoration:t.done?"line-through":"none",
                                        lineHeight:1.35,
                                        overflow:"hidden",textOverflow:"ellipsis",
                                        display:"-webkit-box",
                                        WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>
                                        {t.text}
                                      </p>
                                      <div style={{display:"flex",alignItems:"center",gap:4,marginTop:2}}>
                                        <span style={{fontSize:".52rem",fontWeight:700,
                                          color:sc.solid,textTransform:"uppercase",letterSpacing:".05em"}}>
                                          {sub?.name?.split(" ")[0]||"General"}
                                        </span>
                                        {t.type&&t.type!=="task"&&(
                                          <span style={{fontSize:".5rem",fontWeight:800,color:ic,
                                            background:`${ic}15`,padding:"1px 5px",borderRadius:3,
                                            textTransform:"uppercase",letterSpacing:".04em"}}>
                                            {t.type==="project"?"Proy.":"Exam."}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ):(
                            <div style={{flex:1,display:"flex",flexDirection:"column",
                              alignItems:"center",justifyContent:"center",
                              padding:"16px",textAlign:"center"}}>
                              {isSelToday?(
                                <>
                                  <CheckCircle size={26} style={{color:"#34d399",marginBottom:8,opacity:.7}}/>
                                  <p style={{fontSize:".72rem",fontWeight:800,color:"#34d399",marginBottom:2}}>Día despejado</p>
                                  <p style={{fontSize:".6rem",color:C.td,lineHeight:1.4}}>No tienes pendientes hoy</p>
                                </>
                              ):(
                                <>
                                  <CalendarDays size={26} style={{color:C.td,marginBottom:8,opacity:.35}}/>
                                  <p style={{fontSize:".62rem",color:C.td,lineHeight:1.4}}>Nada agendado para este día</p>
                                </>
                              )}
                            </div>
                          )}
                        </>
                      ):(
                        <div style={{flex:1,display:"flex",flexDirection:"column",
                          alignItems:"center",justifyContent:"center",
                          padding:"20px",textAlign:"center"}}>
                          <CalendarDays size={28} style={{color:C.td,marginBottom:9,opacity:.35}}/>
                          <p style={{fontSize:".64rem",color:C.td,lineHeight:1.4}}>
                            Toca un día para ver detalle
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

            </div>

            {/* ── PRODUCTIVITY STATS (home) — only when there's data */}
            {uSubjIds.length>0&&tasks.length>0&&(()=>{
              const now7 = Date.now() - 7*86400000;
              // Tasks created/completed in last 7 days
              const completedThisWeek = tasks.filter(t=>t.done && t.doneAt && t.doneAt>now7).length;
              const createdThisWeek = tasks.filter(t=>t.createdAt && t.createdAt>now7).length;
              // Completion rate this semester
              const totalDone = tasks.filter(t=>t.done).length;
              const total = tasks.length;
              const rate = total>0 ? Math.round((totalDone/total)*100) : 0;
              // Notes added this week
              const notesThisWeek = notes.filter(n=>n.createdAt && n.createdAt>now7).length;
              // Daily breakdown for chart (last 7 days completion)
              const dailyDone = [];
              const dayLabels = [];
              for(let i=6;i>=0;i--){
                const d = new Date();
                d.setHours(0,0,0,0);
                d.setDate(d.getDate()-i);
                const start = d.getTime();
                const end = start + 86400000;
                const cnt = tasks.filter(t=>t.done && t.doneAt && t.doneAt>=start && t.doneAt<end).length;
                dailyDone.push(cnt);
                dayLabels.push(["dom","lun","mar","mié","jue","vie","sáb"][d.getDay()]);
              }
              const maxDaily = Math.max(1, ...dailyDone);

              return(
                <div className="g" style={{borderRadius:20,padding:"16px 18px 18px",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",
                    marginBottom:13,gap:10,flexWrap:"wrap"}}>
                    <div>
                      <h2 style={{fontWeight:900,fontSize:"1.05rem",letterSpacing:"-.02em",color:C.tm,
                        display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
                        <TrendingUp size={15} style={{color:"#34d399"}}/>Productividad
                      </h2>
                      <p style={{fontSize:".6rem",color:C.td,marginLeft:22}}>Últimos 7 días</p>
                    </div>
                    <div style={{display:"flex",alignItems:"baseline",gap:5}}>
                      <span style={{fontSize:"1.6rem",fontWeight:900,color:rate>=70?"#34d399":rate>=40?"#fbbf24":C.acc,lineHeight:1}}>{rate}%</span>
                      <span style={{fontSize:".55rem",fontWeight:800,color:C.td,textTransform:"uppercase",letterSpacing:".09em"}}>completas</span>
                    </div>
                  </div>

                  {/* Daily bar chart */}
                  <div style={{display:"flex",alignItems:"flex-end",gap:6,height:60,marginBottom:8}}>
                    {dailyDone.map((v,i)=>{
                      const h = v===0 ? 4 : Math.max(8, (v/maxDaily)*52);
                      const isToday = i===6;
                      return(
                        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                          <div style={{
                            width:"100%",height:h,
                            borderRadius:"4px 4px 2px 2px",
                            background: v===0
                              ? (C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)")
                              : isToday
                              ? `linear-gradient(180deg,${C.acc},${C.acc}aa)`
                              : `linear-gradient(180deg,#34d399aa,#34d39966)`,
                            transition:"height .3s",
                            position:"relative"}}>
                            {v>0&&(
                              <span style={{position:"absolute",top:-14,left:"50%",transform:"translateX(-50%)",
                                fontSize:".55rem",fontWeight:800,color:isToday?C.acc:"#34d399"}}>{v}</span>
                            )}
                          </div>
                          <span style={{fontSize:".5rem",fontWeight:isToday?800:600,
                            color:isToday?C.acc:C.td,textTransform:"uppercase",letterSpacing:".05em"}}>
                            {dayLabels[i]}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom stats */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(80px,1fr))",gap:8,
                    paddingTop:12,borderTop:`1px solid ${C.bdr}`}}>
                    {[
                      {l:"Completadas",v:completedThisWeek,c:"#34d399"},
                      {l:"Creadas",v:createdThisWeek,c:C.acc},
                      {l:"Apuntes",v:notesThisWeek,c:"#a78bfa"},
                      {l:"Total",v:total,c:C.tm,sub:totalDone+" hechas"},
                    ].map((s,i)=>(
                      <div key={i} style={{textAlign:"center"}}>
                        <p style={{fontSize:"1rem",fontWeight:900,color:s.c,lineHeight:1}}>{s.v}</p>
                        <p style={{fontSize:".5rem",fontWeight:800,color:C.td,
                          textTransform:"uppercase",letterSpacing:".09em",marginTop:3}}>{s.l}</p>
                        {s.sub&&<p style={{fontSize:".5rem",color:C.td,opacity:.7,marginTop:1}}>{s.sub}</p>}
                      </div>
                    ))}
                  </div>

                  {/* Per-subject workload */}
                  {(()=>{
                    const bySubj = {};
                    tasks.filter(t=>!t.done).forEach(t=>{
                      if(!t.sid) return;
                      bySubj[t.sid] = (bySubj[t.sid]||0) + 1;
                    });
                    const entries = Object.entries(bySubj).sort((a,b)=>b[1]-a[1]).slice(0,5);
                    if(entries.length===0) return null;
                    const maxLoad = entries[0][1];
                    return(
                      <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${C.bdr}`}}>
                        <p style={{fontSize:".55rem",fontWeight:900,textTransform:"uppercase",
                          letterSpacing:".11em",color:C.td,marginBottom:8}}>Carga por materia</p>
                        <div style={{display:"flex",flexDirection:"column",gap:5}}>
                          {entries.map(([sid,cnt])=>{
                            const sc = getSubjColor(sid);
                            const subjName = ((sched.find(c=>c.sid===sid))||{name:sid}).name.split(" ")[0];
                            const pct = Math.round((cnt/maxLoad)*100);
                            return(
                              <div key={sid} style={{display:"flex",alignItems:"center",gap:8}}>
                                <span style={{fontSize:".64rem",fontWeight:700,color:sc.solid,
                                  minWidth:60,
                                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{subjName}</span>
                                <div style={{flex:1,height:6,borderRadius:999,
                                  background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.05)",
                                  overflow:"hidden"}}>
                                  <div style={{
                                    height:"100%",width:pct+"%",
                                    background:`linear-gradient(90deg,${sc.solid},${sc.solid}88)`,
                                    transition:"width .4s"}}/>
                                </div>
                                <span style={{fontSize:".58rem",fontWeight:800,color:C.td,minWidth:18,textAlign:"right"}}>{cnt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })()}

          </div>
        )}


        {/* ── SUBJECTS SECTION ─────────────────────────────────────────────── */}
        {section==="subjects"&&(
          <div className="fu">
            {/* Title */}
            <div style={{marginBottom:14}}>
              <h1 style={{fontWeight:900,fontSize:"clamp(1.5rem,4vw,2.4rem)",letterSpacing:"-.04em",marginBottom:4}}>Mis Materias</h1>
              <p style={{color:C.td,fontSize:".82rem"}}>{uSubjIds.length} asignatura{uSubjIds.length!==1?"s":""} este semestre</p>
            </div>
            {/* Search */}
            <div style={{marginBottom:10,display:"flex",alignItems:"center",gap:8,background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.05)",border:`1px solid ${C.bdr}`,borderRadius:14,padding:"10px 16px"}}>
              <Search size={15} style={{color:C.td,flexShrink:0}}/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por nombre, profesor…"
                style={{background:"none",border:"none",outline:"none",color:C.tm,fontSize:".87rem",fontFamily:"'DM Sans',sans-serif",width:"100%"}}/>
              {search&&<button onClick={()=>setSearch("")} style={{background:"none",border:"none",cursor:"pointer",color:C.td,padding:0,display:"flex",alignItems:"center"}}><X size={13}/></button>}
            </div>

            {/* Quick filters */}
            {uSubjIds.length>0&&(()=>{
              const totalSubj = subjList.length;
              const failingCount = subjList.filter(s=>s.av!==null&&s.av<6).length;
              const atRiskCount = subjList.filter(s=>(getDet(s.sid).absences>=3)).length;
              const pendingCount = subjList.filter(s=>s.pend>0).length;
              const examCount = subjList.filter(s=>tasks.some(t=>t.sid===s.sid&&!t.done&&t.type==="exam"&&t.due&&new Date(t.due+"T23:59")>=new Date())).length;
              return(
                <div className="hs" style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:2,marginBottom:14}}>
                  <button onClick={()=>setSubjFilter("all")} style={{flexShrink:0,padding:"5px 12px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".66rem",fontWeight:800,background:subjFilter==="all"?C.acc:(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),color:subjFilter==="all"?C.atext:C.td,fontFamily:"'DM Sans',sans-serif"}}>
                    Todas · {totalSubj}
                  </button>
                  {pendingCount>0&&(
                    <button onClick={()=>setSubjFilter("pending")} style={{flexShrink:0,display:"flex",alignItems:"center",gap:4,padding:"5px 12px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".66rem",fontWeight:800,background:subjFilter==="pending"?C.acc:(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),color:subjFilter==="pending"?C.atext:C.acc,fontFamily:"'DM Sans',sans-serif"}}>
                      <CheckSquare size={9}/>Pendientes · {pendingCount}
                    </button>
                  )}
                  {examCount>0&&(
                    <button onClick={()=>setSubjFilter("exams")} style={{flexShrink:0,display:"flex",alignItems:"center",gap:4,padding:"5px 12px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".66rem",fontWeight:800,background:subjFilter==="exams"?"#f87171":(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),color:subjFilter==="exams"?"#fff":"#f87171",fontFamily:"'DM Sans',sans-serif"}}>
                      <AlertCircle size={9}/>Examen próximo · {examCount}
                    </button>
                  )}
                  {failingCount>0&&(
                    <button onClick={()=>setSubjFilter("failing")} style={{flexShrink:0,display:"flex",alignItems:"center",gap:4,padding:"5px 12px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".66rem",fontWeight:800,background:subjFilter==="failing"?"#f87171":(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),color:subjFilter==="failing"?"#fff":"#f87171",fontFamily:"'DM Sans',sans-serif"}}>
                      Reprobando · {failingCount}
                    </button>
                  )}
                  {atRiskCount>0&&(
                    <button onClick={()=>setSubjFilter("absent")} style={{flexShrink:0,padding:"5px 12px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".66rem",fontWeight:800,background:subjFilter==="absent"?"#f87171":(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),color:subjFilter==="absent"?"#fff":"#f87171",fontFamily:"'DM Sans',sans-serif"}}>
                      ⚠ 3+ faltas · {atRiskCount}
                    </button>
                  )}
                </div>
              );
            })()}

            {/* GPA summary — integrated banner */}
            {(()=>{
              const avgs=subjList.map(s=>s.av).filter(v=>v!==null);
              if(avgs.length===0)return null;
              const gpa=+(avgs.reduce((a,b)=>a+b,0)/avgs.length).toFixed(1);
              const passing=avgs.filter(v=>v>=6).length;
              const failing=avgs.filter(v=>v<6).length;
              const total=avgs.length;
              const pct=Math.round((passing/total)*100);
              const msgs=[
                {cond:gpa>=9, t:"¡Rendimiento excepcional!",col:"#57f287"},
                {cond:gpa>=8, t:"Muy por encima del promedio.",col:"#60a5fa"},
                {cond:gpa>=7, t:"Buen desempeño general.",     col:C.acc},
                {cond:gpa>=6, t:"En zona de aprobación.",      col:"#fbbf24"},
                {cond:true,   t:"Situación de riesgo académico.",col:"#f87171"},
              ];
              const m=msgs.find(x=>x.cond);
              return(
                <div style={{marginBottom:18,padding:"16px 18px",borderRadius:16,
                  background:C.dark===false?"rgba(255,255,255,.7)":C.panel,
                  border:`1px solid ${m.col}28`,
                  display:"flex",alignItems:"center",gap:18,flexWrap:"wrap"}}>
                  {/* Big GPA */}
                  <div style={{display:"flex",alignItems:"baseline",gap:6}}>
                    <span style={{fontSize:"3rem",fontWeight:900,color:m.col,lineHeight:1,letterSpacing:"-.05em"}}>{gpa}</span>
                    <span style={{fontSize:".62rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td}}>Promedio</span>
                  </div>
                  <div style={{width:1,height:40,background:C.bdr,flexShrink:0}}/>
                  {/* Breakdown */}
                  <div style={{flex:1,minWidth:150}}>
                    <p style={{fontSize:".82rem",fontWeight:700,color:m.col,marginBottom:6}}>{m.t}</p>
                    <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                      <span style={{fontSize:".65rem",fontWeight:700,color:"#57f287"}}>✓ {passing} aprobadas</span>
                      {failing>0&&<span style={{fontSize:".65rem",fontWeight:700,color:"#f87171"}}>✗ {failing} en riesgo</span>}
                    </div>
                  </div>
                  {/* Mini bar */}
                  <div style={{minWidth:80,textAlign:"right"}}>
                    <span style={{fontSize:".75rem",fontWeight:800,color:C.tm}}>{pct}%</span>
                    <p style={{fontSize:".56rem",color:C.td,marginBottom:5}}>aprobadas</p>
                    <div className="pbar" style={{width:80}}>
                      <div className="pfill" style={{width:`${pct}%`,background:m.col}}/>
                    </div>
                  </div>
                </div>
              );
            })()}
            <div className="subj-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(280px,100%),1fr))",gap:12}}>
              {subjList.filter(s=>{
                if(subjFilter==="all")return true;
                const det = getDet(s.sid);
                if(subjFilter==="pending") return s.pend>0;
                if(subjFilter==="failing") return s.av!==null && s.av<6;
                if(subjFilter==="absent")  return det.absences>=3;
                if(subjFilter==="exams")   return tasks.some(t=>t.sid===s.sid&&!t.done&&t.type==="exam"&&t.due&&new Date(t.due+"T23:59")>=new Date());
                return true;
              }).map(s=>{
                const sc=getSubjColor(s.sid);
                const det=getDet(s.sid);
                const av=s.av;
                const absOk=det.absences<3;
                // Find next class day for this subject
                const todayIdx = ct.getDay(); // 0=Sun, 1=Mon
                const nowSec = ct.getHours()*3600+ct.getMinutes()*60;
                const subjClasses = sched.filter(c=>c.sid===s.sid);
                // Day names matching the sched format
                const FULL_DAYS = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
                const SHORT_DAYS = ["dom","lun","mar","mié","jue","vie","sáb"];
                let nextClass = null;
                let nextClassLabel = "";
                for(let i=0;i<7;i++){
                  const dayIdx = (todayIdx + i) % 7;
                  const dayMatches = subjClasses.filter(c=>c.day===FULL_DAYS[dayIdx]);
                  if(dayMatches.length===0) continue;
                  dayMatches.sort((a,b)=>a.s*3600-b.s*3600);
                  if(i===0){
                    const future = dayMatches.find(c=>c.s*3600>nowSec);
                    if(future){ nextClass=future; nextClassLabel="hoy "+future.s+":00"; break; }
                  } else {
                    nextClass = dayMatches[0];
                    const labelDay = i===1?"mañana":SHORT_DAYS[dayIdx];
                    nextClassLabel = labelDay+" "+dayMatches[0].s+":00";
                    break;
                  }
                }
                // Find upcoming exam in next 14 days
                const now = new Date();
                const upcomingExam = tasks.filter(t=>{
                  if(t.sid!==s.sid||t.done||t.type!=="exam"||!t.due) return false;
                  const d = new Date(t.due+"T23:59");
                  const diff = Math.ceil((d-now)/86400000);
                  return diff>=0 && diff<=14;
                }).sort((a,b)=>a.due.localeCompare(b.due))[0];
                const examDays = upcomingExam ? Math.ceil((new Date(upcomingExam.due+"T23:59")-now)/86400000) : null;

                return(
                  <div key={s.sid} className="g ch" onClick={()=>{const c=sched.find(x=>x.sid===s.sid);if(c){setSelCls(c);setMTab("tasks");setShowDone(false);}}}
                    style={{borderRadius:20,overflow:"hidden",cursor:"pointer"}}>
                    {/* Color header */}
                    <div style={{height:5,background:`linear-gradient(90deg,${sc.solid},${sc.solid}88)`}}/>
                    <div style={{padding:"16px 18px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                        <div style={{flex:1,minWidth:0}}>
                          <h3 style={{fontWeight:700,fontSize:".9rem",lineHeight:1.3,marginBottom:3}}>{s.name}</h3>
                          <p style={{fontSize:".68rem",color:C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.prof.split(" ").slice(0,3).join(" ")}</p>
                        </div>
                        <div style={{width:38,height:38,borderRadius:10,background:sc.light,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginLeft:10}}>
                          <span style={{fontSize:"1.3rem",fontWeight:900,color:sc.solid,lineHeight:1}}>{av!==null?av:"—"}</span>
                        </div>
                      </div>

                      {/* Upcoming exam alert */}
                      {upcomingExam&&(
                        <div style={{
                          display:"flex",alignItems:"center",gap:7,
                          padding:"6px 10px",borderRadius:8,marginBottom:10,
                          background:"rgba(248,113,113,.08)",
                          border:"1px solid rgba(248,113,113,.2)"}}>
                          <AlertCircle size={12} style={{color:"#f87171",flexShrink:0}}/>
                          <span style={{fontSize:".64rem",fontWeight:800,color:"#f87171",flex:1,minWidth:0,
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                            Examen {examDays===0?"hoy":examDays===1?"mañana":"en "+examDays+"d"}
                          </span>
                        </div>
                      )}

                      {/* Grade bars */}
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
                        {[1,2,3].map(p=>{
                          const gv=det.grades?.[`p${p}`];
                          const gn=parseFloat(gv);
                          return(
                            <div key={p}>
                              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                                <span style={{fontSize:".54rem",fontWeight:700,color:C.td,textTransform:"uppercase"}}>P{p}</span>
                                <span style={{fontSize:".62rem",fontWeight:800,color:isNaN(gn)?C.td:gn>=6?"#34d399":gn>=5?"#fbbf24":"#f87171"}}>{gv||"—"}</span>
                              </div>
                              <GradeBar val={gv}/>
                            </div>
                          );
                        })}
                      </div>

                      {/* Next class info (if available) */}
                      {nextClass&&(
                        <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:8,
                          fontSize:".62rem",color:C.td,fontWeight:600}}>
                          <Clock size={10} style={{color:sc.solid}}/>
                          <span style={{textTransform:"capitalize"}}>Próx: {nextClassLabel}</span>
                          {nextClass.bldg&&<span style={{opacity:.7}}>· {nextClass.bldg}-{nextClass.room}</span>}
                        </div>
                      )}

                      {/* Stats row */}
                      <div style={{display:"flex",alignItems:"center",gap:8,paddingTop:10,borderTop:`1px solid ${C.bdr}`}}>
                        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:".62rem",color:s.pend>0?C.acc:C.td,fontWeight:700}}>
                          <CheckSquare size={11}/>{s.pend} pendiente{s.pend!==1?"s":""}
                        </div>
                        <div style={{width:1,height:12,background:C.bdr}}/>
                        <div style={{display:"flex",alignItems:"center",gap:4,fontSize:".62rem",color:!absOk?"#f87171":C.td,fontWeight:700}}>
                          <AlertCircle size={11} style={{color:!absOk?"#f87171":C.td}}/>{det.absences} falta{det.absences!==1?"s":""}
                          {!absOk&&<span style={{color:"#f87171",fontWeight:900}}>⚠</span>}
                        </div>
                        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:4}}>
                          {notes.filter(n=>n.sid===s.sid).length>0&&<div style={{width:5,height:5,borderRadius:"50%",background:"#a78bfa"}} title={`${notes.filter(n=>n.sid===s.sid).length} apuntes`}/>}
                          {(det.links||[]).length>0&&<div style={{width:5,height:5,borderRadius:"50%",background:"#60a5fa"}} title={`${(det.links||[]).length} recurso${(det.links||[]).length!==1?"s":""}`}/>}
                          {s.done>0&&<div style={{width:5,height:5,borderRadius:"50%",background:"#34d399"}} title={`${s.done} completadas`}/>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              {uSubjIds.length===0&&(
                <div className="g" style={{borderRadius:20,padding:"48px 24px",textAlign:"center",borderStyle:"dashed",gridColumn:"1/-1"}}>
                  <BookOpen size={36} style={{color:C.td,margin:"0 auto 12px",display:"block"}}/>
                  <p style={{fontWeight:700,fontSize:"1rem",marginBottom:6}}>Sin materias registradas</p>
                  <p style={{fontSize:".8rem",color:C.td}}>Agrega materias desde el editor de horario.</p>
                  <button onClick={()=>setShowSched(true)} className="acc-bg" style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:14,padding:"9px 18px",borderRadius:10,border:"none",fontWeight:700,fontSize:".82rem",cursor:"pointer"}}><Plus size={14}/> Abrir Editor</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TASKS SECTION ─────────────────────────────────────────────────── */}
        {section==="tasks"&&(
          <div className="fu">
            {/* Title row */}
            <div style={{marginBottom:16,display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
              <div>
                <h1 style={{fontWeight:900,fontSize:"clamp(1.5rem,4vw,2.4rem)",letterSpacing:"-.04em",marginBottom:4}}>Tareas</h1>
                <p style={{color:C.td,fontSize:".82rem"}}>
                  <span style={{color:C.tm,fontWeight:600}}>{gPending.length}</span> pendiente{gPending.length!==1?"s":""}&nbsp;·&nbsp;
                  <span style={{color:C.tm,fontWeight:600}}>{tasks.filter(t=>t.done).length}</span> completada{tasks.filter(t=>t.done).length!==1?"s":""}
                  {(()=>{const ov=tasks.filter(t=>!t.done&&t.due&&new Date(t.due+"T23:59")<new Date()).length;return ov>0&&<span style={{color:"#f87171",fontWeight:700}}>&nbsp;·&nbsp;⚠ {ov} vencida{ov!==1?"s":""}</span>;})()}
                </p>
              </div>
            </div>

            {/* Quick-add task — inline composer */}
            {uSubjIds.length>0&&(()=>{
              return(
                <div style={{
                  display:"flex",gap:6,alignItems:"center",marginBottom:14,
                  padding:"4px 4px 4px 12px",
                  borderRadius:14,border:`1px solid ${C.bdr}`,
                  background:C.dark===false?"rgba(0,0,0,.025)":"rgba(255,255,255,.025)",
                  flexWrap:"wrap"}}>
                  <Plus size={13} style={{color:C.acc,flexShrink:0}}/>
                  <input
                    placeholder="Agregar tarea rápida... (Enter)"
                    value={quickTaskText}
                    onChange={e=>setQuickTaskText(e.target.value)}
                    onKeyDown={e=>{
                      if(e.key==="Enter"&&quickTaskText.trim()){
                        const sid = quickTaskSid || uSubjIds[0];
                        setTasks(p=>[{
                          id:Date.now(),
                          text:quickTaskText.trim(),
                          sid,
                          done:false,
                          type:quickTaskType,
                          due:quickTaskDue||"",
                          createdAt:Date.now()
                        },...p]);
                        setQuickTaskText("");
                        setQuickTaskDue("");
                        toast("Tarea agregada","success");
                      }
                    }}
                    style={{flex:"1 1 200px",minWidth:120,
                      background:"transparent",border:"none",outline:"none",
                      fontSize:".82rem",color:C.tm,padding:"8px 0",
                      fontFamily:"'DM Sans',sans-serif"}}/>
                  <select value={quickTaskSid} onChange={e=>setQuickTaskSid(e.target.value)}
                    className="inp sel"
                    style={{padding:"6px 26px 6px 9px",fontSize:".68rem",
                      maxWidth:120,borderRadius:8,
                      color:quickTaskSid?getSubjColor(quickTaskSid).solid:C.td}}>
                    {uSubjIds.map(sid=>{
                      var nm=sched.find(cl=>cl.sid===sid);
                      return(<option key={sid} value={sid}>{(nm?nm.name:sid).split(" ")[0]}</option>);
                    })}
                  </select>
                  <select value={quickTaskType} onChange={e=>setQuickTaskType(e.target.value)}
                    className="inp sel"
                    style={{padding:"6px 26px 6px 9px",fontSize:".68rem",
                      maxWidth:100,borderRadius:8,
                      color:quickTaskType==="exam"?"#f87171":quickTaskType==="project"?"#a78bfa":C.td}}>
                    <option value="task">📝 Tarea</option>
                    <option value="project">💼 Proyecto</option>
                    <option value="exam">📌 Examen</option>
                  </select>
                  <input type="date" value={quickTaskDue} onChange={e=>setQuickTaskDue(e.target.value)}
                    className="inp" style={{padding:"6px 9px",fontSize:".68rem",
                      maxWidth:130,borderRadius:8,color:quickTaskDue?C.tm:C.td,
                      colorScheme:C.dark===false?"light":"dark"}}/>
                  <button
                    onClick={()=>{
                      if(!quickTaskText.trim())return;
                      const sid = quickTaskSid || uSubjIds[0];
                      setTasks(p=>[{
                        id:Date.now(),
                        text:quickTaskText.trim(),
                        sid,
                        done:false,
                        type:quickTaskType,
                        due:quickTaskDue||"",
                        createdAt:Date.now()
                      },...p]);
                      setQuickTaskText("");
                      setQuickTaskDue("");
                      toast("Tarea agregada","success");
                    }}
                    disabled={!quickTaskText.trim()}
                    style={{
                      padding:"7px 14px",borderRadius:9,border:"none",
                      cursor:quickTaskText.trim()?"pointer":"not-allowed",
                      background:quickTaskText.trim()?C.acc:(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),
                      color:quickTaskText.trim()?C.atext:C.td,
                      fontWeight:800,fontSize:".7rem",
                      fontFamily:"'DM Sans',sans-serif",
                      transition:"all .15s",flexShrink:0}}>
                    Agregar
                  </button>
                </div>
              );
            })()}

            {/* Filters row — tipo */}
            <div style={{marginBottom:8}}>
              <div className="hs" style={{display:"flex",gap:3,overflowX:"auto",paddingBottom:2}}>
                {[{v:"all",l:"Todas"},{v:"task",l:"Tareas"},{v:"project",l:"Proyectos"},{v:"exam",l:"Exámenes"},{v:"overdue",l:"⚠ Vencidas"}].map(f=>(
                  <button key={f.v} onClick={()=>setTF(f.v)}
                    style={{padding:"7px 13px",borderRadius:10,border:"none",cursor:"pointer",whiteSpace:"nowrap",
                      flexShrink:0,fontFamily:"'DM Sans',sans-serif",
                      background:taskFilter===f.v
                        ?f.v==="overdue"?"#f87171":C.acc
                        :C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.05)",
                      color:taskFilter===f.v
                        ?f.v==="overdue"?"#fff":C.atext
                        :f.v==="overdue"?"#f87171":C.td,
                      fontSize:".72rem",fontWeight:700,transition:"all .18s",
                      boxShadow:taskFilter===f.v?`0 2px 8px ${f.v==="overdue"?"rgba(248,113,113,.3)":C.acc+"44"}`:"none"
                    }}>{f.l}
                  </button>
                ))}
              </div>
            </div>
            {/* Sort row */}
            <div style={{marginBottom:18,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
              <span style={{fontSize:".6rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,flexShrink:0}}>Ordenar:</span>
              <div className="hs" style={{display:"flex",gap:3,overflowX:"auto",paddingBottom:1,flex:1,minWidth:0}}>
                {[{v:"due",l:"Fecha"},{v:"subj",l:"Materia"},{v:"type",l:"Tipo"},{v:"name",l:"Nombre"}].map(f=>(
                  <button key={f.v} onClick={()=>setTS(f.v)}
                    style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",borderRadius:8,border:"none",
                      cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:"'DM Sans',sans-serif",
                      background:taskSort===f.v
                        ?C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.1)"
                        :"transparent",
                      color:taskSort===f.v?C.tm:C.td,
                      fontSize:".65rem",fontWeight:700,transition:"all .18s"}}>
                    {f.v==="due"?<Bell size={9}/>:<SortAsc size={9}/>}{f.l}
                  </button>
                ))}
              </div>
              {/* View toggle */}
              <div style={{display:"flex",borderRadius:8,overflow:"hidden",border:`1px solid ${C.bdr}`,flexShrink:0,marginLeft:"auto"}}>
                {[{v:"list",I:List,t:"Lista"},{v:"kanban",I:LayoutGrid,t:"Tablero"}].map(({v,I,t})=>(
                  <button key={v} onClick={()=>setTVM(v)} title={t}
                    style={{width:30,height:26,border:"none",cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center",
                      background:taskViewMode===v?`${C.acc}20`:"transparent",
                      color:taskViewMode===v?C.acc:C.td,transition:"all .15s"}}>
                    <I size={13}/>
                  </button>
                ))}
              </div>
            </div>

            {/* Task list / kanban */}
            {taskViewMode==="list"&&(
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {allTasksView.length>0?allTasksView.map(t=>{
                const sub=sched.find(c=>c.sid===t.sid);
                const tc=t.type==="project"?"#a78bfa":t.type==="exam"?"#f87171":C.td;
                const sc=getSubjColor(t.sid);
                // Urgency calculation
                const now = new Date();
                const dueDate = t.due ? new Date(t.due+"T23:59") : null;
                const diffDays = dueDate ? Math.ceil((dueDate-now)/86400000) : null;
                const urgency = t.done ? "done"
                  : diffDays===null ? "none"
                  : diffDays<0 ? "overdue"
                  : diffDays===0 ? "today"
                  : diffDays<=3 ? "soon"
                  : "future";
                const urgencyColors = {
                  overdue:"#f87171",
                  today:"#fbbf24",
                  soon:"#fbbf24",
                  future:C.acc,
                  none:C.td,
                  done:"#34d399",
                };
                const isEditing = editingTaskId===t.id;
                return(
                  <div key={t.id} className="g" style={{
                    borderRadius:14,overflow:"hidden",display:"flex",
                    opacity:t.done?.55:1,transition:"opacity .2s",
                    border: urgency==="overdue" ? "1px solid rgba(248,113,113,.3)" : `1px solid ${C.bdr}`,
                    background: urgency==="overdue" && !t.done ? "rgba(248,113,113,.04)" : undefined}}>
                    <div style={{width:4,flexShrink:0,background:`linear-gradient(180deg,${sc.solid},${sc.solid}88)`}}/>
                    <div style={{flex:1,padding:"11px 14px",display:"flex",alignItems:"center",gap:11,minWidth:0}}>
                      <button onClick={()=>toggleTask(t.id)}
                        style={{background:"none",border:"none",cursor:"pointer",
                          color:t.done?"#10b981":urgencyColors[urgency],
                          padding:0,flexShrink:0,
                          transition:"transform .15s, color .15s"}}
                        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.15)"}
                        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                        {t.done?<CheckCircle size={20}/>:<Circle size={20}/>}
                      </button>
                      <div style={{flex:1,minWidth:0}}>
                        {isEditing?(
                          <input
                            autoFocus
                            value={editTaskText}
                            onChange={e=>setEditTaskText(e.target.value)}
                            onKeyDown={e=>{
                              if(e.key==="Enter"&&editTaskText.trim()){
                                setTasks(p=>p.map(x=>x.id===t.id?{...x,text:editTaskText.trim()}:x));
                                setEditingTaskId(null);
                                toast("Tarea actualizada","success");
                              } else if(e.key==="Escape"){
                                setEditingTaskId(null);
                              }
                            }}
                            onBlur={()=>{
                              if(editTaskText.trim()&&editTaskText.trim()!==t.text){
                                setTasks(p=>p.map(x=>x.id===t.id?{...x,text:editTaskText.trim()}:x));
                              }
                              setEditingTaskId(null);
                            }}
                            style={{width:"100%",padding:"3px 6px",
                              background:"transparent",
                              border:`1px solid ${C.acc}`,borderRadius:6,outline:"none",
                              fontSize:".85rem",fontWeight:600,color:C.tm,
                              fontFamily:"'DM Sans',sans-serif"}}/>
                        ):(
                          <p
                            onDoubleClick={()=>{ if(!t.done){ setEditingTaskId(t.id); setEditTaskText(t.text); } }}
                            title={t.done?t.text:"Doble click para editar"}
                            style={{fontSize:".85rem",fontWeight:600,
                              color:t.done?C.td:C.tm,
                              textDecoration:t.done?"line-through":"none",
                              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",
                              cursor:t.done?"default":"text"}}>
                            {t.text}
                          </p>
                        )}
                        <div style={{display:"flex",alignItems:"center",gap:5,marginTop:3,flexWrap:"wrap"}}>
                          <span style={{fontSize:".58rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".06em",color:sc.solid}}>{sub?.name?.split(" ")[0]||"General"}</span>
                          {t.type!=="task"&&<span style={{fontSize:".55rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".06em",color:tc,background:`${tc}15`,padding:"1px 6px",borderRadius:999}}>{t.type==="project"?"Proyecto":"Examen"}</span>}
                          {t.due&&!t.done&&(()=>{
                            if(urgency==="overdue") return <span style={{fontSize:".54rem",fontWeight:800,color:"#f87171",background:"rgba(248,113,113,.12)",padding:"1px 6px",borderRadius:4,display:"inline-flex",alignItems:"center",gap:3}}><AlertCircle size={9}/>Vencida hace {Math.abs(diffDays)}d</span>;
                            if(urgency==="today") return <span style={{fontSize:".54rem",fontWeight:800,color:"#fbbf24",background:"rgba(251,191,36,.12)",padding:"1px 6px",borderRadius:4}}>⏰ Entrega hoy</span>;
                            if(urgency==="soon") return <span style={{fontSize:".54rem",fontWeight:700,color:"rgba(251,191,36,.95)"}}>en {diffDays}d</span>;
                            return <span style={{fontSize:".54rem",fontWeight:600,color:C.td}}>en {diffDays}d</span>;
                          })()}
                          {t.due&&t.done&&<span style={{fontSize:".54rem",fontWeight:600,color:"#34d399",opacity:.8}}>✓ {new Date(t.due+"T23:59").toLocaleDateString("es-MX",{day:"numeric",month:"short"})}</span>}
                        </div>
                      </div>

                      {!t.done&&(
                        <button onClick={()=>{ setEditingTaskId(t.id); setEditTaskText(t.text); }}
                          title="Editar texto"
                          style={{background:"none",border:"none",cursor:"pointer",color:C.td,padding:4,opacity:.6,transition:"opacity .15s"}}
                          onMouseEnter={e=>e.currentTarget.style.opacity=1}
                          onMouseLeave={e=>e.currentTarget.style.opacity=.6}>
                          <Edit2 size={13}/>
                        </button>
                      )}
                      <button onClick={()=>{const c=sched.find(x=>x.sid===t.sid);if(c){setSelCls(c);setMTab("tasks");setShowDone(false);}}} title="Ir a la materia" style={{background:"none",border:"none",cursor:"pointer",color:C.td,padding:4,opacity:.6,transition:"opacity .15s"}} onMouseEnter={e=>e.currentTarget.style.opacity=1} onMouseLeave={e=>e.currentTarget.style.opacity=.6}><ChevronRight size={14}/></button>
                      <button onClick={()=>delTask(t.id)} title="Eliminar" style={{background:"none",border:"none",cursor:"pointer",color:"rgba(248,113,113,.35)",padding:4,transition:"color .15s"}}
                        onMouseEnter={e=>e.currentTarget.style.color="#f87171"} onMouseLeave={e=>e.currentTarget.style.color="rgba(248,113,113,.35)"}><Trash2 size={14}/></button>
                    </div>
                  </div>
                );
              }):(
                <div style={{borderRadius:18,padding:"48px 24px",textAlign:"center",border:`1px dashed ${C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)"}`,background:C.dark===false?"rgba(0,0,0,.02)":"rgba(255,255,255,.01)"}}>
                  {taskFilter==="overdue"
                    ?<><CheckCircle size={36} style={{color:"#34d399",margin:"0 auto 12px",display:"block"}}/><p style={{fontWeight:800,fontSize:"1rem",marginBottom:5,color:"#34d399"}}>¡Sin vencidas!</p><p style={{fontSize:".8rem",color:C.td}}>Estás al corriente, sigue así.</p></>
                    :tasks.length===0
                    ?<><ClipboardList size={36} style={{color:C.td,margin:"0 auto 12px",display:"block"}}/>
                      <p style={{fontWeight:700,fontSize:"1rem",marginBottom:5}}>Sin tareas aún</p>
                      <p style={{fontSize:".8rem",color:C.td,marginBottom:14}}>Usa el composer de arriba para agregar tu primera tarea, o ábrelo desde el detalle de una materia.</p>
                      <p style={{fontSize:".68rem",color:C.td,opacity:.7}}>Tip: doble click en cualquier tarea te permite editarla</p></>
                    :<><ClipboardList size={36} style={{color:C.td,margin:"0 auto 12px",display:"block"}}/><p style={{fontWeight:700,fontSize:"1rem",marginBottom:5}}>Sin tareas en este filtro</p><p style={{fontSize:".8rem",color:C.td}}>Cambia de filtro o agrega una nueva.</p></>
                  }
                </div>
              )}
            </div>
            )}

            {/* Kanban view */}
            {taskViewMode==="kanban"&&(()=>{
              const now = new Date();
              const todayStr = now.toISOString().slice(0,10);
              const cols = [
                {id:"pending", label:"Pendientes", color:C.acc,      icon:<Circle size={12}/>,
                 filter:t=>!t.done && (!t.due || t.due > todayStr)},
                {id:"today",   label:"Hoy / Próximas", color:"#fbbf24", icon:<Clock size={12}/>,
                 filter:t=>!t.done && t.due && t.due <= todayStr},
                {id:"done",    label:"Completadas", color:"#34d399", icon:<CheckCircle size={12}/>,
                 filter:t=>t.done},
              ];

              const onDrop = (colId, taskId) => {
                const t = tasks.find(x=>x.id===taskId);
                if(!t) return;
                if(colId==="done" && !t.done){
                  toggleTask(taskId);
                } else if(colId!=="done" && t.done){
                  toggleTask(taskId);
                } else if(colId==="today" && !t.done){
                  // Set due to today if moved to "today"
                  setTasks(prev=>prev.map(x=>x.id===taskId?{...x,due:todayStr}:x));
                } else if(colId==="pending" && !t.done && t.due && t.due<=todayStr){
                  // Remove due date if moved back to pending
                  setTasks(prev=>prev.map(x=>x.id===taskId?{...x,due:""}:x));
                }
                setDragTaskId(null);
              };

              return(
                <div className="kanban-wrap" style={{
                  display:"grid",
                  gridTemplateColumns:"repeat(3, minmax(0, 1fr))",
                  gap:10, minHeight:400}}>
                  {cols.map(col=>{
                    const colTasks = allTasksView.filter(col.filter);
                    const isDragOver = dragOverCol===col.id && dragTaskId!==null;
                    return(
                      <div key={col.id}
                        onDragOver={e=>{e.preventDefault(); if(dragOverCol!==col.id) setDragOverCol(col.id);}}
                        onDragLeave={()=>{if(dragOverCol===col.id) setDragOverCol(null);}}
                        onDrop={e=>{e.preventDefault(); setDragOverCol(null); if(dragTaskId!==null) onDrop(col.id, dragTaskId);}}
                        className="g" style={{
                          borderRadius:14, padding:10,
                          background: isDragOver
                            ? `${col.color}14`
                            : C.dark===false?"rgba(0,0,0,.025)":"rgba(255,255,255,.02)",
                          border:`${isDragOver?"2px":"1px"} ${isDragOver?"dashed":"solid"} ${col.color}${isDragOver?"88":"25"}`,
                          transition:"all .15s",
                          display:"flex",flexDirection:"column",gap:8,minWidth:0}}>
                        {/* Column header */}
                        <div style={{display:"flex",alignItems:"center",gap:6,padding:"4px 4px 6px",borderBottom:`1px solid ${col.color}18`}}>
                          <span style={{color:col.color,display:"flex"}}>{col.icon}</span>
                          <span style={{fontSize:".66rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".08em",color:col.color}}>{col.label}</span>
                          <span style={{marginLeft:"auto",fontSize:".6rem",fontWeight:700,color:col.color,background:`${col.color}18`,padding:"1px 7px",borderRadius:999,minWidth:18,textAlign:"center"}}>{colTasks.length}</span>
                        </div>
                        {/* Cards */}
                        {colTasks.length===0?(
                          <div style={{padding:"20px 10px",textAlign:"center",fontSize:".66rem",color:C.td,opacity:.6}}>
                            Arrastra tareas aquí
                          </div>
                        ):colTasks.map(t=>{
                          const sub=sched.find(c=>c.sid===t.sid);
                          const sc=getSubjColor(t.sid);
                          const tc=t.type==="project"?"#a78bfa":t.type==="exam"?"#f87171":C.td;
                          const dragging = dragTaskId===t.id;
                          return(
                            <div key={t.id}
                              draggable
                              onDragStart={()=>setDragTaskId(t.id)}
                              onDragEnd={()=>{setDragTaskId(null); setDragOverCol(null);}}
                              style={{
                                padding:"9px 11px",
                                borderRadius:10,
                                background: C.dark===false?"rgba(255,255,255,.95)":C.panel,
                                border:`1px solid ${dragging?col.color+"55":C.bdr}`,
                                borderLeft:`3px solid ${sc.solid}`,
                                cursor:"grab",
                                opacity:dragging?.5:(t.done?.7:1),
                                transition:"opacity .15s, border-color .15s",
                                userSelect:"none",
                                display:"flex",flexDirection:"column",gap:5}}>
                              <div style={{display:"flex",alignItems:"flex-start",gap:7}}>
                                <button onClick={e=>{e.stopPropagation();toggleTask(t.id);}}
                                  style={{background:"none",border:"none",cursor:"pointer",color:t.done?"#10b981":tc,padding:0,flexShrink:0,marginTop:1}}>
                                  {t.done?<CheckCircle size={14}/>:<Circle size={14}/>}
                                </button>
                                <p style={{fontSize:".76rem",fontWeight:600,color:t.done?C.td:C.tm,
                                  textDecoration:t.done?"line-through":"none",flex:1,minWidth:0,lineHeight:1.3,
                                  wordBreak:"break-word"}}>{t.text}</p>
                              </div>
                              <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap",paddingLeft:21}}>
                                <span style={{fontSize:".54rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",color:sc.solid}}>{sub?.name?.split(" ")[0]||"General"}</span>
                                {t.type!=="task"&&<span style={{fontSize:".52rem",fontWeight:800,textTransform:"uppercase",color:tc,background:`${tc}15`,padding:"0 4px",borderRadius:3}}>{t.type==="project"?"Proy":"Exam"}</span>}
                                {t.due&&(()=>{
                                  const d=new Date(t.due+"T23:59");
                                  const diff=Math.ceil((d-now)/86400000);
                                  if(t.done)return null;
                                  if(diff<0)return <span style={{fontSize:".52rem",fontWeight:800,color:"#f87171"}}>Vencida</span>;
                                  if(diff===0)return <span style={{fontSize:".52rem",fontWeight:800,color:"#fbbf24"}}>Hoy</span>;
                                  if(diff<=3)return <span style={{fontSize:".52rem",fontWeight:700,color:"rgba(251,191,36,.8)"}}>{diff}d</span>;
                                  return null;
                                })()}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* ══════════════════ SOCIAL SECTION ══════════════════ */}
        {section==="social"&&(()=>{
          const me = user;
          const myCareer = me?.career||"ISC";
          const mySem = parseInt(me?.semester||"6");
          const mySubjIds = uSubjIds;

          const filtered = MOCK_STUDENTS.filter(s=>{
            const q = socialSearch.toLowerCase();
            const matchQ = !q || s.name.toLowerCase().includes(q) || s.career.toLowerCase().includes(q) || s.bio.toLowerCase().includes(q);
            const matchF = socialFilter==="all" ||
              (socialFilter==="same_career" && s.career===myCareer) ||
              (socialFilter==="same_sem"    && s.semester===mySem) ||
              (socialFilter==="mutual"      && s.subjects.some(sub=>mySubjIds.includes(sub))) ||
              (socialFilter==="online"      && s.online);
            return matchQ && matchF;
          }).sort((a,b)=>{
            // Online first, then by mutual subjects, then by name
            if(a.online !== b.online) return a.online ? -1 : 1;
            const am = a.subjects.filter(sub=>mySubjIds.includes(sub)).length;
            const bm = b.subjects.filter(sub=>mySubjIds.includes(sub)).length;
            if(am !== bm) return bm - am;
            return a.name.localeCompare(b.name);
          });

          const mutualSubs = s => s.subjects.filter(sub=>mySubjIds.includes(sub)).length;

          return(
          <div className="fu" style={{display:"flex",flexDirection:"column",gap:16}}>

            {/* Header */}
            <div>
              <h1 style={{fontWeight:900,fontSize:"clamp(1.5rem,4vw,2.4rem)",letterSpacing:"-.04em",marginBottom:4}}>Comunidad</h1>
              <p style={{color:C.td,fontSize:".82rem"}}>
                {MOCK_STUDENTS.length} estudiantes · UPIICSA IPN
              </p>
            </div>

            {/* Me card — mini identity chip */}
            {(()=>{
              const ring=getRingGrad(me?.ring||"pink");
              return(
              <div style={{
                borderRadius:18,padding:"14px 18px",
                background:C.dark===false?"rgba(255,255,255,.7)":C.panel,
                border:`1px solid ${C.acc}28`,
                display:"flex",alignItems:"center",gap:14,
                boxShadow:`0 0 0 1px ${C.acc}14, 0 4px 20px rgba(0,0,0,.12)`}}>
                {/* Avatar */}
                <div style={{position:"relative",flexShrink:0}}>
                  <div style={{width:44,height:44,borderRadius:"50%",
                    background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                    padding:2,boxShadow:`0 0 14px ${ring.a}55`}}>
                    <div style={{width:"100%",height:"100%",borderRadius:"50%",
                      background:C.dark===false?"#fff":C.bg,
                      display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                      {me?.avatar
                        ?<img src={me.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                        :<span style={{fontWeight:900,fontSize:"1rem",color:ring.a}}>{me?.name?.charAt(0).toUpperCase()}</span>}
                    </div>
                  </div>
                  <div style={{position:"absolute",bottom:0,right:0,width:10,height:10,borderRadius:"50%",
                    background:"#22c55e",border:`2px solid ${C.dark===false?"#fff":C.bg}`}}/>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                    <p style={{fontWeight:800,fontSize:".9rem",color:C.tm}}>{me?.name?.split(" ")[0]}</p>
                    <span style={{fontSize:".56rem",fontWeight:800,color:C.acc,background:`${C.acc}14`,
                      border:`1px solid ${C.acc}28`,padding:"1px 6px",borderRadius:999}}>TÚ</span>
                  </div>
                  <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                    <span style={{fontSize:".65rem",color:C.td,fontWeight:600}}>{myCareer}</span>
                    <span style={{width:3,height:3,borderRadius:"50%",background:C.td,opacity:.4}}/>
                    <span style={{fontSize:".65rem",color:C.td}}>{mySem}° semestre</span>
                    {me?.bio&&<><span style={{width:3,height:3,borderRadius:"50%",background:C.td,opacity:.4}}/><span style={{fontSize:".65rem",color:C.td,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:160}}>{me.bio}</span></>}
                  </div>
                </div>
                <button onClick={()=>setShowProf(true)} style={{
                  display:"flex",alignItems:"center",gap:5,
                  padding:"7px 12px",borderRadius:10,
                  background:`${C.acc}14`,border:`1px solid ${C.acc}28`,
                  color:C.acc,fontWeight:700,fontSize:".68rem",
                  cursor:"pointer",fontFamily:"'DM Sans',sans-serif",whiteSpace:"nowrap"}}>
                  <User size={11}/>Editar
                </button>
              </div>
              );
            })()}

            {/* Quick stats — connections at a glance */}
            {(()=>{
              const onlineNow = MOCK_STUDENTS.filter(s=>s.online).length;
              const sameCareer = MOCK_STUDENTS.filter(s=>s.career===myCareer).length;
              const withMutualSubj = MOCK_STUDENTS.filter(s=>s.subjects.some(sub=>mySubjIds.includes(sub))).length;
              return(
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:8}}>
                  {[
                    {l:"En línea ahora",v:onlineNow,c:"#22c55e",I:Users},
                    {l:`En ${myCareer}`,v:sameCareer,c:C.acc,I:GraduationCap},
                    {l:"Materias en común",v:withMutualSubj,c:"#a78bfa",I:BookOpen},
                  ].map((s,i)=>(
                    <div key={i} className="g" style={{borderRadius:11,padding:"10px 12px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
                        <s.I size={11} style={{color:s.c}}/>
                        <p style={{fontSize:".53rem",fontWeight:800,color:C.td,
                          textTransform:"uppercase",letterSpacing:".09em"}}>{s.l}</p>
                      </div>
                      <p style={{fontSize:"1.05rem",fontWeight:900,color:C.tm,lineHeight:1}}>{s.v}</p>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Search + filters */}
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              <div style={{display:"flex",alignItems:"center",gap:8,
                background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.05)",
                border:`1px solid ${C.bdr}`,borderRadius:14,padding:"9px 14px"}}>
                <Search size={14} style={{color:C.td,flexShrink:0}}/>
                <input value={socialSearch} onChange={e=>setSocialSearch(e.target.value)}
                  placeholder="Buscar por nombre, carrera, bio…"
                  style={{background:"none",border:"none",outline:"none",color:C.tm,
                    fontSize:".87rem",fontFamily:"'DM Sans',sans-serif",flex:1}}/>
                {socialSearch&&(
                  <span style={{fontSize:".58rem",fontWeight:700,color:C.td,
                    background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",
                    padding:"2px 7px",borderRadius:999,whiteSpace:"nowrap"}}>
                    {filtered.length}
                  </span>
                )}
                {socialSearch&&<button onClick={()=>setSocialSearch("")} style={{background:"none",border:"none",cursor:"pointer",color:C.td}}><X size={12}/></button>}
              </div>
              <div className="hs" style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:2}}>
                {[
                  {id:"all",         l:"Todos",         count:MOCK_STUDENTS.length},
                  {id:"same_career", l:`Solo ${myCareer}`, count:MOCK_STUDENTS.filter(s=>s.career===myCareer).length},
                  {id:"same_sem",    l:`${mySem}° Semestre`, count:MOCK_STUDENTS.filter(s=>s.semester===mySem).length},
                  {id:"mutual",      l:"Materias en común", count:MOCK_STUDENTS.filter(s=>s.subjects.some(sub=>mySubjIds.includes(sub))).length},
                  {id:"online",      l:"En línea",      count:MOCK_STUDENTS.filter(s=>s.online).length},
                ].map(f=>(
                  <button key={f.id} onClick={()=>setSocialFilter(f.id)} style={{
                    flexShrink:0,
                    padding:"5px 12px",borderRadius:20,cursor:"pointer",
                    fontFamily:"'DM Sans',sans-serif",
                    background:socialFilter===f.id?C.acc:`${C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"}`,
                    border:`1px solid ${socialFilter===f.id?C.acc:C.bdr}`,
                    color:socialFilter===f.id?C.atext:C.td,
                    fontSize:".65rem",fontWeight:700,
                    transition:"all .15s",
                    display:"flex",alignItems:"center",gap:5}}>
                    <span>{f.l}</span>
                    <span style={{
                      fontSize:".55rem",fontWeight:800,
                      opacity:socialFilter===f.id?.85:.65}}>{f.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Students grid */}
            {filtered.length===0?(
              <div style={{textAlign:"center",padding:"48px 20px",
                border:`1px dashed ${C.dark===false?"rgba(0,0,0,.1)":"rgba(255,255,255,.07)"}`,
                borderRadius:18}}>
                <Users size={32} style={{color:C.td,margin:"0 auto 10px",display:"block",opacity:.5}}/>
                <p style={{fontWeight:700,fontSize:".9rem",marginBottom:4}}>
                  {socialSearch?"Sin resultados para tu búsqueda":"Nadie en este filtro"}
                </p>
                <p style={{fontSize:".78rem",color:C.td,marginBottom:14}}>
                  {socialSearch
                    ?`No encontramos a nadie con "${socialSearch}". Intenta con otro término.`
                    :"Cambia de filtro para ver más estudiantes."}
                </p>
                {(socialSearch||socialFilter!=="all")&&(
                  <button onClick={()=>{setSocialSearch("");setSocialFilter("all");}}
                    style={{display:"inline-flex",alignItems:"center",gap:6,
                      padding:"7px 14px",borderRadius:9,border:"none",cursor:"pointer",
                      background:C.acc,color:C.atext,fontWeight:700,fontSize:".72rem",
                      fontFamily:"'DM Sans',sans-serif"}}>
                    <X size={11}/>Limpiar filtros
                  </button>
                )}
              </div>
            ):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(260px,100%),1fr))",gap:10}}>
                {filtered.map(s=>{
                  const mutual = mutualSubs(s);
                  const gpaCol = s.gpa>=8?"#34d399":s.gpa>=6?"#fbbf24":"#f87171";
                  return(
                    <div key={s.id} className="g ch" onClick={()=>setSelStudent(s)}
                      style={{borderRadius:18,padding:"16px",cursor:"pointer",position:"relative",overflow:"hidden"}}>

                      {/* Online badge */}
                      {s.online&&(
                        <div style={{position:"absolute",top:12,right:12,display:"flex",alignItems:"center",gap:4,
                          background:"rgba(34,197,94,.1)",border:"1px solid rgba(34,197,94,.2)",
                          borderRadius:999,padding:"2px 7px"}}>
                          <div style={{width:5,height:5,borderRadius:"50%",background:"#22c55e",
                            animation:"pulse 2s ease-in-out infinite"}}/>
                          <span style={{fontSize:".52rem",fontWeight:800,color:"#22c55e"}}>Online</span>
                        </div>
                      )}

                      {/* Avatar + name */}
                      <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
                        <div style={{width:46,height:46,borderRadius:"50%",flexShrink:0,
                          background:`linear-gradient(135deg,${s.ringA},${s.ringB})`,
                          padding:2,boxShadow:`0 0 14px ${s.ringA}44`}}>
                          <div style={{width:"100%",height:"100%",borderRadius:"50%",
                            background:C.dark===false?"#fff":C.bg,
                            display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <span style={{fontWeight:900,fontSize:"1.05rem",color:s.ringA}}>
                              {s.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div style={{flex:1,minWidth:0}}>
                          <p style={{fontWeight:800,fontSize:".88rem",color:C.tm,
                            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:3}}>
                            {s.name}
                          </p>
                          <div style={{display:"flex",gap:5,alignItems:"center"}}>
                            <span style={{fontSize:".62rem",fontWeight:700,
                              color:s.ringA,background:`${s.ringA}14`,
                              border:`1px solid ${s.ringA}22`,
                              padding:"1px 7px",borderRadius:999}}>{s.career}</span>
                            <span style={{fontSize:".6rem",color:C.td}}>{s.semester}° sem</span>
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      {s.bio&&(
                        <p style={{fontSize:".72rem",color:C.td,marginBottom:10,lineHeight:1.4,
                          overflow:"hidden",display:"-webkit-box",
                          WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{s.bio}</p>
                      )}

                      {/* Footer row */}
                      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
                        paddingTop:10,borderTop:`1px solid ${C.bdr}`}}>
                        <div style={{display:"flex",alignItems:"baseline",gap:4}}>
                          <span style={{fontWeight:900,fontSize:"1.1rem",color:gpaCol,lineHeight:1}}>{s.gpa}</span>
                          <span style={{fontSize:".56rem",fontWeight:700,color:C.td,textTransform:"uppercase",letterSpacing:".06em"}}>GPA</span>
                        </div>
                        {mutual>0&&(
                          <div style={{display:"flex",alignItems:"center",gap:4,
                            background:`${C.acc}10`,border:`1px solid ${C.acc}22`,
                            borderRadius:999,padding:"3px 8px"}}>
                            <BookMarked size={9} style={{color:C.acc}}/>
                            <span style={{fontSize:".6rem",fontWeight:700,color:C.acc}}>
                              {mutual} en común
                            </span>
                          </div>
                        )}
                        <button onClick={e=>{e.stopPropagation();toast(`Solicitud enviada a ${s.name.split(" ")[0]}`,"success");}} style={{
                          display:"flex",alignItems:"center",gap:4,
                          padding:"5px 10px",borderRadius:8,
                          background:`${C.acc}14`,border:`1px solid ${C.acc}28`,
                          color:C.acc,fontWeight:700,fontSize:".62rem",
                          cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                          <UserPlus size={9}/>Conectar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
          );
        })()}

        {/* ══════════════════ APUNTES SECTION ══════════════════ */}
        {section==="stats"&&(
          <div className="fu">

            {/* ──────────── EDITOR ──────────── */}
            {noteOpenNote&&(()=>{
              const sc = noteOpenNote.sid?getSubjColor(noteOpenNote.sid):null;
              const ti = noteTypeInfo(noteOpenNote.type);
              const subjName = noteOpenNote.sid?((sched.find(cl=>cl.sid===noteOpenNote.sid))||{name:noteOpenNote.sid}).name:"";
              const visibleNotes = noteVisible;
              const curIdx = visibleNotes.findIndex(n=>n.id===noteOpenNote.id);
              const prevNote = curIdx>0 ? visibleNotes[curIdx-1] : null;
              const nextNote = curIdx>=0 && curIdx<visibleNotes.length-1 ? visibleNotes[curIdx+1] : null;
              const wc = noteWordCount(noteOpenNote.body||"");
              const cc = (noteOpenNote.body||"").length;
              const rt = noteReadingTime(noteOpenNote.body||"");
              // Compute checkbox progress
              const cbMatches = (noteOpenNote.body||"").match(/^[-*]\s\[([ xX])\]/gm) || [];
              const cbDone = cbMatches.filter(m=>/\[[xX]\]/.test(m)).length;
              const cbTotal = cbMatches.length;
              const cbPct = cbTotal>0 ? Math.round((cbDone/cbTotal)*100) : 0;

              // Markdown helpers for toolbar
              const insertAtCursor = (before,after)=>{
                const ta = noteBodyRef.current;
                if(!ta) return;
                const start = ta.selectionStart;
                const end   = ta.selectionEnd;
                const body  = noteOpenNote.body||"";
                const sel   = body.slice(start,end);
                const newBody = body.slice(0,start) + before + sel + (after||"") + body.slice(end);
                updateNote(noteOpenNote.id,{body:newBody});
                setTimeout(()=>{
                  ta.focus();
                  if(sel){ ta.selectionStart=start+before.length; ta.selectionEnd=start+before.length+sel.length; }
                  else { ta.selectionStart=ta.selectionEnd=start+before.length; }
                },10);
              };
              const insertLinePrefix = (prefix)=>{
                const ta = noteBodyRef.current;
                if(!ta) return;
                const start = ta.selectionStart;
                const body  = noteOpenNote.body||"";
                const lineStart = body.lastIndexOf("\n",start-1)+1;
                const newBody = body.slice(0,lineStart) + prefix + body.slice(lineStart);
                updateNote(noteOpenNote.id,{body:newBody});
                setTimeout(()=>{ ta.focus(); ta.selectionStart=ta.selectionEnd=start+prefix.length; },10);
              };

              return(
              <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 160px)",maxWidth:780,margin:"0 auto"}}>

                {/* Top row — back + nav + actions */}
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10,flexWrap:"wrap"}}>
                  <button onClick={()=>setSelNote(null)} style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",borderRadius:10,border:"1px solid "+noteCBdr,background:noteCBg,color:C.td,fontWeight:700,fontSize:".72rem",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>
                    <ChevronLeft size={13}/>Apuntes
                  </button>

                  {/* Note nav arrows */}
                  {visibleNotes.length>1&&(
                    <div style={{display:"flex",borderRadius:9,overflow:"hidden",border:"1px solid "+noteCBdr}}>
                      <button onClick={()=>prevNote&&(touchNoteOpened(prevNote.id),setSelNote(prevNote.id))} disabled={!prevNote}
                        title={prevNote?prevNote.title||"Anterior":"No hay anterior"}
                        style={{width:30,height:30,border:"none",cursor:prevNote?"pointer":"not-allowed",
                          background:noteCBg,color:prevNote?C.td:C.td+"40",
                          display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <ChevronLeft size={13}/>
                      </button>
                      <span style={{padding:"0 8px",height:30,display:"flex",alignItems:"center",
                        background:noteCBg,fontSize:".58rem",color:C.td,fontWeight:700,
                        borderLeft:"1px solid "+noteCBdr,borderRight:"1px solid "+noteCBdr,whiteSpace:"nowrap"}}>
                        {curIdx+1} / {visibleNotes.length}
                      </span>
                      <button onClick={()=>nextNote&&(touchNoteOpened(nextNote.id),setSelNote(nextNote.id))} disabled={!nextNote}
                        title={nextNote?nextNote.title||"Siguiente":"No hay siguiente"}
                        style={{width:30,height:30,border:"none",cursor:nextNote?"pointer":"not-allowed",
                          background:noteCBg,color:nextNote?C.td:C.td+"40",
                          display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <ChevronRight size={13}/>
                      </button>
                    </div>
                  )}

                  <div style={{flex:1}}/>

                  <select value={noteOpenNote.sid||""} onChange={e=>updateNote(noteOpenNote.id,{sid:e.target.value||null})} className="inp sel" style={{padding:"6px 28px 6px 10px",fontSize:".72rem",maxWidth:140,borderRadius:9,color:noteOpenNote.sid?getSubjColor(noteOpenNote.sid).solid:C.td}}>
                    <option value="">Sin materia</option>
                    {uSubjIds.map(sid=>{
                      var nm=sched.find(cl=>cl.sid===sid);
                      return(<option key={sid} value={sid}>{(nm?nm.name:sid).split(" ")[0]}</option>);
                    })}
                  </select>
                  <select value={noteOpenNote.type} onChange={e=>updateNote(noteOpenNote.id,{type:e.target.value})} className="inp sel" style={{padding:"6px 28px 6px 10px",fontSize:".72rem",maxWidth:120,borderRadius:9,color:noteTypeInfo(noteOpenNote.type).color}}>
                    {NOTE_TYPES_DATA.map(tp=>(
                      <option key={tp.id} value={tp.id}>{tp.emoji} {tp.label}</option>
                    ))}
                  </select>

                  {/* Edit / preview toggle */}
                  <div style={{display:"flex",borderRadius:9,overflow:"hidden",border:"1px solid "+noteCBdr}}>
                    <button onClick={()=>setNPrev(false)} title="Editar"
                      style={{width:30,height:30,border:"none",cursor:"pointer",
                        background:!notePreview?(C.acc+"22"):noteCBg,
                        color:!notePreview?C.acc:C.td,
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Edit2 size={12}/>
                    </button>
                    <button onClick={()=>setNPrev(true)} title="Vista previa"
                      style={{width:30,height:30,border:"none",cursor:"pointer",
                        borderLeft:"1px solid "+noteCBdr,
                        background:notePreview?(C.acc+"22"):noteCBg,
                        color:notePreview?C.acc:C.td,
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <Eye size={12}/>
                    </button>
                  </div>

                  <button onClick={()=>pinNote(noteOpenNote.id)} title="Fijar (Ctrl+P)"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:noteOpenNote.pinned?(C.acc+"18"):noteCBg,color:noteOpenNote.pinned?C.acc:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Star size={12} style={{fill:noteOpenNote.pinned?C.acc:"transparent"}}/>
                  </button>
                  <button onClick={()=>{
                    const src=noteOpenNote;
                    const n={id:Date.now(),title:(src.title||"")+" (copia)",body:src.body||"",sid:src.sid,type:src.type,pinned:false,tags:src.tags?src.tags.slice():[],lastOpenedAt:Date.now(),createdAt:Date.now(),updatedAt:Date.now()};
                    setNotes(p=>[n,...p]);
                    setSelNote(n.id);
                    toast("Apunte duplicado","success");
                  }} title="Duplicar (Ctrl+D)"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:noteCBg,color:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Copy size={12}/>
                  </button>
                  <button onClick={()=>makeTaskFromNote(noteOpenNote)} title="Crear tarea"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:noteCBg,color:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <CheckSquare size={12}/>
                  </button>
                  <button onClick={()=>setShowNoteStats(v=>!v)} title="Detalles"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:showNoteStats?(C.acc+"18"):noteCBg,color:showNoteStats?C.acc:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Info size={12}/>
                  </button>
                  <button onClick={()=>{
                    // Export single note as markdown
                    var n = noteOpenNote;
                    var subjPart = n.sid?(((sched.find(c=>c.sid===n.sid))||{name:n.sid}).name+"\n"):"";
                    var tagPart = (n.tags&&n.tags.length>0)?("Tags: "+n.tags.map(t=>"#"+t).join(" ")+"\n"):"";
                    var typePart = "Tipo: "+noteTypeInfo(n.type).label+"\n";
                    var datePart = "Creado: "+new Date(n.createdAt).toLocaleString("es-MX")+"\n";
                    var header = (n.title?("# "+n.title+"\n\n"):"")+subjPart+typePart+tagPart+datePart+"\n---\n\n";
                    var blob = new Blob([header+(n.body||"")], {type:"text/markdown;charset=utf-8"});
                    var url = URL.createObjectURL(blob);
                    var a = document.createElement("a");
                    a.href = url;
                    var fname = (n.title||"apunte").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"apunte";
                    a.download = fname+".md";
                    a.click();
                    URL.revokeObjectURL(url);
                    toast("Exportado como Markdown","success");
                  }} title="Exportar como Markdown"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:noteCBg,color:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Download size={12}/>
                  </button>
                  <button onClick={()=>{
                    // Print: open new window with rendered markdown + print dialog
                    var n = noteOpenNote;
                    var subjPart = n.sid?(((sched.find(c=>c.sid===n.sid))||{name:n.sid}).name):"";
                    var tagPart = (n.tags&&n.tags.length>0)?n.tags.map(t=>"#"+t).join(" "):"";
                    var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+escapeHtml(n.title||"Apunte")+'</title><style>body{font-family:Georgia,"Times New Roman",serif;max-width:680px;margin:40px auto;padding:0 24px;color:#222;line-height:1.7;font-size:14px}h1{font-size:1.8rem;margin-bottom:6px;border-bottom:2px solid #222;padding-bottom:8px}h2{font-size:1.3rem;margin:24px 0 8px;font-weight:800}h3{font-size:1.1rem;margin:18px 0 6px;font-weight:800}h4{font-size:1rem;margin:14px 0 4px;font-weight:800}.meta{color:#666;font-size:11px;margin-bottom:24px;display:flex;flex-wrap:wrap;gap:14px}.meta span{display:inline-block}code{background:#f0f0f0;padding:1px 5px;border-radius:3px;font-family:Menlo,Consolas,monospace;font-size:12px}blockquote{border-left:3px solid #888;padding-left:12px;color:#555;margin:8px 0}hr{border:none;border-top:1px solid #ccc;margin:14px 0}img{max-width:100%}ul,ol{padding-left:22px}li{margin-bottom:3px}@media print{body{margin:0;padding:20px}}</style></head><body><h1>'+escapeHtml(n.title||"Sin título")+'</h1><div class="meta">'+(subjPart?'<span><strong>Materia:</strong> '+escapeHtml(subjPart)+'</span>':'')+'<span><strong>Tipo:</strong> '+escapeHtml(noteTypeInfo(n.type).label)+'</span>'+(tagPart?'<span><strong>Tags:</strong> '+escapeHtml(tagPart)+'</span>':'')+'<span><strong>Creado:</strong> '+new Date(n.createdAt).toLocaleDateString("es-MX")+'</span></div>'+renderNoteMD(n.body||"",notes,n.id)+'<script>window.onload=function(){window.print();}</script></body></html>';
                    var w = window.open("","_blank");
                    if(w){ w.document.write(html); w.document.close(); }
                    else toast("Permite popups para imprimir","error");
                  }} title="Imprimir / PDF"
                    style={{width:30,height:30,borderRadius:9,border:"1px solid "+noteCBdr,background:noteCBg,color:C.td,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <FileText size={12}/>
                  </button>
                  <button onClick={()=>{
                    if(confirmDeleteNote){deleteNote(noteOpenNote.id);setConfirmDeleteNote(false);}
                    else{setConfirmDeleteNote(true);setTimeout(()=>setConfirmDeleteNote(false),3000);}
                  }} title={confirmDeleteNote?"Click para confirmar":"Eliminar"}
                    style={{display:"flex",alignItems:"center",gap:5,padding:confirmDeleteNote?"0 10px":"0",height:30,borderRadius:9,
                      border:confirmDeleteNote?"1px solid #f87171":"1px solid rgba(248,113,113,.2)",
                      background:confirmDeleteNote?"#f8717125":"rgba(248,113,113,.07)",
                      color:"#f87171",cursor:"pointer",
                      width:confirmDeleteNote?"auto":30,
                      justifyContent:"center",
                      fontSize:".62rem",fontWeight:800,
                      fontFamily:"'DM Sans',sans-serif",
                      transition:"all .15s"}}>
                    <Trash2 size={12}/>{confirmDeleteNote&&<span>¿Confirmar?</span>}
                  </button>
                </div>

                {/* Subject color stripe */}
                {noteOpenNote.sid&&(
                  <div style={{height:2,borderRadius:9999,marginBottom:14,background:"linear-gradient(90deg,"+sc.solid+","+sc.solid+"00)",opacity:.7}}/>
                )}

                {/* Title input */}
                <input className="inp" placeholder="Título del apunte..."
                  value={noteOpenNote.title||""}
                  onChange={e=>updateNote(noteOpenNote.id,{title:e.target.value})}
                  style={{fontSize:"1.45rem",fontWeight:900,letterSpacing:"-.02em",background:"transparent",border:"none",borderBottom:"1px solid "+noteCBdr,borderRadius:0,padding:"0 0 10px",marginBottom:10,color:C.tm,boxShadow:"none"}}/>

                {/* Tags row */}
                <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap",marginBottom:10}}>
                  <Tag size={11} style={{color:C.td,flexShrink:0}}/>
                  {(noteOpenNote.tags||[]).map(tg=>(
                    <span key={tg} onClick={()=>removeNoteTag(noteOpenNote.id,tg)}
                      style={{display:"inline-flex",alignItems:"center",gap:3,
                        padding:"2px 8px",borderRadius:999,fontSize:".62rem",fontWeight:700,
                        background:(sc?sc.solid:C.acc)+"15",
                        color:sc?sc.solid:C.acc,
                        border:"1px solid "+(sc?sc.solid:C.acc)+"30",
                        cursor:"pointer"}}
                      title="Click para quitar">
                      #{tg}<X size={9} style={{opacity:.7}}/>
                    </span>
                  ))}
                  <input
                    value={tagInput}
                    onChange={e=>setTagInput(e.target.value)}
                    onKeyDown={e=>{
                      if((e.key==="Enter"||e.key===","||e.key===" ")&&tagInput.trim()){
                        e.preventDefault();
                        addNoteTag(noteOpenNote.id,tagInput);
                        setTagInput("");
                      } else if(e.key==="Backspace"&&!tagInput&&(noteOpenNote.tags||[]).length>0){
                        var lastTag = (noteOpenNote.tags||[]).slice(-1)[0];
                        removeNoteTag(noteOpenNote.id,lastTag);
                      }
                    }}
                    placeholder={(noteOpenNote.tags||[]).length===0?"Agregar tag... (Enter)":""}
                    style={{flex:"1 1 80px",minWidth:60,padding:"2px 6px",
                      background:"transparent",border:"none",outline:"none",
                      fontSize:".68rem",color:C.tm,
                      fontFamily:"'DM Sans',sans-serif"}}/>
                </div>

                {/* Checkbox progress (only if note has checkboxes) */}
                {cbTotal>0&&(
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,
                    padding:"7px 11px",borderRadius:9,
                    background:noteCBg,border:"1px solid "+noteCBdr}}>
                    <CheckSquare size={11} style={{color:cbDone===cbTotal?"#34d399":C.acc,flexShrink:0}}/>
                    <span style={{fontSize:".66rem",fontWeight:800,color:cbDone===cbTotal?"#34d399":C.tm,flexShrink:0}}>
                      {cbDone}/{cbTotal}
                    </span>
                    <div style={{flex:1,height:5,borderRadius:999,
                      background:C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.05)",
                      overflow:"hidden",minWidth:60}}>
                      <div style={{
                        height:"100%",width:cbPct+"%",
                        background:"linear-gradient(90deg,"+(cbDone===cbTotal?"#34d399":C.acc)+","+(cbDone===cbTotal?"#34d399":C.acc)+"aa)",
                        borderRadius:999,
                        transition:"width .4s,background .3s"}}/>
                    </div>
                    <span style={{fontSize:".58rem",fontWeight:700,color:C.td,flexShrink:0}}>
                      {cbPct}%
                    </span>
                  </div>
                )}

                {/* Markdown toolbar (only in edit mode) */}
                {!notePreview&&(
                  <div style={{display:"flex",alignItems:"center",gap:3,padding:"5px 6px",
                    border:"1px solid "+noteCBdr,borderRadius:9,marginBottom:8,
                    background:noteCBg,flexWrap:"wrap"}}>
                    {[
                      {ic:<span style={{fontWeight:900,fontSize:".75rem"}}>H</span>,fn:()=>insertLinePrefix("# "),title:"Heading 1"},
                      {ic:<span style={{fontWeight:900,fontSize:".7rem",letterSpacing:"-.05em"}}>H₂</span>,fn:()=>insertLinePrefix("## "),title:"Heading 2"},
                      {sep:true},
                      {ic:<Bold size={12}/>,fn:()=>insertAtCursor("**","**"),title:"Negrita"},
                      {ic:<Italic size={12}/>,fn:()=>insertAtCursor("*","*"),title:"Cursiva"},
                      {ic:<span style={{textDecoration:"line-through",fontSize:".7rem",fontWeight:700}}>S</span>,fn:()=>insertAtCursor("~~","~~"),title:"Tachado"},
                      {ic:<span style={{fontFamily:"DM Mono,monospace",fontSize:".7rem"}}>{'</>'}</span>,fn:()=>insertAtCursor("`","`"),title:"Código"},
                      {sep:true},
                      {ic:<List size={12}/>,fn:()=>insertLinePrefix("- "),title:"Lista"},
                      {ic:<span style={{fontFamily:"DM Mono,monospace",fontSize:".68rem",fontWeight:700}}>1.</span>,fn:()=>insertLinePrefix("1. "),title:"Numerada"},
                      {ic:<CheckSquare size={12}/>,fn:()=>insertLinePrefix("- [ ] "),title:"Checkbox"},
                      {ic:<span style={{fontWeight:900,fontSize:".85rem",lineHeight:.7}}>"</span>,fn:()=>insertLinePrefix("> "),title:"Cita"},
                      {sep:true},
                      {ic:<Link size={12}/>,fn:()=>insertAtCursor("[","](https://)"),title:"Enlace"},
                      {ic:<span style={{fontFamily:"DM Mono,monospace",fontSize:".7rem",fontWeight:800}}>[[</span>,fn:()=>insertAtCursor("[[","]]"),title:"Backlink a otro apunte"},
                      {ic:<Camera size={12}/>,fn:()=>insertAtCursor("![",  "](https://)"),title:"Imagen"},
                      {ic:<Minus size={12}/>,fn:()=>insertLinePrefix("---\n"),title:"Separador"},
                    ].map((b,i)=>{
                      if(b.sep) return <div key={i} style={{width:1,height:18,background:noteCBdr,margin:"0 2px"}}/>;
                      return(
                        <button key={i} onClick={b.fn} title={b.title}
                          style={{width:26,height:26,borderRadius:6,border:"none",cursor:"pointer",
                            background:"transparent",color:C.td,
                            display:"flex",alignItems:"center",justifyContent:"center",
                            transition:"all .12s"}}
                          onMouseEnter={e=>{e.currentTarget.style.background=C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)";e.currentTarget.style.color=C.tm;}}
                          onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.td;}}>
                          {b.ic}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Stats panel (collapsible) */}
                {showNoteStats&&(
                  <div style={{
                    display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",
                    gap:6,marginBottom:10,padding:"10px 12px",borderRadius:11,
                    background:noteCBg,border:"1px solid "+noteCBdr}}>
                    {[
                      {l:"Palabras",v:wc,c:C.acc},
                      {l:"Caracteres",v:cc,c:"#a78bfa"},
                      {l:"Lectura",v:rt,c:"#34d399"},
                      {l:"Líneas",v:(noteOpenNote.body||"").split("\n").length,c:"#fbbf24"},
                      {l:"Creado",v:noteRelTime(noteOpenNote.createdAt),c:C.td},
                      {l:"Editado",v:noteRelTime(noteOpenNote.updatedAt),c:C.td},
                    ].map((s,i)=>(
                      <div key={i} style={{textAlign:"center"}}>
                        <p style={{fontSize:".82rem",fontWeight:900,color:s.c,lineHeight:1.1}}>{s.v}</p>
                        <p style={{fontSize:".52rem",fontWeight:700,color:C.td,textTransform:"uppercase",letterSpacing:".07em",marginTop:2}}>{s.l}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Editor / preview */}
                {!notePreview?(
                  <textarea ref={noteBodyRef}
                    placeholder="Empieza a escribir...
Soporta markdown: # título · **negrita** · *cursiva* · - listas · [enlace](url) · `código`

Atajos: Ctrl+S guardar · Ctrl+P fijar · Ctrl+D duplicar · Ctrl+B negrita · Ctrl+I cursiva"
                    value={noteOpenNote.body||""}
                    onChange={e=>updateNote(noteOpenNote.id,{body:e.target.value})}
                    onKeyDown={e=>{
                      // Alt+Left/Right → navigate between notes
                      if(e.altKey&&!e.ctrlKey&&!e.metaKey){
                        if(e.key==="ArrowLeft"&&prevNote){e.preventDefault();touchNoteOpened(prevNote.id);setSelNote(prevNote.id);return;}
                        if(e.key==="ArrowRight"&&nextNote){e.preventDefault();touchNoteOpened(nextNote.id);setSelNote(nextNote.id);return;}
                      }
                      // Enter on list line → auto-continue
                      if(e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
                        const ta = e.currentTarget;
                        const start = ta.selectionStart;
                        const body = noteOpenNote.body||"";
                        const lineStart = body.lastIndexOf("\n",start-1)+1;
                        const currentLine = body.slice(lineStart,start);
                        // Match: -, *, 1., - [ ], - [x]
                        const cb = currentLine.match(/^([-*])\s\[([ xX])\]\s/);
                        const ul = !cb && currentLine.match(/^([-*])\s/);
                        const ol = !cb && !ul && currentLine.match(/^(\d+)\.\s/);
                        if(cb || ul || ol){
                          // If line is empty after marker → exit list (remove marker)
                          const afterMarker = cb ? currentLine.slice(cb[0].length) : ul ? currentLine.slice(ul[0].length) : currentLine.slice(ol[0].length);
                          if(!afterMarker.trim()){
                            e.preventDefault();
                            const newBody = body.slice(0,lineStart) + body.slice(start);
                            updateNote(noteOpenNote.id,{body:newBody});
                            setTimeout(()=>{ ta.selectionStart=ta.selectionEnd=lineStart; },10);
                            return;
                          }
                          e.preventDefault();
                          let prefix;
                          if(cb) prefix = "\n"+cb[1]+" [ ] ";
                          else if(ul) prefix = "\n"+ul[1]+" ";
                          else prefix = "\n"+(parseInt(ol[1],10)+1)+". ";
                          const newBody = body.slice(0,start) + prefix + body.slice(start);
                          updateNote(noteOpenNote.id,{body:newBody});
                          setTimeout(()=>{ ta.selectionStart=ta.selectionEnd=start+prefix.length; },10);
                          return;
                        }
                      }
                      // Tab → indent (insert 2 spaces)
                      if(e.key==="Tab"&&!e.ctrlKey&&!e.metaKey){
                        e.preventDefault();
                        insertAtCursor("  ","");
                        return;
                      }
                      if(!(e.ctrlKey||e.metaKey))return;
                      const k=e.key.toLowerCase();
                      if(k==="s"){e.preventDefault();toast("Guardado ✓","success");}
                      else if(k==="p"){e.preventDefault();pinNote(noteOpenNote.id);toast(noteOpenNote.pinned?"Apunte desfijado":"Apunte fijado","success");}
                      else if(k==="d"){
                        e.preventDefault();
                        const src=noteOpenNote;
                        const n={id:Date.now(),title:(src.title||"")+" (copia)",body:src.body||"",sid:src.sid,type:src.type,pinned:false,tags:src.tags?src.tags.slice():[],lastOpenedAt:Date.now(),createdAt:Date.now(),updatedAt:Date.now()};
                        setNotes(p=>[n,...p]);
                        setSelNote(n.id);
                        toast("Apunte duplicado","success");
                      }
                      else if(k==="b"){e.preventDefault();insertAtCursor("**","**");}
                      else if(k==="i"){e.preventDefault();insertAtCursor("*","*");}
                      else if(k==="e"){e.preventDefault();setNPrev(v=>!v);}
                    }}
                    style={{flex:1,resize:"none",background:"transparent",border:"none",outline:"none",color:C.tm,fontSize:".92rem",lineHeight:1.75,fontFamily:"DM Sans,sans-serif",padding:0,overflowY:"auto"}}/>
                ):(()=>{
                  const headings = extractHeadings(noteOpenNote.body||"");
                  const showTOC = headings.length >= 2;
                  return(
                    <div style={{flex:1,minHeight:0,display:"flex",gap:14,overflow:"hidden"}}>
                      <div className="hs" style={{flex:1,minWidth:0,overflowY:"auto",padding:"4px 2px",color:C.tm,fontSize:".92rem",lineHeight:1.75}}
                        onClick={e=>{
                          var t = e.target;
                          while(t && t!==e.currentTarget){
                            // Click on backlink
                            if(t.dataset && t.dataset.noteref){
                              e.preventDefault();
                              var refId = parseInt(t.dataset.noteref,10);
                              if(!isNaN(refId)){
                                touchNoteOpened(refId);
                                setSelNote(refId);
                                setNPrev(false);
                              }
                              return;
                            }
                            // Click on checkbox
                            if(t.dataset && t.dataset.cbline!==undefined){
                              e.preventDefault();
                              var lineIdx = parseInt(t.dataset.cbline,10);
                              if(!isNaN(lineIdx)){
                                var bodyLines = (noteOpenNote.body||"").split("\n");
                                if(lineIdx<bodyLines.length){
                                  var line = bodyLines[lineIdx];
                                  var checked = /\[[xX]\]/.test(line);
                                  bodyLines[lineIdx] = checked
                                    ? line.replace(/\[[xX]\]/, "[ ]")
                                    : line.replace(/\[\s\]/, "[x]");
                                  updateNote(noteOpenNote.id,{body:bodyLines.join("\n")});
                                }
                              }
                              return;
                            }
                            t = t.parentElement;
                          }
                        }}
                        dangerouslySetInnerHTML={{__html: (noteOpenNote.body||"").trim()
                          ? renderNoteMD(noteOpenNote.body, notes, noteOpenNote.id)
                          : '<p style="color:'+C.td+';font-style:italic">Este apunte está vacío. Cambia a modo edición para escribir.</p>'}}/>
                      {showTOC&&(
                        <div className="note-toc hs" style={{
                          flexShrink:0,width:200,overflowY:"auto",
                          padding:"10px 12px",borderRadius:11,
                          background:noteCBg,border:"1px solid "+noteCBdr,
                          alignSelf:"flex-start",maxHeight:"100%"}}>
                          <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",
                            letterSpacing:".11em",color:C.td,marginBottom:8}}>
                            Contenido
                          </p>
                          <div style={{display:"flex",flexDirection:"column",gap:2}}>
                            {headings.map((h,i)=>(
                              <a key={i} href={"#"+h.id}
                                onClick={e=>{
                                  e.preventDefault();
                                  var el = document.getElementById(h.id);
                                  if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
                                }}
                                style={{
                                  fontSize:h.level===1?".74rem":".68rem",
                                  fontWeight:h.level===1?800:600,
                                  color:h.level===1?C.tm:C.td,
                                  paddingLeft:(h.level-1)*10+"px",
                                  paddingTop:3,paddingBottom:3,
                                  textDecoration:"none",
                                  borderLeft:"2px solid "+(h.level===1?C.acc+"55":"transparent"),
                                  cursor:"pointer",lineHeight:1.4,
                                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}
                                title={h.text}>
                                {h.text}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Reverse backlinks (apuntes que mencionan a este) */}
                {(()=>{
                  if(!noteOpenNote.title) return null;
                  const titleLC = noteOpenNote.title.trim().toLowerCase();
                  const refs = notes.filter(n=>{
                    if(n.id===noteOpenNote.id) return false;
                    const body = n.body||"";
                    // Match [[Title]] case-insensitively
                    const re = /\[\[([^\]]+)\]\]/g;
                    let m;
                    while((m = re.exec(body)) !== null){
                      if(m[1].trim().toLowerCase() === titleLC) return true;
                    }
                    return false;
                  });
                  if(refs.length===0) return null;
                  return(
                    <div style={{marginTop:14,padding:"10px 12px",borderRadius:11,
                      background:noteCBg,border:"1px solid "+noteCBdr}}>
                      <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",letterSpacing:".11em",color:C.td,marginBottom:6}}>
                        Mencionado en {refs.length} apunte{refs.length!==1?"s":""}
                      </p>
                      <div style={{display:"flex",flexDirection:"column",gap:4}}>
                        {refs.map(r=>{
                          const rsc = r.sid?getSubjColor(r.sid):null;
                          const rti = noteTypeInfo(r.type);
                          return(
                            <div key={r.id}
                              onClick={()=>{touchNoteOpened(r.id);setSelNote(r.id);}}
                              style={{display:"flex",alignItems:"center",gap:8,
                                padding:"6px 8px",borderRadius:7,cursor:"pointer",
                                background:"transparent",
                                transition:"background .12s"}}
                              onMouseEnter={e=>e.currentTarget.style.background=C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.04)"}
                              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                              <span style={{fontSize:".82rem",flexShrink:0}}>{rti.emoji}</span>
                              <p style={{flex:1,minWidth:0,fontSize:".74rem",fontWeight:700,color:C.tm,
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                {r.title||"Sin título"}
                              </p>
                              {rsc&&<span style={{fontSize:".58rem",fontWeight:700,color:rsc.solid,flexShrink:0}}>{(((sched.find(c=>c.sid===r.sid))||{name:r.sid}).name).split(" ")[0]}</span>}
                              <ArrowRight size={11} style={{color:C.td,opacity:.5,flexShrink:0}}/>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* Footer */}
                <div style={{display:"flex",alignItems:"center",gap:14,paddingTop:10,marginTop:8,borderTop:"1px solid "+noteCBdr,fontSize:".62rem",color:C.td,fontWeight:600,flexWrap:"wrap"}}>
                  <span>{wc} palabra{wc!==1?"s":""}</span>
                  <span style={{opacity:.4}}>·</span>
                  <span>{cc} chars</span>
                  <span style={{opacity:.4}}>·</span>
                  <span>{rt} de lectura</span>
                  <div style={{flex:1}}/>
                  {noteOpenNote.sid&&(<span style={{color:sc.solid,fontWeight:700}}>{subjName.split(" ")[0]}</span>)}
                  <span style={{color:ti.color,fontWeight:700}}>{ti.emoji} {ti.label}</span>
                  <span>Guardado {noteRelTime(noteOpenNote.updatedAt)}</span>
                </div>
              </div>
              );
            })()}

            {/* ──────────── LIST VIEW ──────────── */}
            {!noteOpenNote&&(()=>{
              // Stats for header
              const totalNotes  = notes.length;
              const pinnedCount = notes.filter(n=>n.pinned).length;
              const totalWords  = notes.reduce((a,n)=>a+noteWordCount(n.body||""),0);
              // Most active subject
              const subjCounts = {};
              notes.forEach(n=>{ if(n.sid) subjCounts[n.sid] = (subjCounts[n.sid]||0)+1; });
              const topSubj = Object.entries(subjCounts).sort((a,b)=>b[1]-a[1])[0];
              // Recently opened (last 24h)
              const recentlyOpened = notes.filter(n=>n.lastOpenedAt && (Date.now()-n.lastOpenedAt < 86400000)).length;
              // All tags used
              const allTags = {};
              notes.forEach(n=>(n.tags||[]).forEach(t=>{ allTags[t]=(allTags[t]||0)+1; }));
              const topTags = Object.entries(allTags).sort((a,b)=>b[1]-a[1]).slice(0,8);

              return(
              <div style={{display:"flex",flexDirection:"column",gap:14}}>

                {/* Header */}
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12}}>
                  <div>
                    <h1 style={{fontWeight:900,fontSize:"clamp(1.5rem,4vw,2.2rem)",letterSpacing:"-.04em",marginBottom:4}}>Apuntes</h1>
                    <p style={{color:C.td,fontSize:".82rem"}}>{totalNotes} nota{totalNotes!==1?"s":""} · {totalWords.toLocaleString()} palabra{totalWords!==1?"s":""} en total</p>
                  </div>
                  <button onClick={()=>setTplPicker({sid:null})} className="acc-bg" style={{flexShrink:0,display:"flex",alignItems:"center",gap:6,padding:"9px 16px",borderRadius:12,border:"none",fontWeight:800,fontSize:".78rem",cursor:"pointer",boxShadow:"0 4px 16px "+C.acc+"44"}}>
                    <Plus size={14}/>Nuevo apunte
                  </button>
                </div>

                {/* Stats cards (only when there's content) */}
                {totalNotes>0&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(140px,100%),1fr))",gap:8}}>
                    {[
                      {l:"Total",v:totalNotes,sub:"apuntes",I:BookMarked,col:C.acc},
                      {l:"Fijados",v:pinnedCount,sub:pinnedCount===1?"apunte":"apuntes",I:Star,col:"#fbbf24"},
                      {l:"Palabras",v:totalWords>=1000?(totalWords/1000).toFixed(1)+"k":totalWords,sub:"escritas",I:Edit2,col:"#34d399"},
                      {l:"Materia top",v:topSubj?((sched.find(c=>c.sid===topSubj[0]))||{name:topSubj[0]}).name.split(" ")[0]:"—",sub:topSubj?topSubj[1]+" notas":"sin asignar",I:BookOpen,col:topSubj?getSubjColor(topSubj[0]).solid:C.td},
                    ].map((s,i)=>(
                      <div key={i} className="g" style={{borderRadius:12,padding:"11px 13px"}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                          <div style={{width:24,height:24,borderRadius:7,
                            background:s.col+"15",border:"1px solid "+s.col+"24",
                            display:"flex",alignItems:"center",justifyContent:"center",color:s.col,flexShrink:0}}>
                            <s.I size={11}/>
                          </div>
                          <p style={{fontSize:".55rem",fontWeight:800,color:C.td,
                            textTransform:"uppercase",letterSpacing:".09em"}}>{s.l}</p>
                        </div>
                        <p style={{fontSize:"1.1rem",fontWeight:900,color:C.tm,lineHeight:1,
                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.v}</p>
                        <p style={{fontSize:".58rem",color:C.td,fontWeight:600,marginTop:2}}>{s.sub}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Search + sort + view */}
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <div style={{position:"relative",flex:"1 1 180px",minWidth:0}}>
                    <Search size={13} style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:C.td,pointerEvents:"none"}}/>
                    <input className="inp" placeholder="Buscar en título, contenido y tags..." value={noteSearch} onChange={e=>setNSrch(e.target.value)}
                      style={{paddingLeft:32,paddingRight:noteSearch?70:12,fontSize:".8rem"}}/>
                    {noteSearch&&(
                      <div style={{position:"absolute",right:6,top:"50%",transform:"translateY(-50%)",display:"flex",alignItems:"center",gap:4}}>
                        <span style={{fontSize:".58rem",fontWeight:700,color:C.td,
                          background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",
                          padding:"2px 6px",borderRadius:999,whiteSpace:"nowrap"}}>
                          {noteVisible.length}
                        </span>
                        <button onClick={()=>setNSrch("")}
                          style={{background:"none",border:"none",cursor:"pointer",color:C.td,
                            width:20,height:20,borderRadius:5,
                            display:"flex",alignItems:"center",justifyContent:"center"}}>
                          <X size={11}/>
                        </button>
                      </div>
                    )}
                  </div>
                  <select className="inp sel" value={noteSort} onChange={e=>setNSort(e.target.value)} style={{padding:"8px 28px 8px 10px",fontSize:".72rem",flex:"0 0 auto",borderRadius:10}}>
                    <option value="updated">Recientes</option>
                    <option value="created">Más nuevos</option>
                    <option value="alpha">A-Z</option>
                  </select>
                  <div style={{display:"flex",borderRadius:10,overflow:"hidden",border:"1px solid "+noteCBdr,flexShrink:0}}>
                    <button onClick={()=>setNView("grid")} style={{width:34,height:34,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",background:noteView==="grid"?(C.acc+"20"):"transparent",color:noteView==="grid"?C.acc:C.td}}>
                      <LayoutGrid size={14}/>
                    </button>
                    <button onClick={()=>setNView("list")} style={{width:34,height:34,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",background:noteView==="list"?(C.acc+"20"):"transparent",color:noteView==="list"?C.acc:C.td}}>
                      <List size={14}/>
                    </button>
                  </div>
                </div>

                {/* Filters: subjects + tags */}
                <div className="hs" style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:2}}>
                  <button onClick={()=>setNFilt("all")} style={{flexShrink:0,padding:"5px 13px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".68rem",fontWeight:800,background:noteFilter==="all"?C.acc:(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)"),color:noteFilter==="all"?"#fff":C.td,fontFamily:"'DM Sans',sans-serif"}}>
                    Todos · {totalNotes}
                  </button>
                  {pinnedCount>0&&(
                    <button onClick={()=>setNFilt("pinned")} style={{flexShrink:0,display:"flex",alignItems:"center",gap:4,padding:"5px 13px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".68rem",fontWeight:800,background:noteFilter==="pinned"?"#fbbf24":(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)"),color:noteFilter==="pinned"?"#fff":"#fbbf24",fontFamily:"'DM Sans',sans-serif"}}>
                      <Star size={9} style={{fill:"currentColor"}}/>{pinnedCount}
                    </button>
                  )}
                  {uSubjIds.map(sid=>{
                    var sc=getSubjColor(sid);
                    var active=noteFilter===sid;
                    var count=notes.filter(n=>n.sid===sid).length;
                    if(count===0) return null;
                    return(<button key={sid} onClick={()=>setNFilt(sid)} style={{flexShrink:0,padding:"5px 13px",borderRadius:999,border:"none",cursor:"pointer",fontSize:".68rem",fontWeight:800,background:active?sc.solid:(C.dark===false?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)"),color:active?"#fff":sc.solid,fontFamily:"'DM Sans',sans-serif"}}>{((sched.find(cl=>cl.sid===sid))||{name:sid}).name.split(" ")[0]} · {count}</button>);
                  })}
                </div>

                {/* Tags row (if any) */}
                {topTags.length>0&&(
                  <div className="hs" style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:2,alignItems:"center"}}>
                    <Tag size={11} style={{color:C.td,flexShrink:0,marginRight:2}}/>
                    {topTags.map(([tag,count])=>{
                      const active = noteFilter==="tag:"+tag;
                      return(
                        <button key={tag} onClick={()=>setNFilt(active?"all":"tag:"+tag)}
                          style={{flexShrink:0,display:"flex",alignItems:"center",gap:3,
                            padding:"4px 10px",borderRadius:999,border:"none",cursor:"pointer",
                            fontSize:".62rem",fontWeight:700,
                            background:active?C.acc:(C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.05)"),
                            color:active?"#fff":C.td,
                            fontFamily:"'DM Sans',sans-serif"}}>
                          #{tag}<span style={{opacity:.6,fontSize:".56rem"}}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Empty state */}
                {noteVisible.length===0&&(
                  <div className="g" style={{borderRadius:18,padding:"48px 24px",textAlign:"center"}}>
                    <BookMarked size={40} style={{color:C.td,margin:"0 auto 14px",display:"block",opacity:.4}}/>
                    <p style={{fontWeight:800,fontSize:"1rem",color:C.tm,marginBottom:6}}>{notes.length===0?"Sin apuntes aún":"Sin resultados"}</p>
                    <p style={{fontSize:".78rem",color:C.td,marginBottom:notes.length===0?16:0,lineHeight:1.5}}>
                      {notes.length===0?"Crea tu primer apunte. Soporta markdown, tags y atajos de teclado.":"Prueba ajustando los filtros o limpiando la búsqueda."}
                    </p>
                    {notes.length===0&&(
                      <button onClick={()=>setTplPicker({sid:null})} className="acc-bg" style={{display:"inline-flex",alignItems:"center",gap:6,padding:"9px 20px",borderRadius:10,border:"none",fontWeight:700,fontSize:".78rem",cursor:"pointer"}}><Plus size={13}/>Crear apunte</button>
                    )}
                  </div>
                )}

                {/* Notes grid/list */}
                {noteVisible.length>0&&(
                  <div style={{display:"grid",gridTemplateColumns:noteView==="list"?"1fr":"repeat(auto-fill,minmax(min(220px,100%),1fr))",gap:10}}>
                    {noteVisible.map(note=>{
                      var sc=note.sid?getSubjColor(note.sid):null;
                      var ti=noteTypeInfo(note.type);
                      var subjName=note.sid?((sched.find(cl=>cl.sid===note.sid))||{name:note.sid}).name.split(" ")[0]:"";
                      var isRecent = note.lastOpenedAt && (Date.now()-note.lastOpenedAt < 86400000);
                      var wcNote = noteWordCount(note.body||"");
                      return(
                        <div key={note.id}
                          onClick={()=>{touchNoteOpened(note.id);setSelNote(note.id);}}
                          className="ch" style={{borderRadius:14,overflow:"hidden",cursor:"pointer",
                            background:C.dark===false?"rgba(255,255,255,.9)":C.panel,
                            border:"1px solid "+(note.pinned?(C.acc+"40"):noteCBdr),
                            display:"flex",flexDirection:noteView==="list"?"row":"column",
                            position:"relative"}}>
                          <div style={{flexShrink:0,width:noteView==="list"?4:"100%",height:noteView==="list"?"auto":3,background:sc?sc.solid:(C.acc+"44")}}/>
                          {isRecent&&(
                            <span style={{position:"absolute",top:8,right:8,
                              width:6,height:6,borderRadius:"50%",
                              background:"#34d399",
                              boxShadow:"0 0 6px #34d39988"}} title="Abierto recientemente"/>
                          )}
                          <div style={{padding:"12px 13px",flex:1,minWidth:0}}>
                            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:6,marginBottom:6}}>
                              <p style={{fontWeight:800,fontSize:".85rem",color:C.tm,lineHeight:1.2,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",paddingRight:isRecent?12:0}}>{note.title||"Sin título"}</p>
                              <div style={{display:"flex",gap:4,flexShrink:0}}>
                                {note.pinned&&<Star size={11} style={{color:C.acc,fill:C.acc,opacity:.85}}/>}
                                <span style={{fontSize:".6rem",fontWeight:700,color:ti.color,background:ti.color+"15",border:"1px solid "+ti.color+"25",padding:"1px 6px",borderRadius:999,whiteSpace:"nowrap"}}>{ti.emoji}</span>
                              </div>
                            </div>
                            {noteView==="grid"&&note.body&&(()=>{
                              var body=note.body;
                              var q=noteSearch.trim().toLowerCase();
                              var preview;
                              if(q){
                                var bodyLC=body.toLowerCase();
                                var idx=bodyLC.indexOf(q);
                                if(idx>=0){
                                  var start=Math.max(0,idx-30);
                                  var end=Math.min(body.length,idx+q.length+90);
                                  preview=(start>0?"...":"")+body.slice(start,end)+(end<body.length?"...":"");
                                } else {
                                  preview=body.slice(0,120);
                                }
                              } else {
                                preview=body.slice(0,120);
                              }
                              // Strip markdown chars for cleaner preview
                              preview = preview.replace(/[#*_`>~-]/g," ").replace(/\s+/g," ").trim();
                              return(<p style={{fontSize:".72rem",color:C.td,lineHeight:1.55,overflow:"hidden",maxHeight:"3.9em",marginBottom:8}}>{preview}</p>);
                            })()}
                            {/* Preview en modo lista — una sola línea */}
                            {noteView==="list"&&note.body&&(()=>{
                              var preview = note.body.replace(/[#*_`>~\-\[\]]/g," ").replace(/\s+/g," ").trim().slice(0,200);
                              return(<p style={{fontSize:".7rem",color:C.td,lineHeight:1.4,
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",
                                marginBottom:4}}>{preview}</p>);
                            })()}
                            {/* Tags */}
                            {note.tags&&note.tags.length>0&&(
                              <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:6}}>
                                {note.tags.slice(0,3).map(tg=>(
                                  <span key={tg} style={{fontSize:".54rem",fontWeight:700,
                                    color:sc?sc.solid:C.acc,
                                    background:(sc?sc.solid:C.acc)+"12",
                                    padding:"1px 5px",borderRadius:4}}>#{tg}</span>
                                ))}
                                {note.tags.length>3&&<span style={{fontSize:".54rem",color:C.td}}>+{note.tags.length-3}</span>}
                              </div>
                            )}
                            <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                              {sc&&(<span style={{fontSize:".6rem",fontWeight:700,color:sc.solid,background:sc.solid+"12",border:"1px solid "+sc.solid+"22",padding:"1px 7px",borderRadius:999}}>{subjName}</span>)}
                              {wcNote>0&&<span style={{fontSize:".58rem",color:C.td}}>{wcNote}p</span>}
                              <span style={{fontSize:".6rem",color:C.td,marginLeft:"auto"}}>{noteRelTime(note.updatedAt)}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              );
            })()}

          </div>
        )}

                {/* ══════════════════ SETTINGS SECTION ══════════════════ */}
        {section==="settings"&&(()=>{
          const S = C.dark===false;
          const ring = getRingGrad(user?.ring||"pink");
          const totalTasks = tasks.length;
          const doneTasks  = tasks.filter(t=>t.done).length;
          const uSubjCount = uSubjIds.length;
          const avgGPA = (()=>{
            const graded = subjList.filter(s=>s.av!==null);
            return graded.length ? +(graded.reduce((a,s)=>a+s.av,0)/graded.length).toFixed(1) : null;
          })();

          /* export helper */
          const exportData = ()=>{
            const blob = new Blob([JSON.stringify({user,tasks,details,sched,theme,notes,version:"2.0",exportedAt:Date.now()},null,2)],
              {type:"application/json"});
            const url  = URL.createObjectURL(blob);
            const a    = document.createElement("a");
            a.href = url; a.download = "upiicsa-pro-backup.json"; a.click();
            URL.revokeObjectURL(url);
            toast("Datos exportados correctamente","success");
          };

          /* import helper */
          const importData = ()=>{
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "application/json,.json";
            input.onchange = e => {
              const file = e.target.files && e.target.files[0];
              if(!file) return;
              const reader = new FileReader();
              reader.onload = ev => {
                try {
                  const data = JSON.parse(ev.target.result);
                  if(data.tasks && Array.isArray(data.tasks)) setTasks(data.tasks);
                  if(data.details && typeof data.details === "object") setDets(data.details);
                  if(data.sched && Array.isArray(data.sched)) setSched(data.sched);
                  if(data.theme && typeof data.theme === "string") setTheme(data.theme);
                  if(data.notes && Array.isArray(data.notes)) setNotes(data.notes);
                  toast("Datos importados correctamente","success");
                } catch(err) {
                  toast("Archivo inválido o corrupto","error");
                }
              };
              reader.readAsText(file);
            };
            input.click();
          };

          /* row component */
          const Row = ({icon,label,sub,right,onClick,danger=false,accent=false,last=false})=>(
            <div onClick={onClick} style={{
              display:"flex",alignItems:"center",gap:14,
              padding:"13px 16px",
              borderBottom:last?"none":`1px solid ${C.bdr}`,
              cursor:onClick?"pointer":"default",
              transition:"background .15s",
              borderRadius:last?"0 0 16px 16px":"0"
            }}
            onMouseEnter={e=>{if(onClick)e.currentTarget.style.background=S?"rgba(0,0,0,.03)":"rgba(255,255,255,.03)";}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";}}>
              {/* Icon */}
              <div style={{
                width:34,height:34,borderRadius:10,flexShrink:0,
                display:"flex",alignItems:"center",justifyContent:"center",
                background: danger?"rgba(239,68,68,.1)":accent?`${C.acc}15`:S?"rgba(0,0,0,.05)":"rgba(255,255,255,.05)",
                border:`1px solid ${danger?"rgba(239,68,68,.15)":accent?`${C.acc}22`:C.bdr}`,
                color: danger?"#f87171":accent?C.acc:C.td}}>
                {icon}
              </div>
              {/* Text */}
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontWeight:700,fontSize:".85rem",color:danger?"#f87171":C.tm,lineHeight:1.1}}>{label}</p>
                {sub&&<p style={{fontSize:".68rem",color:C.td,marginTop:3}}>{sub}</p>}
              </div>
              {/* Right */}
              {right&&<div style={{flexShrink:0,display:"flex",alignItems:"center",gap:6,color:C.td}}>
                {typeof right==="string"
                  ?<span style={{fontSize:".75rem",fontWeight:600,color:C.td}}>{right}</span>
                  :right}
                {onClick&&<ChevronRight size={14} style={{opacity:.4}}/>}
              </div>}
            </div>
          );

          /* confirmation inline block */
          const ConfirmBlock = ({id,label,onConfirm})=>settConfirm===id?(
            <div style={{
              margin:"0 16px 12px",padding:"12px 14px",borderRadius:12,
              background:"rgba(239,68,68,.08)",border:"1px solid rgba(239,68,68,.18)",
              display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
              <p style={{fontSize:".75rem",fontWeight:600,color:"#f87171"}}>¿Confirmas? Esta acción no se puede deshacer.</p>
              <div style={{display:"flex",gap:6,flexShrink:0}}>
                <button onClick={()=>setSettConfirm(null)} style={{
                  padding:"5px 12px",borderRadius:8,border:`1px solid ${C.bdr}`,
                  background:"transparent",color:C.td,fontSize:".7rem",fontWeight:700,cursor:"pointer"}}>
                  Cancelar
                </button>
                <button onClick={()=>{onConfirm();setSettConfirm(null);}} style={{
                  padding:"5px 12px",borderRadius:8,border:"none",
                  background:"#ef4444",color:"#fff",fontSize:".7rem",fontWeight:700,cursor:"pointer"}}>
                  Sí, borrar
                </button>
              </div>
            </div>
          ):null;

          return(
          <div className="fu" style={{display:"flex",flexDirection:"column",gap:10,paddingBottom:16,maxWidth:560,margin:"0 auto"}}>

            {/* ── Header */}
            <div style={{marginBottom:6}}>
              <h1 style={{fontWeight:900,fontSize:"clamp(1.5rem,4vw,2.2rem)",letterSpacing:"-.04em",marginBottom:4}}>Ajustes</h1>
              <p style={{color:C.td,fontSize:".82rem"}}>Personaliza tu experiencia en UPIICSA Pro</p>
            </div>

            {/* ══ BLOQUE 1 — Mi Perfil ══════════════════════════════ */}
            <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
              {/* Profile hero — not a Row, custom */}
              <div style={{
                padding:"16px",
                borderBottom:`1px solid ${C.bdr}`,
                display:"flex",alignItems:"center",gap:14}}>
                {/* Avatar */}
                <div style={{position:"relative",flexShrink:0}}>
                  <div style={{width:52,height:52,borderRadius:"50%",
                    background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                    padding:2,boxShadow:`0 0 16px ${ring.a}44`}}>
                    <div style={{width:"100%",height:"100%",borderRadius:"50%",
                      background:S?"#fff":C.bg,
                      display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
                      {user?.avatar
                        ?<img src={user.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                        :<span style={{fontWeight:900,fontSize:"1.2rem",
                            background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                            {user?.name?.charAt(0).toUpperCase()}
                          </span>}
                    </div>
                  </div>
                  <div style={{position:"absolute",bottom:0,right:0,width:12,height:12,
                    borderRadius:"50%",background:"#10b981",border:`2px solid ${S?"#fff":C.bg}`,
                    boxShadow:"0 0 6px #10b98188"}}/>
                </div>
                {/* Info */}
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontWeight:900,fontSize:"1rem",color:C.tm,lineHeight:1,marginBottom:3,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user?.name}</p>
                  <p style={{fontSize:".72rem",color:C.td,marginBottom:4}}>{user?.email}</p>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                    <span style={{fontSize:".6rem",fontWeight:700,padding:"2px 8px",borderRadius:999,
                      background:`${C.acc}18`,color:C.acc,border:`1px solid ${C.acc}28`}}>
                      {user?.career}
                    </span>
                    <span style={{fontSize:".6rem",fontWeight:700,padding:"2px 8px",borderRadius:999,
                      background:S?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)",color:C.td,border:`1px solid ${C.bdr}`}}>
                      {user?.semester}° Sem
                    </span>
                    {avgGPA!==null&&(
                      <span style={{fontSize:".6rem",fontWeight:700,padding:"2px 8px",borderRadius:999,
                        background:avgGPA>=8?"rgba(87,242,135,.1)":avgGPA>=6?`${C.acc}18`:"rgba(248,113,113,.1)",
                        color:avgGPA>=8?"#57f287":avgGPA>=6?C.acc:"#f87171",
                        border:`1px solid ${avgGPA>=8?"rgba(87,242,135,.2)":avgGPA>=6?`${C.acc}28`:"rgba(248,113,113,.2)"}`}}>
                        GPA {avgGPA}
                      </span>
                    )}
                  </div>
                </div>
                {/* Edit button */}
                <button onClick={()=>{setShowProf(true);setProfTab("perfil");}} style={{
                  flexShrink:0,padding:"7px 14px",borderRadius:10,
                  background:`${C.acc}18`,border:`1px solid ${C.acc}28`,
                  color:C.acc,fontWeight:700,fontSize:".72rem",cursor:"pointer",
                  display:"flex",alignItems:"center",gap:5}}>
                  <User size={12}/>Editar
                </button>
              </div>

              {/* Quick stats row */}
              {[
                {v:uSubjCount,   l:"Materias"},
                {v:totalTasks,   l:"Tareas"},
                {v:notes.length, l:"Apuntes"},
                {v:gPending.length, l:"Pendientes",danger:true},
              ].map((s,i,arr)=>(
                <div key={i} style={{
                  display:"inline-flex",flexDirection:"column",
                  alignItems:"center",justifyContent:"center",
                  width:`${100/arr.length}%`,
                  padding:"12px 8px",
                  borderRight:i<arr.length-1?`1px solid ${C.bdr}`:"none",
                  float:"left"}}>
                  <p style={{fontWeight:900,fontSize:"1.2rem",color:s.danger&&s.v>0?"#f87171":C.acc,lineHeight:1}}>{s.v}</p>
                  <p style={{fontSize:".6rem",color:C.td,marginTop:3,textAlign:"center",fontWeight:600}}>{s.l}</p>
                </div>
              ))}
              <div style={{clear:"both"}}/>
            </div>

            {/* ══ BLOQUE 2 — Apariencia ══════════════════════════════ */}
            <div>
              <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                letterSpacing:".14em",color:C.td,marginBottom:8,paddingLeft:4}}>
                Apariencia
              </p>
              <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
                <Row
                  icon={<Palette size={15}/>}
                  label="Tema"
                  sub={`${THEMES[theme]?.name||theme} · ${Object.keys(THEMES).length} disponibles`}
                  right={
                    <div style={{width:28,height:28,borderRadius:8,
                      background:THEMES[theme]?.prev,
                      border:`1px solid ${C.bdr}`,flexShrink:0}}/>
                  }
                  onClick={()=>setShowSett(true)}
                  accent
                  last
                />
              </div>
            </div>

            {/* ══ BLOQUE 3 — Horario ══════════════════════════════════ */}
            <div>
              <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                letterSpacing:".14em",color:C.td,marginBottom:8,paddingLeft:4}}>
                Horario
              </p>
              <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
                <Row
                  icon={<CalendarDays size={15}/>}
                  label="Editor de Horario"
                  sub={`${sched.length} clases · ${uSubjCount} materias registradas`}
                  right={`${uSubjCount} mat.`}
                  onClick={()=>setShowSched(true)}
                  accent
                />
                <Row
                  icon={<Clock size={15}/>}
                  label="Clases hoy"
                  sub={todayCls.length>0?`${todayCls.length} clase${todayCls.length>1?"s":""} programadas`:"Sin clases hoy"}
                  right={todayCls.length>0?
                    <span style={{fontSize:".7rem",fontWeight:800,color:C.acc}}>{todayCls.length}</span>
                    :<span style={{fontSize:".7rem",color:C.td}}>—</span>}
                  last
                />
              </div>
            </div>

            {/* ══ BLOQUE 4 — Datos ════════════════════════════════════ */}
            <div>
              <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                letterSpacing:".14em",color:C.td,marginBottom:8,paddingLeft:4}}>
                Datos
              </p>
              <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
                <Row
                  icon={<Download size={15}/>}
                  label="Exportar datos"
                  sub="Descarga un JSON con todo tu progreso"
                  right="JSON"
                  onClick={exportData}
                  accent
                />
                <Row
                  icon={<ArrowRight size={15} style={{transform:"rotate(90deg)"}}/>}
                  label="Importar datos"
                  sub="Restaura desde un JSON exportado previamente"
                  right="JSON"
                  onClick={importData}
                />
                <Row
                  icon={<RotateCcw size={15}/>}
                  label="Reiniciar tareas"
                  sub={`Borrará ${totalTasks} tarea${totalTasks!==1?"s":""} permanentemente`}
                  onClick={()=>setSettConfirm(v=>v==="tasks"?null:"tasks")}
                  danger
                />
                <ConfirmBlock id="tasks" label="tareas"
                  onConfirm={()=>{setTasks([]);toast("Tareas reiniciadas","success");}}/>
                <Row
                  icon={<RotateCcw size={15}/>}
                  label="Reiniciar horario"
                  sub="Vuelve al horario de ejemplo por defecto"
                  onClick={()=>setSettConfirm(v=>v==="sched"?null:"sched")}
                  danger
                />
                <ConfirmBlock id="sched" label="horario"
                  onConfirm={()=>{setSched(INIT_SCHED);setDets({});toast("Horario reiniciado","success");}}/>
                <Row
                  icon={<Skull size={15}/>}
                  label="Borrar todo"
                  sub="Factory reset — tareas, horario, calificaciones y notas"
                  onClick={()=>setSettConfirm(v=>v==="nuke"?null:"nuke")}
                  danger
                  last={settConfirm!=="nuke"}
                />
                <ConfirmBlock id="nuke" label="todo"
                  onConfirm={nukeData}/>
              </div>
            </div>

            {/* ══ BLOQUE 5 — Cuenta ══════════════════════════════════ */}
            <div>
              <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                letterSpacing:".14em",color:C.td,marginBottom:8,paddingLeft:4}}>
                Cuenta
              </p>
              <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
                <Row
                  icon={<LogOut size={15}/>}
                  label="Cerrar sesión"
                  sub={`Sesión de ${user?.email}`}
                  onClick={logout}
                  danger
                  last
                />
              </div>
            </div>

            {/* ══ BLOQUE 6 — Acerca de ═══════════════════════════════ */}
            <div className="g" style={{borderRadius:16,overflow:"hidden"}}>
              {/* About row */}
              <div style={{
                padding:"14px 16px",
                borderBottom:`1px solid ${C.bdr}`,
                display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:34,height:34,borderRadius:10,flexShrink:0,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  background:`${C.acc}15`,border:`1px solid ${C.acc}22`}}>
                  <Info size={15} style={{color:C.acc}}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontWeight:800,fontSize:".82rem",color:C.tm,marginBottom:2}}>UPIICSA Pro</p>
                  <p style={{fontSize:".68rem",color:C.td}}>v2.0 · Instituto Politécnico Nacional · {new Date().getFullYear()}</p>
                </div>
                <div style={{padding:"3px 9px",borderRadius:999,
                  background:`${C.acc}12`,border:`1px solid ${C.acc}22`}}>
                  <span style={{fontSize:".58rem",fontWeight:800,color:C.acc,letterSpacing:".06em"}}>IPN</span>
                </div>
              </div>

              {/* Dev console row — muted, at the very bottom */}
              <div onClick={()=>setShowDev(v=>!v)} style={{
                display:"flex",alignItems:"center",gap:14,
                padding:"11px 16px",
                cursor:"pointer",transition:"background .15s",
                background:showDev?(S?"rgba(251,191,36,.06)":"rgba(251,191,36,.05)"):"transparent"}}
                onMouseEnter={e=>e.currentTarget.style.background=S?"rgba(0,0,0,.03)":"rgba(255,255,255,.03)"}
                onMouseLeave={e=>e.currentTarget.style.background=showDev?(S?"rgba(251,191,36,.06)":"rgba(251,191,36,.05)"):"transparent"}>
                <div style={{width:34,height:34,borderRadius:10,flexShrink:0,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  background:showDev?"rgba(251,191,36,.1)":"rgba(255,255,255,.04)",
                  border:`1px solid ${showDev?"rgba(251,191,36,.2)":C.bdr}`}}>
                  <Terminal size={14} style={{color:showDev?"#fbbf24":C.td}}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontWeight:700,fontSize:".82rem",color:showDev?"#fbbf24":C.td,lineHeight:1.1}}>Dev Console</p>
                  <p style={{fontSize:".65rem",color:C.td,marginTop:2,opacity:.7}}>Simular tiempo · Factory reset</p>
                </div>
                <div style={{width:8,height:8,borderRadius:"50%",flexShrink:0,
                  background:showDev?"#fbbf24":C.bdr,
                  boxShadow:showDev?"0 0 8px #fbbf2488":""}}/>
              </div>

              {/* Dev panel — inline expandible */}
              {showDev&&(
                <div className="fu" style={{
                  margin:"0 14px 14px",padding:"14px",borderRadius:12,
                  background:S?"rgba(251,191,36,.05)":"rgba(251,191,36,.04)",
                  border:"1px solid rgba(251,191,36,.18)"}}>
                  <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                    letterSpacing:".1em",color:"#fbbf24",marginBottom:10}}>
                    Simular Tiempo
                  </p>
                  <div style={{display:"flex",gap:6,marginBottom:8}}>
                    <select className="inp sel" style={{flex:1,padding:"6px 9px",fontSize:".72rem"}}
                      value={DOW[ct.getDay()]} onChange={e=>simTime("day",e.target.value)}>
                      {DOW.map(d=><option key={d} value={d}>{d}</option>)}
                    </select>
                    <input type="number" min="7" max="22" className="inp"
                      style={{width:58,textAlign:"center",padding:"6px 8px",fontSize:".72rem"}}
                      value={ct.getHours()} onChange={e=>simTime("hour",e.target.value)}/>
                  </div>
                  {sim&&(
                    <button onClick={()=>setSim(null)} style={{
                      width:"100%",background:"rgba(239,68,68,.1)",
                      border:"1px solid rgba(239,68,68,.2)",color:"#f87171",
                      borderRadius:8,padding:"6px",fontSize:".7rem",fontWeight:700,
                      cursor:"pointer",display:"flex",alignItems:"center",
                      justifyContent:"center",gap:5,marginBottom:6}}>
                      <Play size={11}/> Volver a tiempo real
                    </button>
                  )}
                  <div style={{height:1,background:"rgba(251,191,36,.12)",margin:"10px 0"}}/>
                  <p style={{fontSize:".58rem",fontWeight:900,textTransform:"uppercase",
                    letterSpacing:".1em",color:"#fbbf24",marginBottom:8}}>
                    Peligro
                  </p>
                  <button onClick={nukeData} style={{
                    width:"100%",background:"rgba(153,27,27,.2)",
                    border:"1px solid rgba(239,68,68,.15)",color:"#fca5a5",
                    borderRadius:8,padding:"7px",fontSize:".72rem",fontWeight:700,
                    cursor:"pointer",display:"flex",alignItems:"center",
                    justifyContent:"center",gap:5}}>
                    <Skull size={12}/> Factory Reset — Borrar todo
                  </button>
                </div>
              )}

            </div>{/* /bloque 6 */}

          </div>
          );
        })()}





      {/* ════════════════════════════════════════════════════════════════════
          BOTTOM NAV
      ════════════════════════════════════════════════════════════════════ */}
      {/* ── BOTTOM NAV — floating pill, mobile-first */}
      <div style={{
        position:"fixed",bottom:"max(12px, env(safe-area-inset-bottom,12px))",
        left:"50%",transform:"translateX(-50%)",zIndex:100,
        width:"calc(100% - 20px)",maxWidth:430,
      }}>
        <div className="g" style={{
          display:"flex",alignItems:"center",padding:"5px",borderRadius:24,
          boxShadow:C.dark===false
            ?"0 10px 40px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.07)"
            :"0 10px 40px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.05)",
        }}>
          {[
            {id:"home",    icon:<Home size={18}/>,            label:"Inicio",   count:null},
            {id:"subjects",icon:<BookOpen size={18}/>,        label:"Materias", count:null},
            {id:"tasks",   icon:<ClipboardList size={18}/>,   label:"Tareas",   count:gPending.length||null},
            {id:"social",  icon:<Users size={18}/>,           label:"Social",   count:null},
            {id:"stats",   icon:<BookMarked size={18}/>,      label:"Apuntes",  count:null},
            {id:"settings",icon:<SlidersHorizontal size={18}/>,label:"Ajustes", count:null},
          ].map(nav=>{
            const active=section===nav.id;
            return(
              <button key={nav.id} className="bnav-item" onClick={()=>setSect(nav.id)}
                style={{flex:1,padding:"8px 6px 7px",borderRadius:18,border:"none",background:"transparent",
                  color:active?C.acc:C.td,transition:"all .22s cubic-bezier(.16,1,.3,1)"}}>
                <div style={{
                  position:"relative",display:"inline-flex",
                  alignItems:"center",justifyContent:"center",
                  width:36,height:28,borderRadius:10,
                  background:active?`${C.acc}20`:"transparent",
                  transition:"background .22s",
                }}>
                  {nav.icon}
                  {nav.count!==null&&!active&&(
                    <span style={{position:"absolute",top:-4,right:-5,minWidth:15,height:15,
                      borderRadius:999,background:C.acc,color:C.atext,fontSize:".46rem",
                      fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center",
                      padding:"0 3px",lineHeight:1,boxShadow:`0 0 6px ${C.acc}88`}}>
                      {nav.count}
                    </span>
                  )}
                </div>
                <span style={{fontSize:".52rem",fontWeight:active?900:700,textTransform:"uppercase",
                  letterSpacing:".06em",marginTop:3,lineHeight:1,display:"block"}}>
                  {nav.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          CLASS DETAIL MODAL
      ═══════════════════════════════════════════════════════════ */}
      {selCls&&(()=>{
        const det=getDet(selCls.sid);
        const sc=getSubjColor(selCls.sid);
        const subjTasks=getSubjTasks(selCls.sid);
        const doneTasks=subjTasks.filter(t=>t.done);
        const pendTasks=subjTasks.filter(t=>!t.done);
        const av=avgG(det.grades);
        const isPass=av!==null&&av>=6;
        const nee=neededG(det.grades);
        const S = C.dark===false;
        const cardBg  = S?"rgba(0,0,0,.035)" :"rgba(255,255,255,.04)";
        const cardBdr = S?"rgba(0,0,0,.09)"  :"rgba(255,255,255,.07)";
        const btnBg   = S?"rgba(0,0,0,.06)"  :"rgba(255,255,255,.06)";
        const btnBdr  = S?"rgba(0,0,0,.1)"   :"rgba(255,255,255,.08)";
        const surface = S?"#ffffff"           :C.panel;
        const body    = S?"#f7f8fa"           :(C.elev||C.panel);
        return(
          <div style={{position:"fixed",inset:0,zIndex:200,
            display:"flex",alignItems:"center",justifyContent:"center",padding:"20px 16px"}}>

            {/* Backdrop */}
            <div style={{position:"absolute",inset:0,
              background:S?"rgba(30,30,50,.45)":"rgba(0,0,0,.82)",
              backdropFilter:"blur(20px)"}}
              onClick={closeModal}/>

            {/* Dialog — fixed size, never shifts */}
            <div className="modal-inner fu" style={{
              position:"relative",
              width:"100%",maxWidth:480,
              height:"min(680px,90vh)",
              borderRadius:20,
              display:"flex",flexDirection:"column",
              background:surface,
              border:`1px solid ${C.bdr}`,
              boxShadow:S
                ?"0 32px 80px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.06)"
                :"0 32px 80px rgba(0,0,0,.85),0 0 0 1px rgba(255,255,255,.04)",
              overflow:"hidden"}}>

              {/* ─── HEADER ─────────────────────────────────────── */}
              <div style={{
                padding:"18px 20px 16px",
                flexShrink:0,
                background:surface,
                borderBottom:`1px solid ${C.bdr}`,
                position:"relative"}}>

                {/* Accent line left edge */}
                <div style={{
                  position:"absolute",left:0,top:0,bottom:0,width:3,
                  background:`linear-gradient(180deg,${sc.solid},${sc.solid}44)`,
                  borderRadius:"0 0 0 0"}}/>

                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,paddingLeft:12}}>
                  <div style={{flex:1,minWidth:0}}>
                    {/* Materia name */}
                    <h2 style={{
                      fontWeight:900,fontSize:".98rem",lineHeight:1.25,
                      letterSpacing:"-.02em",color:C.tm,marginBottom:5,
                      overflow:"hidden",display:"-webkit-box",
                      WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>
                      {selCls.name}
                    </h2>
                    {/* Meta chips */}
                    <div style={{display:"flex",alignItems:"center",gap:5,flexWrap:"wrap"}}>
                      <span style={{
                        fontSize:".6rem",color:C.td,fontWeight:600,
                        overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:160}}>
                        {selCls.prof}
                      </span>
                      {[
                        fmtRoom(selCls.bldg,selCls.room),
                        `${selCls.day} ${selCls.s}–${selCls.e}h`,
                        selCls.grp,
                      ].map((chip,i)=>(
                        <span key={i} style={{
                          fontSize:".58rem",fontWeight:700,
                          color:i===0?sc.solid:C.td,
                          background:i===0?`${sc.solid}14`:cardBg,
                          border:`1px solid ${i===0?sc.solid+"28":cardBdr}`,
                          padding:"1px 7px",borderRadius:999,whiteSpace:"nowrap"}}>
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right side: badge + close */}
                  <div style={{display:"flex",alignItems:"center",gap:7,flexShrink:0,marginTop:1}}>
                    {pendTasks.length>0&&(
                      <span style={{
                        fontSize:".6rem",fontWeight:900,
                        color:C.acc,background:`${C.acc}16`,
                        border:`1px solid ${C.acc}28`,
                        borderRadius:999,padding:"3px 8px",
                        display:"flex",alignItems:"center",gap:4}}>
                        <span className="pulse" style={{width:4,height:4,borderRadius:"50%",background:C.acc,display:"inline-block"}}/>
                        {pendTasks.length}
                      </span>
                    )}
                    <button onClick={closeModal} style={{
                      width:28,height:28,borderRadius:8,
                      background:cardBg,
                      border:`1px solid ${cardBdr}`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      cursor:"pointer",color:C.td,flexShrink:0,
                      transition:"all .14s"}}
                      onMouseEnter={e=>{e.currentTarget.style.background=S?"rgba(0,0,0,.09)":"rgba(255,255,255,.09)";e.currentTarget.style.color=C.tm;}}
                      onMouseLeave={e=>{e.currentTarget.style.background=cardBg;e.currentTarget.style.color=C.td;}}>
                      <X size={12}/>
                    </button>
                  </div>
                </div>
              </div>

              {/* ─── TABS ───────────────────────────────────────── */}
              <div style={{
                display:"flex",gap:0,flexShrink:0,
                background:surface,
                borderBottom:`1px solid ${C.bdr}`,
                padding:"0 4px"}}>
                {[
                  {id:"tasks",   I:CheckSquare, l:"Tareas",   badge:pendTasks.length||null},
                  {id:"notes",   I:BookMarked,  l:"Apuntes",  badge:notes.filter(n=>n.sid===selCls.sid).length||null},
                  {id:"details", I:FileText,    l:"Bitácora", badge:null},
                  {id:"grades",  I:BarChart2,   l:"Califs.",  badge:av!==null?av:null},
                ].map(t=>{
                  const a=mTab===t.id;
                  return(
                    <button key={t.id} onClick={()=>setMTab(t.id)} style={{
                      display:"flex",alignItems:"center",gap:5,
                      padding:"10px 14px",
                      border:"none",borderBottom:a?`2px solid ${C.acc}`:"2px solid transparent",
                      cursor:"pointer",background:"transparent",
                      marginBottom:-1,
                      color:a?C.acc:C.td,
                      fontFamily:"'DM Sans',sans-serif",
                      fontSize:".7rem",fontWeight:a?800:600,
                      letterSpacing:".01em",
                      transition:"color .15s,border-color .15s",
                      whiteSpace:"nowrap"}}>
                      <t.I size={11} style={{opacity:a?1:.7}}/>
                      {t.l}
                      {t.badge!==null&&(
                        <span style={{
                          fontSize:".52rem",fontWeight:900,
                          color:a?C.atext:(t.id==="grades"&&av>=6?"#34d399":t.id==="grades"&&av!==null?"#f87171":C.acc),
                          background:a?C.acc:(t.id==="grades"&&av>=6?"rgba(52,211,153,.12)":t.id==="grades"&&av!==null?"rgba(248,113,113,.12)":`${C.acc}18`),
                          borderRadius:999,padding:"1px 6px",
                          border:a?`1px solid ${C.acc}44`:"1px solid transparent",
                          minWidth:18,textAlign:"center",display:"inline-block"}}>
                          {t.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* ─── BODY — fixed height, scrollable per-tab ────── */}
              <div style={{flex:1,minHeight:0,position:"relative",background:body}}>

                {/* ── TASKS TAB ─────────────────────────── */}
                <div className="hs" style={{
                  position:"absolute",inset:0,
                  overflowY:"auto",
                  padding:"14px 16px 20px",
                  display:mTab==="tasks"?"flex":"none",
                  flexDirection:"column",gap:8}}>

                  {/* ADD TASK */}
                  <div style={{
                    borderRadius:12,
                    background:surface,
                    border:`1px solid ${ntxt?C.acc+"44":cardBdr}`,
                    boxShadow:ntxt?`0 0 0 3px ${C.acc}14`:"none",
                    transition:"border-color .18s,box-shadow .18s",
                    overflow:"hidden"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 13px"}}>
                      <div style={{
                        width:18,height:18,borderRadius:5,flexShrink:0,
                        border:`1.5px dashed ${S?"rgba(0,0,0,.18)":"rgba(255,255,255,.2)"}`,
                        background:"transparent"}}/>
                      <input value={ntxt} onChange={e=>setNtxt(e.target.value)}
                        onKeyDown={e=>e.key==="Enter"&&ntxt.trim()&&addTask(selCls.sid,dueDate)}
                        placeholder="Agregar tarea…"
                        style={{flex:1,background:"none",border:"none",outline:"none",
                          color:C.tm,fontSize:".85rem",fontFamily:"'DM Sans',sans-serif",
                          fontWeight:500,lineHeight:1}}/>
                      {ntxt.trim()&&(
                        <button onClick={()=>addTask(selCls.sid,dueDate)} style={{
                          height:26,padding:"0 10px",borderRadius:7,border:"none",
                          background:C.acc,color:C.atext,
                          cursor:"pointer",flexShrink:0,
                          fontFamily:"'DM Sans',sans-serif",
                          fontSize:".68rem",fontWeight:800,
                          boxShadow:`0 2px 8px ${C.acc}44`,
                          display:"flex",alignItems:"center",gap:4}}>
                          <Plus size={11}/>Añadir
                        </button>
                      )}
                    </div>
                    <div style={{
                      display:"flex",alignItems:"center",justifyContent:"space-between",
                      padding:"6px 13px 9px",
                      borderTop:`1px solid ${cardBdr}`,gap:8}}>
                      <div style={{display:"flex",gap:3}}>
                        {[
                          {v:"task",    I:CheckSquare, l:"Tarea",    c:S?"#374151":"#e2e8f0",  bg:S?"rgba(0,0,0,.07)":"rgba(255,255,255,.09)"},
                          {v:"project", I:Briefcase,   l:"Proyecto", c:"#a78bfa",               bg:"rgba(167,139,250,.14)"},
                          {v:"exam",    I:FileText,    l:"Examen",   c:"#f87171",               bg:"rgba(248,113,113,.13)"},
                        ].map(t=>(
                          <button key={t.v} onClick={()=>setTType(t.v)} style={{
                            padding:"3px 9px",borderRadius:20,cursor:"pointer",
                            fontFamily:"'DM Sans',sans-serif",
                            border:`1px solid ${tType===t.v?t.c+"44":"transparent"}`,
                            background:tType===t.v?t.bg:"transparent",
                            color:tType===t.v?t.c:C.td,
                            display:"flex",alignItems:"center",gap:3,
                            fontSize:".62rem",fontWeight:tType===t.v?800:500,
                            transition:"all .13s"}}>
                            <t.I size={9}/>{t.l}
                          </button>
                        ))}
                      </div>
                      <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}
                        style={{
                          background:dueDate?`${C.acc}10`:"transparent",
                          border:`1px solid ${dueDate?C.acc+"33":cardBdr}`,
                          color:dueDate?C.acc:C.td,
                          borderRadius:20,padding:"2px 9px",
                          fontSize:".62rem",fontFamily:"'DM Sans',sans-serif",
                          outline:"none",transition:"all .13s",
                          colorScheme:S?"light":"dark"}}/>
                    </div>
                  </div>

                  {/* PENDING LIST */}
                  {pendTasks.length>0&&(
                    <div style={{display:"flex",flexDirection:"column",gap:2}}>
                      <p style={{fontSize:".56rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td,padding:"2px 2px 5px"}}>
                        Pendientes · {pendTasks.length}
                      </p>
                      {pendTasks.map(t=>{
                        const tc=t.type==="project"?"#a78bfa":t.type==="exam"?"#f87171":C.acc;
                        const TI=t.type==="project"?Briefcase:t.type==="exam"?FileText:CheckSquare;
                        const due=t.due?(()=>{
                          const d=new Date(t.due+"T23:59"),now=new Date(),diff=Math.ceil((d-now)/86400000);
                          if(diff<0)return{l:`-${-diff}d`,c:"#f87171",bg:"rgba(248,113,113,.1)"};
                          if(diff===0)return{l:"Hoy",c:"#fbbf24",bg:"rgba(251,191,36,.1)"};
                          if(diff<=3)return{l:`${diff}d`,c:"#fbbf24",bg:"rgba(251,191,36,.08)"};
                          return{l:new Date(t.due+"T00:00").toLocaleDateString("es-MX",{day:"numeric",month:"short"}),c:C.td,bg:"transparent"};
                        })():null;
                        return(
                          <div key={t.id} style={{
                            display:"flex",alignItems:"center",gap:9,
                            padding:"9px 11px",borderRadius:10,
                            background:surface,
                            border:`1px solid ${cardBdr}`,
                            transition:"border-color .13s"}}
                            onMouseEnter={e=>e.currentTarget.style.borderColor=S?"rgba(0,0,0,.14)":"rgba(255,255,255,.12)"}
                            onMouseLeave={e=>e.currentTarget.style.borderColor=cardBdr}>
                            <button onClick={()=>toggleTask(t.id)} style={{
                              width:20,height:20,borderRadius:5,flexShrink:0,
                              border:`1.5px solid ${tc}55`,
                              background:`${tc}0c`,
                              cursor:"pointer",
                              display:"flex",alignItems:"center",justifyContent:"center",
                              color:tc,transition:"all .13s"}}
                              onMouseEnter={e=>{e.currentTarget.style.background=`${tc}20`;e.currentTarget.style.borderColor=tc;}}
                              onMouseLeave={e=>{e.currentTarget.style.background=`${tc}0c`;e.currentTarget.style.borderColor=`${tc}55`;}}>
                              <TI size={10}/>
                            </button>
                            <div style={{flex:1,minWidth:0}}>
                              <p style={{fontSize:".82rem",fontWeight:600,color:C.tm,
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",lineHeight:1.3}}>
                                {t.text}
                              </p>
                              {(t.type!=="task"||due)&&(
                                <div style={{display:"flex",gap:4,marginTop:2,alignItems:"center"}}>
                                  {t.type!=="task"&&<span style={{fontSize:".55rem",fontWeight:700,
                                    textTransform:"uppercase",letterSpacing:".05em",color:tc}}>
                                    {t.type==="project"?"Proyecto":"Examen"}
                                  </span>}
                                  {due&&<span style={{fontSize:".58rem",fontWeight:700,
                                    color:due.c,background:due.bg,padding:"0 5px",borderRadius:999}}>
                                    {due.l}
                                  </span>}
                                </div>
                              )}
                            </div>
                            <button onClick={()=>delTask(t.id)} style={{
                              width:24,height:24,borderRadius:6,border:"none",
                              background:"transparent",cursor:"pointer",
                              color:S?"rgba(0,0,0,.18)":"rgba(255,255,255,.18)",
                              display:"flex",alignItems:"center",justifyContent:"center",
                              transition:"all .13s",flexShrink:0}}
                              onMouseEnter={e=>{e.currentTarget.style.background="rgba(248,113,113,.1)";e.currentTarget.style.color="#f87171";}}
                              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=S?"rgba(0,0,0,.18)":"rgba(255,255,255,.18)";}}>
                              <Trash2 size={11}/>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* EMPTY STATE */}
                  {subjTasks.length===0&&(
                    <div style={{flex:1,display:"flex",flexDirection:"column",
                      alignItems:"center",justifyContent:"center",
                      textAlign:"center",padding:"24px 0",gap:8}}>
                      <div style={{width:40,height:40,borderRadius:12,
                        background:`${sc.solid}14`,border:`1px solid ${sc.solid}20`,
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <CheckSquare size={18} style={{color:sc.solid}}/>
                      </div>
                      <p style={{fontWeight:700,fontSize:".83rem",color:C.tm}}>Sin tareas aún</p>
                      <p style={{fontSize:".72rem",color:C.td}}>Escribe arriba y presiona Enter.</p>
                    </div>
                  )}

                  {/* DONE TASKS */}
                  {doneTasks.length>0&&(
                    <div>
                      <button onClick={()=>setShowDone(v=>!v)} style={{
                        width:"100%",background:"transparent",
                        border:`1px solid ${cardBdr}`,borderRadius:9,
                        padding:"7px 11px",cursor:"pointer",
                        color:C.td,display:"flex",alignItems:"center",gap:7,
                        fontSize:".68rem",fontWeight:600,
                        fontFamily:"'DM Sans',sans-serif",
                        transition:"background .13s"}}
                        onMouseEnter={e=>e.currentTarget.style.background=cardBg}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <CheckCircle size={12} style={{color:"#34d399"}}/>
                        {doneTasks.length} completada{doneTasks.length!==1?"s":""}
                        <span style={{marginLeft:"auto",opacity:.55}}>
                          {showDone?<ChevronUp size={11}/>:<ChevronDown size={11}/>}
                        </span>
                      </button>
                      {showDone&&(
                        <div style={{display:"flex",flexDirection:"column",gap:1,marginTop:3}}>
                          {doneTasks.map(t=>(
                            <div key={t.id} style={{display:"flex",alignItems:"center",gap:9,
                              padding:"8px 11px",borderRadius:8,opacity:.5,transition:"opacity .13s"}}
                              onMouseEnter={e=>e.currentTarget.style.opacity="0.72"}
                              onMouseLeave={e=>e.currentTarget.style.opacity="0.5"}>
                              <button onClick={()=>toggleTask(t.id)} style={{
                                width:20,height:20,borderRadius:5,border:"none",
                                background:"rgba(52,211,153,.14)",cursor:"pointer",
                                display:"flex",alignItems:"center",justifyContent:"center",
                                color:"#34d399",flexShrink:0}}>
                                <CheckCircle size={11}/>
                              </button>
                              <span style={{flex:1,fontSize:".8rem",fontWeight:500,color:C.td,
                                textDecoration:"line-through",overflow:"hidden",
                                textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.text}</span>
                              <button onClick={()=>delTask(t.id)} style={{background:"none",border:"none",
                                cursor:"pointer",color:"rgba(248,113,113,.3)",padding:2,
                                display:"flex",alignItems:"center"}}
                                onMouseEnter={e=>e.currentTarget.style.color="#f87171"}
                                onMouseLeave={e=>e.currentTarget.style.color="rgba(248,113,113,.3)"}>
                                <Trash2 size={10}/>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ── APUNTES TAB ────────────────────────── */}
                <div className="hs" style={{
                  position:"absolute",inset:0,
                  overflowY:"auto",
                  padding:"14px 16px 20px",
                  display:mTab==="notes"?"flex":"none",
                  flexDirection:"column",gap:10}}>

                  {/* Quick create */}
                  <button onClick={()=>{createNote(selCls.sid);setSelCls(null);setSect("stats");}}
                    style={{
                      display:"flex",alignItems:"center",justifyContent:"center",gap:7,
                      padding:"11px 14px",borderRadius:12,border:"none",cursor:"pointer",
                      background:`linear-gradient(135deg,${sc.solid}22,${sc.solid}0d)`,
                      color:sc.solid,fontWeight:800,fontSize:".8rem",
                      border:`1px solid ${sc.solid}40`,
                      transition:"all .15s"}}>
                    <Plus size={13}/>Nuevo apunte de {selCls.name.split(" ")[0]}
                  </button>

                  {/* Notes list for this subject */}
                  {(()=>{
                    const subjNotes = notes
                      .filter(n=>n.sid===selCls.sid)
                      .sort((a,b)=>{
                        if(a.pinned!==b.pinned) return b.pinned?1:-1;
                        return b.updatedAt-a.updatedAt;
                      });

                    if(subjNotes.length===0) return(
                      <div style={{
                        borderRadius:14,padding:"32px 20px",textAlign:"center",
                        background:surface,border:`1px dashed ${cardBdr}`}}>
                        <BookMarked size={28} style={{color:C.td,margin:"0 auto 12px",display:"block",opacity:.4}}/>
                        <p style={{fontWeight:700,fontSize:".82rem",color:C.tm,marginBottom:4}}>
                          Sin apuntes aún
                        </p>
                        <p style={{fontSize:".68rem",color:C.td,lineHeight:1.5}}>
                          Crea tu primer apunte de esta materia con el botón de arriba.
                        </p>
                      </div>
                    );

                    return(
                      <div style={{display:"flex",flexDirection:"column",gap:6}}>
                        {subjNotes.map(n=>{
                          const ti=noteTypeInfo(n.type);
                          // Strip markdown chars for cleaner preview
                          const prev=((n.body||"").slice(0,100)).replace(/[#*_`>~-]/g," ").replace(/\s+/g," ").trim();
                          const tagList=(n.tags||[]).slice(0,3);
                          return(
                            <div key={n.id} className="ch"
                              onClick={()=>{touchNoteOpened(n.id);setSelCls(null);setSect("stats");setSelNote(n.id);}}
                              style={{
                                display:"flex",alignItems:"flex-start",gap:11,
                                padding:"11px 13px",borderRadius:12,cursor:"pointer",
                                background:surface,
                                border:`1px solid ${n.pinned?sc.solid+"35":cardBdr}`,
                                transition:"all .15s"}}>
                              <div style={{
                                width:32,height:32,borderRadius:9,flexShrink:0,
                                display:"flex",alignItems:"center",justifyContent:"center",
                                background:`${ti.color}15`,
                                border:`1px solid ${ti.color}28`,fontSize:"1rem"}}>
                                {ti.emoji}
                              </div>
                              <div style={{flex:1,minWidth:0}}>
                                <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:prev?3:0}}>
                                  <p style={{fontWeight:800,fontSize:".8rem",color:C.tm,
                                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flex:1}}>
                                    {n.title||"Sin título"}
                                  </p>
                                  {n.pinned&&<Star size={10} style={{color:sc.solid,fill:sc.solid,flexShrink:0}}/>}
                                </div>
                                {prev&&(
                                  <p style={{fontSize:".68rem",color:C.td,lineHeight:1.4,
                                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                    {prev}
                                  </p>
                                )}
                                {tagList.length>0&&(
                                  <div style={{display:"flex",gap:3,flexWrap:"wrap",marginTop:4}}>
                                    {tagList.map(tg=>(
                                      <span key={tg} style={{fontSize:".52rem",fontWeight:700,
                                        color:sc.solid,background:sc.solid+"12",
                                        padding:"1px 5px",borderRadius:3}}>#{tg}</span>
                                    ))}
                                    {(n.tags||[]).length>3&&<span style={{fontSize:".52rem",color:C.td}}>+{(n.tags||[]).length-3}</span>}
                                  </div>
                                )}
                                <div style={{display:"flex",alignItems:"center",gap:7,marginTop:4}}>
                                  <span style={{fontSize:".56rem",fontWeight:700,color:ti.color,
                                    textTransform:"uppercase",letterSpacing:".06em"}}>{ti.label}</span>
                                  <span style={{fontSize:".56rem",color:C.td}}>·</span>
                                  <span style={{fontSize:".56rem",color:C.td}}>{noteWordCount(n.body||"")} palabras</span>
                                  <span style={{fontSize:".56rem",color:C.td}}>·</span>
                                  <span style={{fontSize:".56rem",color:C.td}}>{noteRelTime(n.updatedAt)}</span>
                                </div>
                              </div>
                              <ChevronRight size={14} style={{color:C.td,flexShrink:0,opacity:.5,marginTop:8}}/>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                {/* ── BITÁCORA TAB ───────────────────────── */}
                <div className="hs" style={{
                  position:"absolute",inset:0,
                  overflowY:"auto",
                  padding:"14px 16px 20px",
                  display:mTab==="details"?"flex":"none",
                  flexDirection:"column",gap:10}}>

                  {/* FALTAS */}
                  <div style={{
                    background:det.absences>=3?"rgba(239,68,68,.05)":surface,
                    borderRadius:12,
                    border:`1px solid ${det.absences>=3?"rgba(239,68,68,.18)":cardBdr}`}}>
                    <div style={{padding:"12px 14px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <div>
                        <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                          letterSpacing:".1em",color:det.absences>=3?"#f87171":C.td,
                          display:"flex",alignItems:"center",gap:4,marginBottom:4}}>
                          <AlertCircle size={9}/>Faltas
                        </p>
                        <div style={{display:"flex",alignItems:"baseline",gap:6}}>
                          <span style={{fontSize:"2rem",fontWeight:900,lineHeight:1,
                            letterSpacing:"-.04em",
                            color:det.absences>=3?"#f87171":C.tm}}>{det.absences}</span>
                          <span style={{fontSize:".62rem",color:C.td}}>
                            {det.absences>=3?"⚠ riesgo de baja":`de 3 — quedan ${3-det.absences}`}
                          </span>
                        </div>
                      </div>
                      <div style={{display:"flex",gap:6}}>
                        {[{l:"−",d:-1},{l:"+",d:1}].map(b=>(
                          <button key={b.d} onClick={()=>updAbs(selCls.sid,b.d)} style={{
                            width:34,height:34,borderRadius:9,
                            background:btnBg,border:`1px solid ${btnBdr}`,
                            color:C.tm,fontWeight:900,fontSize:"1rem",
                            cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
                            transition:"all .13s"}}
                            onMouseEnter={e=>{e.currentTarget.style.background=S?"rgba(0,0,0,.1)":"rgba(255,255,255,.1)";}}
                            onMouseLeave={e=>{e.currentTarget.style.background=btnBg;}}>
                            {b.l}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Dot indicators */}
                    <div style={{padding:"0 14px 12px",display:"flex",gap:5}}>
                      {Array.from({length:5},(_,i)=>(
                        <div key={i} style={{
                          height:3,flex:1,borderRadius:9999,
                          background:i<det.absences
                            ?(i>=3?"#f87171":"#fbbf24")
                            :(S?"rgba(0,0,0,.08)":"rgba(255,255,255,.08)")}}/>
                      ))}
                    </div>
                  </div>

                  {/* RECURSOS */}
                  <div style={{background:surface,borderRadius:12,border:`1px solid ${cardBdr}`,overflow:"hidden"}}>
                    <div style={{padding:"10px 14px 8px",borderBottom:`1px solid ${cardBdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <ExternalLink size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Recursos</p>
                      {(det.links||[]).length>0&&(
                        <span style={{marginLeft:"auto",fontSize:".56rem",color:C.td,
                          background:cardBg,padding:"1px 6px",borderRadius:999,
                          border:`1px solid ${cardBdr}`}}>{(det.links||[]).length}</span>
                      )}
                    </div>
                    <div style={{padding:"8px 12px 10px",display:"flex",flexDirection:"column",gap:5}}>
                      {(det.links||[]).map((lk,lIdx)=>(
                        <div key={lIdx} style={{display:"flex",gap:6,alignItems:"center"}}>
                          <a href={lk.url} target="_blank" rel="noreferrer" style={{
                            flex:1,
                            background:S?"rgba(37,99,235,.06)":"rgba(96,165,250,.08)",
                            border:`1px solid ${S?"rgba(37,99,235,.14)":"rgba(96,165,250,.16)"}`,
                            color:S?"#1d4ed8":"#60a5fa",
                            padding:"6px 10px",borderRadius:8,fontSize:".71rem",fontWeight:700,
                            textDecoration:"none",display:"flex",alignItems:"center",gap:5,overflow:"hidden"}}>
                            <ExternalLink size={9} style={{flexShrink:0}}/>
                            <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                              {lk.label||lk.url}
                            </span>
                          </a>
                          <button onClick={()=>{const cur=getDet(selCls.sid);updDet(selCls.sid,"links",(cur.links||[]).filter((_,i)=>i!==lIdx));}}
                            style={{width:26,height:26,borderRadius:7,
                              background:"rgba(248,113,113,.08)",
                              border:"1px solid rgba(248,113,113,.14)",
                              color:"#f87171",cursor:"pointer",flexShrink:0,
                              display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <Trash2 size={10}/>
                          </button>
                        </div>
                      ))}
                      <div style={{display:"flex",gap:5,marginTop:(det.links||[]).length>0?2:0}}>
                        <input className="inp" type="text" placeholder="Nombre" value={nlinkLabel}
                          onChange={e=>setNlinkLabel(e.target.value)}
                          style={{flex:"0 0 35%",fontSize:".73rem",padding:".45rem .75rem"}}/>
                        <input className="inp" type="url" placeholder="https://…" value={nlinkUrl}
                          onChange={e=>setNlinkUrl(e.target.value)}
                          onKeyDown={e=>{if(e.key==="Enter"&&nlinkUrl.trim()){const cur=getDet(selCls.sid);updDet(selCls.sid,"links",[...(cur.links||[]),{url:nlinkUrl.trim(),label:nlinkLabel.trim()||nlinkUrl.trim()}]);setNlinkUrl("");setNlinkLabel("");}}}
                          style={{fontSize:".73rem",padding:".45rem .75rem"}}/>
                        <button onClick={()=>{if(!nlinkUrl.trim())return;const cur=getDet(selCls.sid);updDet(selCls.sid,"links",[...(cur.links||[]),{url:nlinkUrl.trim(),label:nlinkLabel.trim()||nlinkUrl.trim()}]);setNlinkUrl("");setNlinkLabel("");}}
                          style={{background:C.acc,color:C.atext,borderRadius:9,padding:"0 10px",
                            cursor:"pointer",flexShrink:0,border:"none",fontWeight:700,
                            fontSize:".7rem",fontFamily:"'DM Sans',sans-serif"}}>+</button>
                      </div>
                    </div>
                  </div>

                  {/* NOTAS */}
                  <div style={{background:surface,borderRadius:12,border:`1px solid ${cardBdr}`,overflow:"hidden",flex:1,display:"flex",flexDirection:"column",minHeight:120}}>
                    <div style={{padding:"10px 14px 8px",borderBottom:`1px solid ${cardBdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <FileText size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Notas</p>
                    </div>
                    <textarea className="inp" placeholder="Apuntes, recordatorios…"
                      value={det.notes} onChange={e=>updDet(selCls.sid,"notes",e.target.value)}
                      style={{flex:1,resize:"none",borderRadius:0,border:"none",
                        borderRadius:"0 0 11px 11px",lineHeight:1.65,
                        fontSize:".83rem",padding:"10px 14px",
                        WebkitTextFillColor:C.tm,minHeight:100}}/>
                  </div>
                </div>

                {/* ── CALIFS TAB ─────────────────────────── */}
                <div className="hs" style={{
                  position:"absolute",inset:0,
                  overflowY:"auto",
                  padding:"14px 16px 20px",
                  display:mTab==="grades"?"flex":"none",
                  flexDirection:"column",gap:10}}>

                  {/* Big average */}
                  <div style={{
                    borderRadius:14,
                    background:surface,
                    border:`1px solid ${cardBdr}`,
                    padding:"20px 16px 16px",
                    textAlign:"center",
                    position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",inset:0,
                      background:`radial-gradient(ellipse 60% 55% at 50% 0%,${av===null?C.acc:isPass?"#34d399":"#f87171"}10,transparent)`,
                      pointerEvents:"none"}}/>
                    <p style={{fontSize:"3.4rem",fontWeight:900,letterSpacing:"-.04em",lineHeight:1,
                      color:av===null?C.td:isPass?"#34d399":"#f87171",marginBottom:3}}>
                      {av!==null?av:"—"}
                    </p>
                    <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",
                      letterSpacing:".12em",color:C.td,marginBottom:av!==null?10:0}}>
                      Promedio · {isPass?"Aprobado":"Reprobado"}
                    </p>
                    {av!==null&&(
                      <div style={{maxWidth:140,margin:"0 auto",height:4,
                        borderRadius:9999,background:S?"rgba(0,0,0,.07)":"rgba(255,255,255,.07)",overflow:"hidden"}}>
                        <div style={{height:"100%",borderRadius:9999,
                          width:`${(av/10)*100}%`,
                          background:isPass?"#34d399":"#f87171",
                          transition:"width .5s",
                          boxShadow:`0 0 8px ${isPass?"#34d399":"#f87171"}55`}}/>
                      </div>
                    )}
                  </div>

                  {/* Parciales */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                    {[1,2,3].map(p=>{
                      const gv=det.grades?.[`p${p}`];
                      const gn=parseFloat(gv);
                      const ok=!isNaN(gn)&&gn>=6;
                      const bad=!isNaN(gn)&&gn<6;
                      return(
                        <div key={p} style={{
                          background:ok?"rgba(52,211,153,.05)":bad?"rgba(248,113,113,.05)":surface,
                          borderRadius:12,
                          border:`1px solid ${ok?"rgba(52,211,153,.2)":bad?"rgba(248,113,113,.18)":cardBdr}`,
                          padding:"12px 10px",textAlign:"center"}}>
                          <p style={{fontSize:".56rem",fontWeight:800,textTransform:"uppercase",
                            letterSpacing:".1em",color:C.td,marginBottom:8}}>P{p}</p>
                          <input type="number" step=".1" min="0" max="10" placeholder="—"
                            value={gv||""}
                            onChange={e=>{
                              let v = e.target.value;
                              if(v!==""){
                                const n = parseFloat(v);
                                if(!isNaN(n)){
                                  if(n<0) v="0";
                                  else if(n>10) v="10";
                                }
                              }
                              const ng={...det.grades,[`p${p}`]:v};
                              updDet(selCls.sid,"grades",ng);
                            }}
                            style={{width:"100%",background:"none",border:"none",outline:"none",
                              textAlign:"center",fontWeight:900,fontSize:"1.7rem",
                              fontFamily:"'DM Sans',sans-serif",letterSpacing:"-.02em",
                              color:ok?"#34d399":bad?"#f87171":C.td}}/>
                          <div style={{marginTop:8}}><GradeBar val={gv}/></div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Need / fail banners */}
                  {nee>0&&(
                    <div style={{background:"rgba(251,191,36,.06)",
                      border:"1px solid rgba(251,191,36,.18)",borderRadius:11,
                      padding:"11px 13px",display:"flex",gap:9,alignItems:"flex-start"}}>
                      <TrendingUp size={13} style={{color:"#fbbf24",flexShrink:0,marginTop:1}}/>
                      <p style={{fontSize:".75rem",
                        color:S?"#78350f":"rgba(254,243,199,.85)",lineHeight:1.5}}>
                        Necesitas <strong style={{color:"#f59e0b"}}>{nee}</strong> en el siguiente parcial para pasar con 6.0.
                      </p>
                    </div>
                  )}
                  {nee===-1&&(
                    <div style={{background:"rgba(239,68,68,.05)",
                      border:"1px solid rgba(239,68,68,.16)",borderRadius:11,
                      padding:"11px 13px",display:"flex",gap:9,alignItems:"center"}}>
                      <AlertCircle size={13} style={{color:"#f87171",flexShrink:0}}/>
                      <p style={{fontSize:".75rem",
                        color:S?"#991b1b":"rgba(254,202,202,.85)"}}>
                        Ya no es posible pasar con 6.0 con estos parciales.
                      </p>
                    </div>
                  )}
                </div>

              </div>{/* /body */}
            </div>{/* /dialog */}
          </div>
        );
      })()}

      {/* ── STUDENT PROFILE MODAL */}
      {selStudent&&(()=>{
        const s = selStudent;
        const mutual = uSubjIds.filter(sid=>s.subjects.includes(sid));
        const gpaCol = s.gpa>=8?"#34d399":s.gpa>=6?"#fbbf24":"#f87171";
        const S2 = C.dark===false;
        return(
          <div style={{position:"fixed",inset:0,zIndex:250,
            display:"flex",alignItems:"center",justifyContent:"center",padding:"20px 16px"}}>
            <div style={{position:"absolute",inset:0,
              background:S2?"rgba(30,30,50,.45)":"rgba(0,0,0,.85)",
              backdropFilter:"blur(22px)"}}
              onClick={()=>setSelStudent(null)}/>

            <div className="modal-inner fu" style={{
              position:"relative",width:"100%",maxWidth:400,
              borderRadius:22,overflow:"hidden",
              background:S2?"#fff":C.panel,
              border:`1px solid ${C.bdr}`,
              boxShadow:S2?"0 24px 80px rgba(0,0,0,.18)":"0 24px 80px rgba(0,0,0,.85)"}}>

              {/* Hero */}
              <div style={{
                height:100,position:"relative",overflow:"hidden",
                background:`linear-gradient(135deg,${s.ringA}22,${s.ringB}18)`}}>
                <div style={{position:"absolute",top:-20,left:"20%",width:140,height:140,
                  borderRadius:"50%",background:s.ringA,opacity:.18,filter:"blur(40px)"}}/>
                <div style={{position:"absolute",top:-10,right:"15%",width:110,height:110,
                  borderRadius:"50%",background:s.ringB,opacity:.18,filter:"blur(35px)"}}/>
                {/* Online */}
                {s.online&&(
                  <div style={{position:"absolute",top:12,left:16,
                    display:"flex",alignItems:"center",gap:4,
                    background:"rgba(34,197,94,.12)",border:"1px solid rgba(34,197,94,.22)",
                    borderRadius:999,padding:"3px 9px"}}>
                    <div style={{width:5,height:5,borderRadius:"50%",background:"#22c55e",
                      animation:"pulse 2s ease-in-out infinite"}}/>
                    <span style={{fontSize:".56rem",fontWeight:800,color:"#22c55e"}}>Online ahora</span>
                  </div>
                )}
                <button onClick={()=>setSelStudent(null)} style={{
                  position:"absolute",top:10,right:12,
                  width:28,height:28,borderRadius:8,
                  background:"rgba(0,0,0,.3)",backdropFilter:"blur(12px)",
                  border:"1px solid rgba(255,255,255,.12)",
                  color:"rgba(255,255,255,.8)",
                  display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                  <X size={12}/>
                </button>
                {/* Avatar */}
                <div style={{position:"absolute",bottom:-30,left:"50%",transform:"translateX(-50%)"}}>
                  <div style={{width:62,height:62,borderRadius:"50%",
                    background:`linear-gradient(135deg,${s.ringA},${s.ringB})`,
                    padding:2.5,boxShadow:`0 0 20px ${s.ringA}55`}}>
                    <div style={{width:"100%",height:"100%",borderRadius:"50%",
                      background:S2?"#fff":C.bg,
                      display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{fontWeight:900,fontSize:"1.4rem",color:s.ringA}}>
                        {s.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div style={{padding:"40px 20px 22px",display:"flex",flexDirection:"column",gap:14}}>

                {/* Name + chips */}
                <div style={{textAlign:"center"}}>
                  <h2 style={{fontWeight:900,fontSize:"1.15rem",color:C.tm,letterSpacing:"-.02em",marginBottom:6}}>
                    {s.name}
                  </h2>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,flexWrap:"wrap"}}>
                    <span style={{fontSize:".62rem",fontWeight:800,color:s.ringA,
                      background:`${s.ringA}14`,border:`1px solid ${s.ringA}28`,
                      padding:"2px 9px",borderRadius:999}}>{s.career}</span>
                    <span style={{fontSize:".62rem",color:C.td,background:S2?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)",
                      padding:"2px 9px",borderRadius:999}}>{s.semester}° semestre</span>
                  </div>
                  {s.bio&&<p style={{fontSize:".78rem",color:C.td,marginTop:8,lineHeight:1.5}}>{s.bio}</p>}
                </div>

                {/* Stats row */}
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                  {[
                    {v:s.gpa,    l:"GPA",          c:gpaCol},
                    {v:s.subjects.length, l:"Materias", c:C.acc},
                    {v:mutual.length, l:"En común", c:mutual.length>0?"#a78bfa":C.td},
                  ].map((stat,i)=>(
                    <div key={i} style={{
                      background:`${stat.c}0e`,border:`1px solid ${stat.c}22`,
                      borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
                      <p style={{fontSize:"1.3rem",fontWeight:900,color:stat.c,lineHeight:1,marginBottom:3}}>
                        {stat.v}
                      </p>
                      <p style={{fontSize:".52rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>{stat.l}</p>
                    </div>
                  ))}
                </div>

                {/* Materias en común */}
                {mutual.length>0&&(
                  <div style={{background:S2?"rgba(0,0,0,.03)":"rgba(255,255,255,.04)",
                    border:`1px solid ${C.bdr}`,borderRadius:12,padding:"11px 14px"}}>
                    <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                      letterSpacing:".1em",color:C.td,marginBottom:8,
                      display:"flex",alignItems:"center",gap:4}}>
                      <BookMarked size={9}/>Materias en común
                    </p>
                    <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                      {mutual.map(sid=>{
                        const sc=getSubjColor(sid);
                        const name=sched.find(c=>c.sid===sid)?.name?.split(" ").slice(0,2).join(" ")||sid;
                        return(
                          <span key={sid} style={{
                            fontSize:".64rem",fontWeight:700,
                            color:sc.solid,background:`${sc.solid}14`,
                            border:`1px solid ${sc.solid}28`,
                            padding:"3px 9px",borderRadius:999}}>
                            {name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* CTA */}
                <div style={{display:"flex",gap:8}}>
                  <button style={{
                    flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                    padding:"11px",borderRadius:12,
                    background:`${C.acc}14`,border:`1px solid ${C.acc}28`,
                    color:C.acc,fontWeight:700,fontSize:".78rem",cursor:"pointer",
                    fontFamily:"'DM Sans',sans-serif"}}>
                    <UserPlus size={13}/>Conectar
                  </button>
                  <button style={{
                    flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                    padding:"11px",borderRadius:12,
                    background:S2?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",
                    border:`1px solid ${C.bdr}`,
                    color:C.td,fontWeight:700,fontSize:".78rem",cursor:"pointer",
                    fontFamily:"'DM Sans',sans-serif"}}>
                    <MessageCircle size={13}/>Mensaje
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      })()}

      {/* ── NOTIFICATIONS DROPDOWN ── */}
      {showNotifs&&(()=>{
        const S = C.dark===false;
        const now = new Date();
        const todayStr = now.toISOString().slice(0,10);

        const overdue = tasks.filter(t=>!t.done&&t.due&&t.due<todayStr)
          .sort((a,b)=>a.due.localeCompare(b.due));
        const dueToday = tasks.filter(t=>!t.done&&t.due===todayStr);
        const dueSoon = tasks.filter(t=>{
          if(t.done||!t.due)return false;
          const d = new Date(t.due+"T23:59");
          const diff = Math.ceil((d-now)/86400000);
          return diff>=1 && diff<=3;
        }).sort((a,b)=>a.due.localeCompare(b.due));
        const absenceAlerts = Object.entries(details)
          .filter(([_,d])=>d.absences>=3)
          .map(([sid,d])=>({sid, count:d.absences}));

        const total = overdue.length + dueToday.length + dueSoon.length + absenceAlerts.length;

        const goToTask = (t)=>{
          setShowNotifs(false);
          const c=sched.find(x=>x.sid===t.sid);
          if(c){setSelCls(c);setMTab("tasks");setShowDone(false);}
          else{setSect("tasks");}
        };

        const goToSubj = (sid)=>{
          setShowNotifs(false);
          const c=sched.find(x=>x.sid===sid);
          if(c){setSelCls(c);setMTab("details");}
        };

        return(
          <div onClick={()=>setShowNotifs(false)} style={{
            position:"fixed",inset:0,zIndex:600,
            background:"transparent"}}>
            <div onClick={e=>e.stopPropagation()} className="g" style={{
              position:"absolute",top:64,right:16,
              width:"calc(100vw - 32px)",maxWidth:360,
              maxHeight:"70vh",
              borderRadius:16,overflow:"hidden",
              background:S?"rgba(255,255,255,.98)":C.panel,
              border:`1px solid ${C.bdr}`,
              boxShadow:"0 20px 60px rgba(0,0,0,.5)",
              display:"flex",flexDirection:"column"}}>
              {/* Header */}
              <div style={{
                padding:"13px 16px",
                borderBottom:`1px solid ${C.bdr}`,
                display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                <div style={{
                  width:28,height:28,borderRadius:8,
                  background:total>0?"rgba(239,68,68,.12)":`${C.acc}15`,
                  border:`1px solid ${total>0?"rgba(239,68,68,.22)":C.acc+"28"}`,
                  color:total>0?"#f87171":C.acc,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Bell size={13}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontWeight:900,fontSize:".92rem",color:C.tm,lineHeight:1}}>Alertas</p>
                  <p style={{fontSize:".62rem",color:C.td,marginTop:2}}>
                    {total===0?"Todo al día":`${total} pendiente${total!==1?"s":""}`}
                  </p>
                </div>
                <button onClick={()=>setShowNotifs(false)} style={{
                  background:"none",border:"none",cursor:"pointer",color:C.td,
                  width:24,height:24,borderRadius:6,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <X size={12}/>
                </button>
              </div>

              {/* Body */}
              <div className="hs" style={{flex:1,overflowY:"auto",padding:"8px 10px 10px"}}>
                {total===0&&(
                  <div style={{padding:"36px 16px",textAlign:"center"}}>
                    <CheckCircle size={28} style={{color:"#34d399",margin:"0 auto 10px",display:"block",opacity:.6}}/>
                    <p style={{fontWeight:700,fontSize:".85rem",color:C.tm,marginBottom:3}}>Sin alertas</p>
                    <p style={{fontSize:".7rem",color:C.td}}>No hay tareas vencidas ni materias en riesgo.</p>
                  </div>
                )}

                {/* Absence alerts (most urgent) */}
                {absenceAlerts.length>0&&(
                  <div style={{marginTop:6}}>
                    <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",
                      letterSpacing:".12em",color:"#f87171",padding:"6px 6px 4px"}}>
                      ⚠ Materias en riesgo
                    </p>
                    {absenceAlerts.map(a=>{
                      const sub=sched.find(c=>c.sid===a.sid);
                      const sc=getSubjColor(a.sid);
                      return(
                        <div key={a.sid} onClick={()=>goToSubj(a.sid)}
                          className="ch" style={{
                            display:"flex",alignItems:"center",gap:10,
                            padding:"9px 10px",borderRadius:10,cursor:"pointer",
                            border:"1px solid rgba(248,113,113,.2)",
                            background:"rgba(248,113,113,.06)",
                            marginBottom:4}}>
                          <div style={{width:28,height:28,borderRadius:7,flexShrink:0,
                            background:"rgba(248,113,113,.14)",border:"1px solid rgba(248,113,113,.24)",
                            color:"#f87171",
                            display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <AlertCircle size={13}/>
                          </div>
                          <div style={{flex:1,minWidth:0}}>
                            <p style={{fontWeight:700,fontSize:".78rem",color:C.tm,
                              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                              {sub?.name||a.sid}
                            </p>
                            <p style={{fontSize:".62rem",color:"#f87171",fontWeight:600}}>
                              {a.count} falta{a.count!==1?"s":""} · riesgo de perder la materia
                            </p>
                          </div>
                          <ChevronRight size={12} style={{color:C.td,flexShrink:0}}/>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Overdue tasks */}
                {overdue.length>0&&(
                  <div style={{marginTop:8}}>
                    <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",
                      letterSpacing:".12em",color:"#f87171",padding:"6px 6px 4px"}}>
                      Tareas vencidas · {overdue.length}
                    </p>
                    {overdue.slice(0,5).map(t=>{
                      const sc=getSubjColor(t.sid);
                      const sub=sched.find(c=>c.sid===t.sid);
                      const d = new Date(t.due+"T23:59");
                      const days = Math.floor((now-d)/86400000);
                      return(
                        <div key={t.id} style={{
                            display:"flex",alignItems:"center",gap:10,
                            padding:"8px 10px",borderRadius:10,
                            marginBottom:3,
                            background:S?"rgba(0,0,0,.025)":"rgba(255,255,255,.02)",
                            border:`1px solid ${C.bdr}`,
                            transition:"background .12s"}}>
                          <div style={{width:3,height:28,borderRadius:2,flexShrink:0,background:sc.solid}}/>
                          <div onClick={()=>goToTask(t)} style={{flex:1,minWidth:0,cursor:"pointer"}}>
                            <p style={{fontWeight:600,fontSize:".76rem",color:C.tm,
                              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.text}</p>
                            <p style={{fontSize:".6rem",color:"#f87171",fontWeight:600}}>
                              {sub?.name?.split(" ")[0]||t.sid} · hace {days+1} día{days!==0?"s":""}
                            </p>
                          </div>
                          <button onClick={e=>{e.stopPropagation();toggleTask(t.id);toast("Tarea completada ✓","success");}}
                            title="Marcar como hecha"
                            style={{
                              width:26,height:26,borderRadius:7,flexShrink:0,
                              background:"rgba(52,211,153,.1)",
                              border:"1px solid rgba(52,211,153,.22)",
                              color:"#34d399",cursor:"pointer",
                              display:"flex",alignItems:"center",justifyContent:"center",
                              transition:"all .12s"}}
                            onMouseEnter={e=>{e.currentTarget.style.background="rgba(52,211,153,.2)";}}
                            onMouseLeave={e=>{e.currentTarget.style.background="rgba(52,211,153,.1)";}}>
                            <Check size={12}/>
                          </button>
                        </div>
                      );
                    })}
                    {overdue.length>5&&(
                      <p style={{fontSize:".62rem",color:C.td,textAlign:"center",padding:"4px"}}>
                        +{overdue.length-5} más vencida{overdue.length-5!==1?"s":""}
                      </p>
                    )}
                  </div>
                )}

                {/* Today */}
                {dueToday.length>0&&(
                  <div style={{marginTop:8}}>
                    <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",
                      letterSpacing:".12em",color:"#fbbf24",padding:"6px 6px 4px"}}>
                      Hoy · {dueToday.length}
                    </p>
                    {dueToday.map(t=>{
                      const sc=getSubjColor(t.sid);
                      const sub=sched.find(c=>c.sid===t.sid);
                      return(
                        <div key={t.id} onClick={()=>goToTask(t)}
                          className="ch" style={{
                            display:"flex",alignItems:"center",gap:10,
                            padding:"8px 10px",borderRadius:10,cursor:"pointer",
                            marginBottom:3,
                            background:S?"rgba(0,0,0,.025)":"rgba(255,255,255,.02)"}}>
                          <div style={{width:3,height:28,borderRadius:2,flexShrink:0,background:sc.solid}}/>
                          <div style={{flex:1,minWidth:0}}>
                            <p style={{fontWeight:600,fontSize:".76rem",color:C.tm,
                              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.text}</p>
                            <p style={{fontSize:".6rem",color:"#fbbf24",fontWeight:600}}>
                              {sub?.name?.split(" ")[0]||t.sid} · entrega hoy
                            </p>
                          </div>
                          <button onClick={e=>{e.stopPropagation();toggleTask(t.id);toast("Tarea completada ✓","success");}}
                            title="Marcar como hecha"
                            style={{
                              width:26,height:26,borderRadius:7,flexShrink:0,
                              background:"rgba(52,211,153,.1)",
                              border:"1px solid rgba(52,211,153,.22)",
                              color:"#34d399",cursor:"pointer",
                              display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <Check size={12}/>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Soon (1-3 days) */}
                {dueSoon.length>0&&(
                  <div style={{marginTop:8}}>
                    <p style={{fontSize:".54rem",fontWeight:900,textTransform:"uppercase",
                      letterSpacing:".12em",color:C.acc,padding:"6px 6px 4px"}}>
                      Próximas · {dueSoon.length}
                    </p>
                    {dueSoon.slice(0,6).map(t=>{
                      const sc=getSubjColor(t.sid);
                      const sub=sched.find(c=>c.sid===t.sid);
                      const d = new Date(t.due+"T23:59");
                      const diff = Math.ceil((d-now)/86400000);
                      return(
                        <div key={t.id} onClick={()=>goToTask(t)}
                          className="ch" style={{
                            display:"flex",alignItems:"center",gap:10,
                            padding:"8px 10px",borderRadius:10,cursor:"pointer",
                            marginBottom:3,
                            background:S?"rgba(0,0,0,.025)":"rgba(255,255,255,.02)"}}>
                          <div style={{width:3,height:28,borderRadius:2,flexShrink:0,background:sc.solid}}/>
                          <div style={{flex:1,minWidth:0}}>
                            <p style={{fontWeight:600,fontSize:".76rem",color:C.tm,
                              overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.text}</p>
                            <p style={{fontSize:".6rem",color:C.td}}>
                              {sub?.name?.split(" ")[0]||t.sid} · en {diff} día{diff!==1?"s":""}
                            </p>
                          </div>
                          <ChevronRight size={11} style={{color:C.td,flexShrink:0}}/>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── COMMAND PALETTE (Cmd+K) ── */}
      {cmdOpen&&(()=>{
        const q=cmdQ.toLowerCase().trim();
        // Build result set
        const results=[];
        // Sections
        const sections=[
          {id:"sec-home",     label:"Inicio",    sub:"Dashboard",       I:Home,          run:()=>setSect("home")},
          {id:"sec-subjects", label:"Materias",  sub:"Todas las materias",I:BookOpen,    run:()=>setSect("subjects")},
          {id:"sec-tasks",    label:"Tareas",    sub:"Pendientes y hechas",I:ClipboardList,run:()=>setSect("tasks")},
          {id:"sec-social",   label:"Social",    sub:"Directorio de alumnos",I:Users,    run:()=>setSect("social")},
          {id:"sec-stats",    label:"Apuntes",   sub:"Tus apuntes",     I:BookMarked,    run:()=>setSect("stats")},
          {id:"sec-settings", label:"Ajustes",   sub:"Preferencias",    I:SlidersHorizontal,run:()=>setSect("settings")},
        ];
        sections.forEach(s=>{ if(!q||s.label.toLowerCase().includes(q)||s.sub.toLowerCase().includes(q)) results.push({kind:"sec",...s}); });
        // Subjects
        uSubjIds.forEach(sid=>{
          const cls=sched.find(c=>c.sid===sid);
          if(!cls)return;
          const name=cls.name;
          if(!q||name.toLowerCase().includes(q)||cls.prof.toLowerCase().includes(q)){
            results.push({kind:"subj",id:"subj-"+sid,label:name,sub:"Materia · "+cls.prof,I:BookOpen,
              color:getSubjColor(sid).solid,
              run:()=>{setSelCls(cls);setMTab("tasks");}});
          }
        });
        // Tasks (pending only, top 8)
        tasks.filter(t=>!t.done).forEach(t=>{
          if(!q||t.text.toLowerCase().includes(q)){
            const cls=sched.find(c=>c.sid===t.sid);
            results.push({kind:"task",id:"task-"+t.id,label:t.text,sub:"Tarea · "+(cls?cls.name.split(" ")[0]:t.sid),I:CheckSquare,
              color:getSubjColor(t.sid).solid,
              run:()=>{setSect("tasks");}});
          }
        });
        // Notes
        notes.forEach(n=>{
          const title=n.title||(n.body||"").slice(0,40)||"Sin título";
          if(!q||title.toLowerCase().includes(q)||(n.body||"").toLowerCase().includes(q)){
            results.push({kind:"note",id:"note-"+n.id,label:title,sub:"Apunte · "+noteTypeInfo(n.type).label,I:BookMarked,
              color:n.sid?getSubjColor(n.sid).solid:C.acc,
              run:()=>{setSelNote(n.id);setSect("stats");}});
          }
        });
        // Actions
        const actions=[
          {id:"act-new-note",label:"Nuevo apunte",sub:"Elegir plantilla",I:Plus,run:()=>{setTplPicker({sid:null});setSect("stats");}},
          {id:"act-sched",   label:"Editar horario",sub:"Abrir editor de materias",I:CalendarDays,run:()=>setShowSched(true)},
          {id:"act-themes",  label:"Cambiar tema", sub:"Apariencia de la app",I:Palette,run:()=>setShowSett(true)},
          {id:"act-profile", label:"Abrir perfil", sub:"Tu cuenta",I:User,run:()=>{setShowProf(true);setProfTab("perfil");}},
          {id:"act-help",    label:"Atajos de teclado", sub:"Ver todos los shortcuts",I:Info,run:()=>setShowHelp(true)},
        ];
        actions.forEach(a=>{ if(!q||a.label.toLowerCase().includes(q)||a.sub.toLowerCase().includes(q)) results.push({kind:"act",...a}); });

        const list=results.slice(0,20);
        const activeIdx=Math.min(cmdIdx,Math.max(0,list.length-1));
        const runItem=item=>{ if(item){item.run();setCmdOpen(false);setCmdQ("");setCmdIdx(0);} };

        return(
          <div style={{
            position:"fixed",inset:0,zIndex:999,
            display:"flex",alignItems:"flex-start",justifyContent:"center",
            padding:"12vh 16px 16px"}}
            onClick={()=>setCmdOpen(false)}>
            <div style={{position:"absolute",inset:0,background:C.dark===false?"rgba(30,30,50,.35)":"rgba(0,0,0,.65)",backdropFilter:"blur(10px)"}}/>
            <div onClick={e=>e.stopPropagation()} style={{
              position:"relative",width:"100%",maxWidth:560,
              background:C.dark===false?"rgba(255,255,255,.98)":C.panel,
              borderRadius:16,overflow:"hidden",
              border:`1px solid ${C.bdr}`,
              boxShadow:"0 30px 80px rgba(0,0,0,.5)",
              display:"flex",flexDirection:"column",maxHeight:"70vh"}}>

              {/* Input */}
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"14px 16px",borderBottom:`1px solid ${C.bdr}`,flexShrink:0}}>
                <Search size={16} style={{color:C.td,flexShrink:0}}/>
                <input ref={cmdInputRef} autoFocus
                  value={cmdQ}
                  onChange={e=>{setCmdQ(e.target.value);setCmdIdx(0);}}
                  onKeyDown={e=>{
                    if(e.key==="ArrowDown"){e.preventDefault();setCmdIdx(i=>Math.min(list.length-1,i+1));}
                    else if(e.key==="ArrowUp"){e.preventDefault();setCmdIdx(i=>Math.max(0,i-1));}
                    else if(e.key==="Enter"){e.preventDefault();runItem(list[activeIdx]);}
                  }}
                  placeholder="Buscar materias, tareas, apuntes, acciones..."
                  style={{
                    flex:1,background:"transparent",border:"none",outline:"none",
                    fontSize:".95rem",color:C.tm,
                    fontFamily:"'DM Sans',sans-serif"}}/>
                <span style={{fontSize:".58rem",fontWeight:700,letterSpacing:".06em",
                  color:C.td,background:C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",
                  padding:"2px 7px",borderRadius:5,border:`1px solid ${C.bdr}`}}>ESC</span>
              </div>

              {/* Results */}
              <div className="hs" style={{flex:1,minHeight:0,overflowY:"auto",padding:6}}>
                {list.length===0&&(
                  <div style={{padding:"30px 16px",textAlign:"center"}}>
                    <Search size={22} style={{color:C.td,margin:"0 auto 10px",display:"block",opacity:.4}}/>
                    <p style={{fontSize:".82rem",color:C.td}}>Sin resultados</p>
                  </div>
                )}
                {list.map((it,i)=>{
                  const active=i===activeIdx;
                  const col=it.color||C.acc;
                  return(
                    <div key={it.id}
                      onMouseEnter={()=>setCmdIdx(i)}
                      onClick={()=>runItem(it)}
                      style={{
                        display:"flex",alignItems:"center",gap:11,
                        padding:"9px 11px",borderRadius:9,cursor:"pointer",
                        background:active?(C.dark===false?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)"):"transparent",
                        transition:"background .1s"}}>
                      <div style={{
                        width:28,height:28,borderRadius:7,flexShrink:0,
                        display:"flex",alignItems:"center",justifyContent:"center",
                        background:`${col}18`,border:`1px solid ${col}28`,color:col}}>
                        <it.I size={13}/>
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <p style={{fontWeight:700,fontSize:".83rem",color:C.tm,
                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{it.label}</p>
                        <p style={{fontSize:".66rem",color:C.td,
                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{it.sub}</p>
                      </div>
                      {active&&<ArrowRight size={13} style={{color:C.acc,flexShrink:0}}/>}
                    </div>
                  );
                })}
              </div>

              {/* Footer hint */}
              <div style={{
                display:"flex",alignItems:"center",gap:14,
                padding:"8px 14px",borderTop:`1px solid ${C.bdr}`,
                fontSize:".58rem",color:C.td,fontWeight:600,flexShrink:0,
                background:C.dark===false?"rgba(0,0,0,.02)":"rgba(255,255,255,.02)"}}>
                <span>↑↓ navegar</span>
                <span>↵ abrir</span>
                <span>esc cerrar</span>
                <div style={{flex:1}}/>
                <span>{list.length} resultado{list.length!==1?"s":""}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── TEMPLATE PICKER MODAL ── */}
      {tplPicker&&(()=>{
        const S = C.dark===false;
        return(
          <div onClick={()=>setTplPicker(null)} style={{
            position:"fixed",inset:0,zIndex:998,
            display:"flex",alignItems:"center",justifyContent:"center",padding:16,
            background:S?"rgba(30,30,50,.4)":"rgba(0,0,0,.7)",backdropFilter:"blur(10px)"}}>
            <div onClick={e=>e.stopPropagation()} style={{
              width:"100%",maxWidth:560,maxHeight:"82vh",
              background:S?"rgba(255,255,255,.98)":C.panel,
              border:`1px solid ${C.bdr}`,borderRadius:16,overflow:"hidden",
              display:"flex",flexDirection:"column",
              boxShadow:"0 30px 80px rgba(0,0,0,.5)"}}>
              {/* Header */}
              <div style={{
                padding:"15px 18px",borderBottom:`1px solid ${C.bdr}`,
                display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                <div style={{
                  width:32,height:32,borderRadius:9,
                  background:`${C.acc}18`,border:`1px solid ${C.acc}28`,
                  color:C.acc,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Plus size={14}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontWeight:900,fontSize:"1rem",color:C.tm,lineHeight:1}}>Nuevo apunte</p>
                  <p style={{fontSize:".68rem",color:C.td,marginTop:2}}>Elige una plantilla para empezar</p>
                </div>
                <button onClick={()=>setTplPicker(null)} style={{
                  background:"none",border:"none",cursor:"pointer",color:C.td,
                  width:28,height:28,borderRadius:7,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <X size={14}/>
                </button>
              </div>

              {/* Optional subject selector */}
              <div style={{padding:"10px 18px",borderBottom:`1px solid ${C.bdr}`,flexShrink:0,
                display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",
                background:S?"rgba(0,0,0,.02)":"rgba(255,255,255,.02)"}}>
                <span style={{fontSize:".62rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".09em",color:C.td}}>Materia</span>
                <button onClick={()=>setTplPicker({sid:null})}
                  style={{padding:"4px 10px",borderRadius:999,border:"none",cursor:"pointer",
                    fontSize:".66rem",fontWeight:700,
                    background:!tplPicker.sid?C.acc:(S?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)"),
                    color:!tplPicker.sid?"#fff":C.td,
                    fontFamily:"'DM Sans',sans-serif"}}>
                  Sin materia
                </button>
                {uSubjIds.map(sid=>{
                  const sc=getSubjColor(sid);
                  const active = tplPicker.sid===sid;
                  return(
                    <button key={sid} onClick={()=>setTplPicker({sid})}
                      style={{padding:"4px 10px",borderRadius:999,border:"none",cursor:"pointer",
                        fontSize:".66rem",fontWeight:700,
                        background:active?sc.solid:(S?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)"),
                        color:active?"#fff":sc.solid,
                        fontFamily:"'DM Sans',sans-serif"}}>
                      {((sched.find(c=>c.sid===sid))||{name:sid}).name.split(" ")[0]}
                    </button>
                  );
                })}
              </div>

              {/* Templates grid */}
              <div className="hs" style={{flex:1,overflowY:"auto",padding:"12px"}}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(200px,100%),1fr))",gap:8}}>
                  {NOTE_TEMPLATES.map(tpl=>{
                    const ti = noteTypeInfo(tpl.type);
                    return(
                      <button key={tpl.id} onClick={()=>createNoteFromTemplate(tpl,tplPicker.sid)}
                        className="ch"
                        style={{
                          textAlign:"left",
                          padding:"12px 13px",borderRadius:11,cursor:"pointer",
                          background:S?"rgba(0,0,0,.025)":"rgba(255,255,255,.03)",
                          border:`1px solid ${C.bdr}`,
                          transition:"all .15s",
                          display:"flex",flexDirection:"column",gap:6,
                          fontFamily:"'DM Sans',sans-serif"}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <div style={{
                            width:30,height:30,borderRadius:8,flexShrink:0,
                            background:`${ti.color}15`,border:`1px solid ${ti.color}28`,
                            display:"flex",alignItems:"center",justifyContent:"center",
                            fontSize:"1rem"}}>{tpl.emoji}</div>
                          <p style={{fontWeight:800,fontSize:".82rem",color:C.tm,lineHeight:1.2,flex:1,minWidth:0}}>{tpl.label}</p>
                        </div>
                        <p style={{fontSize:".66rem",color:C.td,lineHeight:1.4}}>{tpl.desc}</p>
                        {tpl.id!=="blank"&&(
                          <span style={{fontSize:".55rem",fontWeight:700,color:ti.color,
                            textTransform:"uppercase",letterSpacing:".07em",
                            display:"inline-block",marginTop:"auto"}}>{ti.label}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer hint */}
              <div style={{
                padding:"9px 16px",borderTop:`1px solid ${C.bdr}`,flexShrink:0,
                fontSize:".6rem",color:C.td,textAlign:"center",
                background:S?"rgba(0,0,0,.02)":"rgba(255,255,255,.02)"}}>
                Las plantillas son un punto de partida — puedes editarlas libremente
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── KEYBOARD SHORTCUTS HELP MODAL */}
      {showHelp&&(()=>{
        const S = C.dark===false;
        const shortcuts = [
          {section:"Navegación",items:[
            {keys:["H"], label:"Ir a Inicio"},
            {keys:["M"], label:"Ir a Materias"},
            {keys:["T"], label:"Ir a Tareas"},
            {keys:["A"], label:"Ir a Apuntes"},
            {keys:["S"], label:"Ir a Social"},
          ]},
          {section:"Acciones",items:[
            {keys:["N"], label:"Nuevo apunte"},
            {keys:["⌘","K"], label:"Abrir búsqueda global"},
            {keys:["/"], label:"Abrir búsqueda global"},
            {keys:["?"], label:"Mostrar esta ayuda"},
            {keys:["Esc"], label:"Cerrar modal / volver"},
          ]},
          {section:"En horario",items:[
            {keys:["1"], label:"Seleccionar Lunes"},
            {keys:["2"], label:"Seleccionar Martes"},
            {keys:["3"], label:"Seleccionar Miércoles"},
            {keys:["4"], label:"Seleccionar Jueves"},
            {keys:["5"], label:"Seleccionar Viernes"},
          ]},
          {section:"Editor de apuntes",items:[
            {keys:["Ctrl","S"], label:"Guardar (auto-save activo)"},
            {keys:["Ctrl","P"], label:"Fijar / desfijar apunte"},
            {keys:["Ctrl","D"], label:"Duplicar apunte"},
            {keys:["Ctrl","B"], label:"Texto en negrita"},
            {keys:["Ctrl","I"], label:"Texto en cursiva"},
            {keys:["Ctrl","E"], label:"Alternar editor / preview"},
            {keys:["Alt","←"], label:"Apunte anterior"},
            {keys:["Alt","→"], label:"Apunte siguiente"},
          ]},
        ];
        return(
          <div onClick={()=>setShowHelp(false)} style={{
            position:"fixed",inset:0,zIndex:999,
            display:"flex",alignItems:"center",justifyContent:"center",padding:16,
            background:S?"rgba(30,30,50,.35)":"rgba(0,0,0,.65)",backdropFilter:"blur(10px)"}}>
            <div onClick={e=>e.stopPropagation()} style={{
              width:"100%",maxWidth:460,maxHeight:"80vh",
              background:S?"rgba(255,255,255,.98)":C.panel,
              border:`1px solid ${C.bdr}`,borderRadius:16,overflow:"hidden",
              display:"flex",flexDirection:"column",
              boxShadow:"0 30px 80px rgba(0,0,0,.5)"}}>
              {/* Header */}
              <div style={{padding:"16px 18px",borderBottom:`1px solid ${C.bdr}`,display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                <div style={{width:32,height:32,borderRadius:9,
                  background:`${C.acc}18`,border:`1px solid ${C.acc}28`,
                  display:"flex",alignItems:"center",justifyContent:"center",color:C.acc}}>
                  <Info size={14}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontWeight:900,fontSize:"1rem",color:C.tm,lineHeight:1}}>Atajos de teclado</p>
                  <p style={{fontSize:".68rem",color:C.td,marginTop:2}}>Moverte más rápido por la app</p>
                </div>
                <button onClick={()=>setShowHelp(false)} style={{
                  background:"none",border:"none",cursor:"pointer",color:C.td,
                  width:28,height:28,borderRadius:7,
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <X size={14}/>
                </button>
              </div>
              {/* Body */}
              <div className="hs" style={{flex:1,overflowY:"auto",padding:"14px 18px"}}>
                {shortcuts.map(sec=>(
                  <div key={sec.section} style={{marginBottom:16}}>
                    <p style={{fontSize:".56rem",fontWeight:900,textTransform:"uppercase",
                      letterSpacing:".14em",color:C.td,marginBottom:8}}>
                      {sec.section}
                    </p>
                    <div style={{display:"flex",flexDirection:"column",gap:4}}>
                      {sec.items.map((it,i)=>(
                        <div key={i} style={{
                          display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,
                          padding:"7px 10px",borderRadius:8,
                          background:S?"rgba(0,0,0,.03)":"rgba(255,255,255,.02)"}}>
                          <span style={{fontSize:".8rem",color:C.tm}}>{it.label}</span>
                          <div style={{display:"flex",gap:3}}>
                            {it.keys.map((k,ki)=>(
                              <kbd key={ki} style={{
                                fontFamily:"'DM Mono',monospace",
                                fontSize:".65rem",fontWeight:700,
                                background:S?"rgba(255,255,255,.95)":"rgba(255,255,255,.08)",
                                border:`1px solid ${C.bdr}`,
                                color:C.tm,
                                padding:"2px 7px",borderRadius:5,
                                minWidth:20,textAlign:"center",
                                boxShadow:S?"0 1px 2px rgba(0,0,0,.06)":"0 1px 0 rgba(0,0,0,.3)"}}>
                                {k}
                              </kbd>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* Footer hint */}
              <div style={{padding:"10px 18px",borderTop:`1px solid ${C.bdr}`,
                fontSize:".6rem",color:C.td,textAlign:"center",flexShrink:0,
                background:S?"rgba(0,0,0,.02)":"rgba(255,255,255,.02)"}}>
                Presiona <kbd style={{fontFamily:"'DM Mono',monospace",fontSize:".6rem",padding:"1px 5px",borderRadius:3,background:S?"rgba(0,0,0,.05)":"rgba(255,255,255,.08)",border:`1px solid ${C.bdr}`}}>Esc</kbd> para cerrar
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── THEMES MODAL */}
      {showSett&&(()=>{
        const S2  = C.dark===false;
        const TT  = THEMES[theme]||THEMES.discord;
        const acc = TT.accent||TT.C.acc;

        return(
          <div style={{position:"fixed",inset:0,zIndex:300,
            display:"flex",alignItems:"center",justifyContent:"center",
            padding:"20px 16px"}}
            onClick={()=>setShowSett(false)}>

            {/* Backdrop */}
            <div style={{position:"absolute",inset:0,
              background:S2?"rgba(0,0,10,.28)":"rgba(0,0,0,.75)",
              backdropFilter:"blur(32px)",WebkitBackdropFilter:"blur(32px)"}}/>

            {/* Dialog */}
            <div className="modal-inner fu" onClick={e=>e.stopPropagation()} style={{
              position:"relative",
              width:"100%",maxWidth:520,
              height:"min(640px,92vh)",
              borderRadius:20,
              display:"flex",flexDirection:"column",
              overflow:"hidden",
              background:S2
                ?"rgba(248,249,251,.97)"
                :"rgba(22,23,27,.97)",
              border:`1px solid ${S2?"rgba(0,0,0,.09)":"rgba(255,255,255,.07)"}`,
              boxShadow:S2
                ?"0 24px 60px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04)"
                :"0 24px 60px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.04)"}}>

              {/* ── HEADER */}
              <div style={{flexShrink:0,
                padding:"16px 18px 12px",
                borderBottom:`1px solid ${S2?"rgba(0,0,0,.07)":"rgba(255,255,255,.06)"}`,
                display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  {/* Accent dot */}
                  <div style={{
                    width:8,height:8,borderRadius:"50%",
                    background:acc,
                    boxShadow:`0 0 10px ${acc}99,0 0 4px ${acc}`}}/>
                  <div>
                    <h2 style={{fontWeight:800,fontSize:"1rem",letterSpacing:"-.02em",
                      color:C.tm,lineHeight:1,fontFamily:"'DM Sans',sans-serif"}}>Apariencia</h2>
                    <p style={{fontSize:".6rem",color:C.td,marginTop:2,fontFamily:"'DM Sans',sans-serif"}}>
                      {TT.name} activo · {Object.keys(THEMES).length} temas
                    </p>
                  </div>
                </div>
                <button onClick={()=>setShowSett(false)} style={{
                  width:28,height:28,borderRadius:8,border:"none",cursor:"pointer",
                  background:S2?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)",
                  color:C.td,display:"flex",alignItems:"center",justifyContent:"center",
                  transition:"background .12s"}}
                  onMouseEnter={e=>e.currentTarget.style.background=S2?"rgba(0,0,0,.1)":"rgba(255,255,255,.12)"}
                  onMouseLeave={e=>e.currentTarget.style.background=S2?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)"}>
                  <X size={13}/>
                </button>
              </div>

              {/* ── ACTIVE THEME STRIP */}
              <div style={{flexShrink:0,margin:"12px 14px 0",
                borderRadius:13,overflow:"hidden",position:"relative",height:64}}>
                {/* Gradient fill */}
                <div style={{position:"absolute",inset:0,background:TT.prev}}/>
                {/* Dark veil left */}
                <div style={{position:"absolute",inset:0,
                  background:"linear-gradient(90deg,rgba(0,0,0,.52) 0%,rgba(0,0,0,.1) 50%,transparent 100%)"}}/>
                {/* Top edge highlight */}
                <div style={{position:"absolute",top:0,left:0,right:0,height:1,
                  background:"rgba(255,255,255,.18)",pointerEvents:"none"}}/>
                {/* Content */}
                <div style={{position:"absolute",inset:0,
                  display:"flex",alignItems:"center",padding:"0 14px",gap:10}}>
                  <div style={{flex:1}}>
                    <p style={{fontSize:".5rem",fontWeight:700,textTransform:"uppercase",
                      letterSpacing:".14em",color:"rgba(255,255,255,.45)",marginBottom:3,
                      fontFamily:"'DM Sans',sans-serif"}}>Activo ahora</p>
                    <p style={{fontSize:".95rem",fontWeight:900,color:"#fff",
                      letterSpacing:"-.02em",lineHeight:1,fontFamily:"'DM Sans',sans-serif"}}>
                      {TT.name}
                    </p>
                  </div>
                  <p style={{fontSize:".65rem",color:"rgba(255,255,255,.45)",
                    fontFamily:"'DM Sans',sans-serif",textAlign:"right",maxWidth:130,lineHeight:1.4}}>
                    {TT.desc}
                  </p>
                </div>
              </div>

              {/* ── SCROLLABLE GRID */}
              <div className="hs" style={{flex:1,overflowY:"auto",padding:"14px 14px 20px"}}>
                {[
                  {label:"🌙 Oscuros", dark:true},
                  {label:"☀️ Claros",  dark:false},
                ].map(({label,dark})=>{
                  const group = Object.entries(THEMES).filter(([,t])=>(t.C.dark!==false)===dark);
                  if(!group.length)return null;
                  return(
                    <div key={label} style={{marginBottom:dark?18:0}}>
                      {/* Section label */}
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                        <span style={{fontSize:".55rem",fontWeight:800,textTransform:"uppercase",
                          letterSpacing:".14em",color:C.td,fontFamily:"'DM Sans',sans-serif"}}>
                          {label}
                        </span>
                        <div style={{flex:1,height:"1px",
                          background:S2?"rgba(0,0,0,.07)":"rgba(255,255,255,.06)"}}/>
                        <span style={{fontSize:".55rem",fontWeight:700,color:C.td,
                          fontFamily:"'DM Sans',sans-serif"}}>
                          {group.length}
                        </span>
                      </div>

                      {/* 3-col grid */}
                      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                        {group.map(([k,t])=>{
                          const active = theme===k;
                          const ta = t.accent||t.C.acc;
                          const isLight = t.C.dark===false;
                          return(
                            <button key={k} onClick={()=>{setTheme(k);toast(`Tema ${t.name} activado`,"success");}}
                              style={{
                                padding:0,border:"none",cursor:"pointer",
                                borderRadius:14,overflow:"hidden",
                                background:"transparent",outline:"none",
                                transition:"transform .2s cubic-bezier(.16,1,.3,1),opacity .2s",
                                transform:active?"scale(1)":"scale(.98)",
                                opacity:active?1:.78}}>

                              {/* ── Preview gradient — full bleed */}
                              <div style={{
                                height:68,
                                background:t.prev,
                                position:"relative",overflow:"hidden"}}>

                                {/* Subtle top shimmer */}
                                <div style={{
                                  position:"absolute",top:0,left:0,right:0,height:"30%",
                                  background:"linear-gradient(180deg,rgba(255,255,255,.12) 0%,transparent 100%)",
                                  pointerEvents:"none"}}/>

                                {/* Bottom fade into label */}
                                <div style={{
                                  position:"absolute",bottom:0,left:0,right:0,height:"50%",
                                  background:isLight
                                    ?"linear-gradient(0deg,rgba(255,255,255,.88) 0%,transparent 100%)"
                                    :"linear-gradient(0deg,rgba(10,10,14,.82) 0%,transparent 100%)",
                                  pointerEvents:"none"}}/>

                                {/* Active ring */}
                                {active&&(
                                  <div style={{
                                    position:"absolute",inset:0,
                                    border:`2px solid ${ta}`,
                                    borderRadius:14,
                                    boxShadow:`inset 0 0 0 1px ${ta}44`,
                                    pointerEvents:"none"}}/>
                                )}

                                {/* Active check */}
                                {active&&(
                                  <div style={{
                                    position:"absolute",top:7,right:7,
                                    width:18,height:18,borderRadius:"50%",
                                    background:ta,
                                    display:"flex",alignItems:"center",justifyContent:"center",
                                    boxShadow:`0 0 10px ${ta}cc`,
                                    animation:"sp .28s cubic-bezier(.16,1,.3,1)"}}>
                                    <Check size={9} style={{color:t.C.atext||"#fff"}}/>
                                  </div>
                                )}
                              </div>

                              {/* ── Label — merges with gradient via bottom-fade */}
                              <div style={{
                                padding:"6px 9px 9px",
                                background:isLight
                                  ?"rgba(255,255,255,.95)"
                                  :"rgba(15,15,20,.96)",
                                borderTop:`1px solid ${active
                                  ?ta+"44"
                                  :isLight?"rgba(0,0,0,.06)":"rgba(255,255,255,.05)"}`,
                                transition:"border-color .2s"}}>

                                <div style={{
                                  display:"flex",alignItems:"center",
                                  justifyContent:"space-between",marginBottom:2}}>
                                  <span style={{
                                    fontWeight:800,fontSize:".73rem",lineHeight:1,
                                    color:isLight?"#1e2024":"#e2e4e8",
                                    fontFamily:"'DM Sans',sans-serif"}}>
                                    {t.name}
                                  </span>
                                  {/* Accent dot */}
                                  <div style={{
                                    width:5,height:5,borderRadius:"50%",flexShrink:0,
                                    background:ta,
                                    boxShadow:`0 0 ${active?"8":"4"}px ${ta}${active?"cc":"66"}`}}/>
                                </div>

                                <p style={{
                                  fontSize:".54rem",lineHeight:1.35,
                                  color:isLight?"#747f8d":"#5e6370",
                                  fontFamily:"'DM Sans',sans-serif",
                                  overflow:"hidden",
                                  display:"-webkit-box",
                                  WebkitLineClamp:2,
                                  WebkitBoxOrient:"vertical"}}>
                                  {t.desc}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── SCHEDULE EDITOR MODAL */}
      {showSched&&(
        <div style={{position:"fixed",inset:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{position:"absolute",inset:0,background:C.dark===false?"rgba(80,80,100,.3)":"rgba(0,0,0,.9)",backdropFilter:"blur(24px)"}} onClick={()=>setShowSched(false)}/>
          <div className="g fu modal-inner" style={{position:"relative",width:"100%",maxWidth:520,borderRadius:26,display:"flex",flexDirection:"column",maxHeight:"88vh",boxShadow:"0 40px 100px rgba(0,0,0,.7)"}}>
            <div style={{padding:"22px 22px 16px",borderBottom:`1px solid ${C.bdr}`,flexShrink:0}}>
              <button onClick={()=>setShowSched(false)} style={{position:"absolute",top:14,right:14,background:"rgba(255,255,255,.06)",border:"none",borderRadius:"50%",width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:C.td}}><X size={13}/></button>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:40,height:40,borderRadius:13,background:"linear-gradient(135deg,#06b6d4,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center"}}><CalendarDays size={18} style={{color:"#fff"}}/></div>
                <div><h2 style={{fontWeight:900,fontSize:"1.25rem",letterSpacing:"-.02em"}}>Editor de Horario</h2><p style={{fontSize:".75rem",color:C.td}}>{sched.length} materias</p></div>
              </div>
            </div>
            <div className="hs" style={{flex:1,overflowY:"auto",padding:18}}>
              <div style={{background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.03)",borderRadius:13,padding:15,border:`1px solid ${C.bdr}`,marginBottom:14}}>
                <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".1em",color:C.td,marginBottom:11}}>Agregar Materia</p>
                <div className="sched-form-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
                  <div style={{gridColumn:"span 2",display:"flex",flexDirection:"column",gap:6}}>
                    <input className="inp" placeholder="Nombre de la materia *" value={nCls.name} onChange={e=>setNCls({...nCls,name:e.target.value})}/>
                    {/* Color palette picker */}
                    <div>
                      <p style={{fontSize:".52rem",fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",color:C.td,marginBottom:5}}>Color de la materia</p>
                      <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                        {Object.entries(SUBJ_COLORS).map(([k,sc])=>(
                          <div key={k} onClick={()=>setNCls(p=>({...p,sid:k}))}
                            style={{width:22,height:22,borderRadius:6,background:sc.solid,cursor:"pointer",
                              border:nCls.sid===k?"2px solid #fff":"2px solid transparent",
                              boxShadow:nCls.sid===k?`0 0 8px ${sc.solid}`:"",
                              transform:nCls.sid===k?"scale(1.2)":"scale(1)",transition:"all .15s"}}/>
                        ))}
                      </div>
                    </div>
                  </div>
                  <input className="inp" placeholder="Profesor" value={nCls.prof} onChange={e=>setNCls({...nCls,prof:e.target.value})}/>
                  <input className="inp" placeholder="Edificio *" value={nCls.bldg} onChange={e=>setNCls({...nCls,bldg:e.target.value})}/>
                  <input className="inp" placeholder="Salón" value={nCls.room} onChange={e=>setNCls({...nCls,room:e.target.value})}/>
                  <input className="inp" placeholder="Grupo" value={nCls.grp} onChange={e=>setNCls({...nCls,grp:e.target.value})}/>
                  <select className="inp sel" value={nCls.day} onChange={e=>setNCls({...nCls,day:e.target.value})}>
                    {SDAYS.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                  <div style={{display:"flex",gap:6}}>
                    <input type="number" className="inp" placeholder="De" min="7" max="22" value={nCls.s} onChange={e=>setNCls({...nCls,s:e.target.value})} style={{flex:1}}/>
                    <input type="number" className="inp" placeholder="A" min="8" max="23" value={nCls.e} onChange={e=>setNCls({...nCls,e:e.target.value})} style={{flex:1}}/>
                  </div>
                </div>
                <button onClick={addCls} className="acc-bg" style={{width:"100%",marginTop:9,padding:"9px",borderRadius:9,border:"none",fontWeight:700,fontSize:".8rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}><Plus size={13}/> Agregar</button>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:4}}>
                {[...sched].sort((a,b)=>SDAYS.indexOf(a.day)-SDAYS.indexOf(b.day)||a.s-b.s).map(c=>{
                  const sc=getSubjColor(c.sid);
                  return(
                    <div key={c.id} style={{display:"flex",alignItems:"center",padding:"8px 12px",borderRadius:10,background:C.dark===false?"rgba(0,0,0,.04)":"rgba(255,255,255,.03)",border:`1px solid ${C.bdr}`,gap:8}}
                      onMouseEnter={e=>{ const b=e.currentTarget.querySelector(".db");if(b)b.style.opacity="1"; }}
                      onMouseLeave={e=>{ const b=e.currentTarget.querySelector(".db");if(b)b.style.opacity="0"; }}>
                      <div style={{width:6,height:6,borderRadius:"50%",flexShrink:0,background:sc.solid}}/>
                      <div style={{flex:1,minWidth:0}}>
                        <p style={{fontSize:".8rem",fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</p>
                        <p style={{fontSize:".62rem",color:C.td,marginTop:1}}>{c.day} · {c.s}:00–{c.e}:00 · {fmtRoom(c.bldg,c.room)}</p>
                      </div>
                      <button className="db" onClick={()=>delCls(c.id)} style={{background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.2)",color:"#f87171",borderRadius:7,width:26,height:26,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",opacity:0,transition:"opacity .18s",flexShrink:0}}><Trash2 size={11}/></button>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{padding:"12px 18px",borderTop:`1px solid ${C.bdr}`,flexShrink:0}}>
              <button onClick={resetSem} style={{width:"100%",background:"rgba(153,27,27,.14)",border:"1px solid rgba(239,68,68,.18)",color:"#fca5a5",borderRadius:9,padding:"8px",fontSize:".76rem",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}><Eraser size={11}/> Nuevo Semestre — Borrar Todo</button>
            </div>
          </div>
        </div>
      )}

      {/* ── PROFILE MODAL ── */}
      {showProf&&(()=>{
        const ring    = getRingGrad(user?.ring||"pink");
        const S2      = C.dark===false;
        const surf    = S2?"#ffffff":C.panel;
        const bodyBg  = S2?"#f7f8fa":(C.elev||C.panel);
        const cBdr    = S2?"rgba(0,0,0,.08)":"rgba(255,255,255,.07)";
        const cBg     = S2?"rgba(0,0,0,.035)":"rgba(255,255,255,.04)";

        // academic calcs
        const doneCount  = tasks.filter(t=>t.done).length;
        const overdue    = tasks.filter(t=>!t.done&&t.due&&new Date(t.due+"T23:59")<new Date()).length;
        const totalTasks = tasks.length;
        const gpaAll     = uSubjIds.map(sid=>avgG(getDet(sid).grades)).filter(v=>v!==null);
        const globalGpa  = gpaAll.length?(+(gpaAll.reduce((a,b)=>a+b,0)/gpaAll.length).toFixed(1)):null;
        const gpaCol     = globalGpa===null?C.td:globalGpa>=8?"#34d399":globalGpa>=6?"#fbbf24":"#f87171";
        const passing    = gpaAll.filter(v=>v>=6).length;

        // recent activity (last 5 completed)
        const recentDone = [...tasks].filter(t=>t.done&&t.doneAt).sort((a,b)=>b.doneAt-a.doneAt).slice(0,5);
        const upcoming   = tasks.filter(t=>t.type==="exam"&&!t.done&&t.due&&new Date(t.due+"T23:59")>=new Date())
                                 .sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,3);

        // prof tab state
        const pTab=profTab;
        const setPTab=setProfTab;

        return(
          <div style={{position:"fixed",inset:0,zIndex:300,
            display:"flex",alignItems:"center",justifyContent:"center",padding:"20px 16px"}}>
            <div style={{position:"absolute",inset:0,
              background:S2?"rgba(30,30,50,.45)":"rgba(0,0,0,.82)",
              backdropFilter:"blur(22px)"}}
              onClick={()=>setShowProf(false)}/>

            {/* Dialog */}
            <div className="modal-inner fu" style={{
              position:"relative",
              width:"100%",maxWidth:480,
              height:"min(700px,92vh)",
              borderRadius:22,
              display:"flex",flexDirection:"column",
              overflow:"hidden",
              background:surf,
              border:`1px solid ${C.bdr}`,
              boxShadow:S2
                ?"0 32px 80px rgba(0,0,0,.2),0 0 0 1px rgba(0,0,0,.05)"
                :"0 32px 80px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.04)"}}>

              {/* ─── HERO ─────────────────────────────── */}
              <div style={{
                flexShrink:0,height:120,position:"relative",overflow:"hidden",
                background:`linear-gradient(135deg,${ring.a}25,${ring.b}18)`}}>
                <div style={{position:"absolute",top:-20,left:"15%",width:200,height:200,
                  borderRadius:"50%",background:ring.a,opacity:.2,filter:"blur(55px)"}}/>
                <div style={{position:"absolute",top:-10,right:"10%",width:160,height:160,
                  borderRadius:"50%",background:ring.b,opacity:.18,filter:"blur(45px)"}}/>

                {/* Close */}
                <button onClick={()=>setShowProf(false)} style={{
                  position:"absolute",top:12,right:12,
                  width:30,height:30,borderRadius:9,
                  background:"rgba(0,0,0,.3)",backdropFilter:"blur(12px)",
                  border:"1px solid rgba(255,255,255,.12)",
                  color:"rgba(255,255,255,.8)",
                  display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                  <X size={13}/>
                </button>

                {/* Career + semester chips on hero */}
                <div style={{position:"absolute",bottom:14,left:16,display:"flex",gap:5}}>
                  <span style={{fontSize:".6rem",fontWeight:800,
                    background:"rgba(0,0,0,.35)",backdropFilter:"blur(8px)",
                    border:"1px solid rgba(255,255,255,.14)",
                    color:"rgba(255,255,255,.9)",padding:"3px 9px",borderRadius:999}}>
                    {user.career||"ISC"}
                  </span>
                  <span style={{fontSize:".6rem",fontWeight:700,
                    background:"rgba(0,0,0,.28)",backdropFilter:"blur(8px)",
                    border:"1px solid rgba(255,255,255,.1)",
                    color:"rgba(255,255,255,.7)",padding:"3px 9px",borderRadius:999}}>
                    {user.semester||"6"}° semestre
                  </span>
                  <span style={{fontSize:".6rem",fontWeight:800,
                    background:`${ring.a}55`,backdropFilter:"blur(8px)",
                    border:`1px solid ${ring.a}66`,
                    color:"#fff",padding:"3px 9px",borderRadius:999}}>
                    Online
                  </span>
                </div>

                {/* Avatar */}
                <div style={{position:"absolute",bottom:-34,left:"50%",transform:"translateX(-50%)"}}>
                  <div style={{position:"relative"}}>
                    <div style={{position:"absolute",inset:-3,borderRadius:"50%",
                      background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                      filter:"blur(4px)",opacity:.85}}/>
                    <div style={{position:"absolute",inset:-3,borderRadius:"50%",
                      background:`linear-gradient(135deg,${ring.a},${ring.b})`}}/>
                    <div style={{position:"relative",width:72,height:72,borderRadius:"50%",
                      background:surf,border:`3px solid ${surf}`,
                      overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {user?.avatar
                        ?<img src={user.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                        :<span style={{fontSize:"1.7rem",fontWeight:900,
                          background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                          {user?.name?.charAt(0).toUpperCase()}
                        </span>}
                    </div>
                    <button onClick={()=>fRef.current?.click()} style={{
                      position:"absolute",bottom:1,right:1,
                      width:20,height:20,borderRadius:"50%",
                      background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                      border:"none",cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center",
                      boxShadow:"0 2px 8px rgba(0,0,0,.5)"}}>
                      <Camera size={10} style={{color:"#fff"}}/>
                    </button>
                    <input type="file" ref={fRef} style={{display:"none"}} accept="image/*" onChange={uploadImg}/>
                  </div>
                </div>
              </div>

              {/* ─── NAME + IDENTITY ───────────────────── */}
              <div style={{
                flexShrink:0,
                paddingTop:42,paddingBottom:12,paddingLeft:20,paddingRight:20,
                textAlign:"center",
                background:surf,
                borderBottom:`1px solid ${C.bdr}`}}>
                <input value={user.name}
                  onChange={e=>setUser(p=>({...p,name:e.target.value}))}
                  onBlur={e=>{if(!e.target.value.trim())setUser(p=>({...p,name:"Compañero"}));}}
                  style={{
                    background:"none",border:"none",outline:"none",
                    fontWeight:900,fontSize:"1.2rem",letterSpacing:"-.02em",
                    color:C.tm,WebkitTextFillColor:C.tm,textAlign:"center",
                    fontFamily:"'DM Sans',sans-serif",width:"100%",lineHeight:1.2}}/>
                <p style={{fontSize:".7rem",color:C.td,marginTop:2,marginBottom:6}}>
                  {user.email}
                </p>
                <input value={user.bio||""}
                  onChange={e=>setUser(p=>({...p,bio:e.target.value}))}
                  placeholder="Añade una bio para tu perfil público…"
                  maxLength={80}
                  style={{
                    background:"none",border:"none",outline:"none",
                    fontSize:".74rem",color:C.td,WebkitTextFillColor:C.td,textAlign:"center",
                    fontFamily:"'DM Sans',sans-serif",width:"100%",
                    borderBottom:`1px dashed ${C.bdr}`,paddingBottom:4}}/>
              </div>

              {/* ─── TABS ──────────────────────────────── */}
              <div style={{
                flexShrink:0,display:"flex",
                background:surf,
                borderBottom:`1px solid ${C.bdr}`,
                padding:"0 4px"}}>
                {[
                  {id:"perfil",    l:"Perfil",    I:User},
                  {id:"academico", l:"Académico", I:GraduationCap},
                  {id:"actividad", l:"Actividad", I:Flame},
                ].map(t=>{
                  const a=pTab===t.id;
                  return(
                    <button key={t.id} onClick={()=>setPTab(t.id)} style={{
                      flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,
                      padding:"10px 8px",border:"none",
                      borderBottom:a?`2px solid ${C.acc}`:"2px solid transparent",
                      cursor:"pointer",background:"transparent",marginBottom:-1,
                      color:a?C.acc:C.td,
                      fontFamily:"'DM Sans',sans-serif",
                      fontSize:".68rem",fontWeight:a?800:600,
                      letterSpacing:".01em",
                      transition:"color .15s,border-color .15s"}}>
                      <t.I size={11} style={{opacity:a?1:.7}}/>{t.l}
                    </button>
                  );
                })}
              </div>

              {/* ─── BODY ──────────────────────────────── */}
              <div style={{flex:1,minHeight:0,position:"relative",background:bodyBg}}>

                {/* ════ TAB: PERFIL ════════════════════════ */}
                <div className="hs" style={{
                  position:"absolute",inset:0,overflowY:"auto",
                  padding:"14px 16px 24px",
                  display:pTab==="perfil"?"flex":"none",
                  flexDirection:"column",gap:12}}>

                  {/* Identity fields */}
                  <div style={{background:surf,borderRadius:14,overflow:"hidden",
                    border:`1px solid ${C.bdr}`}}>
                    <div style={{padding:"9px 14px 7px",borderBottom:`1px solid ${C.bdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <User size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Identidad</p>
                    </div>
                    <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                        <div>
                          <label style={{display:"block",fontSize:".55rem",fontWeight:800,
                            textTransform:"uppercase",letterSpacing:".08em",color:C.td,marginBottom:4}}>
                            Carrera
                          </label>
                          <select className="inp sel" value={user.career||"ISC"}
                            onChange={e=>setUser(p=>({...p,career:e.target.value}))}
                            style={{fontSize:".8rem",padding:".42rem .8rem"}}>
                            {CAREERS.map(c=><option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div>
                          <label style={{display:"block",fontSize:".55rem",fontWeight:800,
                            textTransform:"uppercase",letterSpacing:".08em",color:C.td,marginBottom:4}}>
                            Semestre
                          </label>
                          <select className="inp sel" value={user.semester||"6"}
                            onChange={e=>setUser(p=>({...p,semester:e.target.value}))}
                            style={{fontSize:".8rem",padding:".42rem .8rem"}}>
                            {[1,2,3,4,5,6,7,8,9,10].map(s=><option key={s} value={s}>{s}°</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick stats row — public preview */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
                    {[
                      {v:uSubjIds.length,      l:"Materias", c:C.acc},
                      {v:globalGpa||"—",        l:"GPA",      c:gpaCol},
                      {v:doneCount,             l:"Hechas",   c:"#34d399"},
                      {v:overdue>0?overdue:"✓", l:overdue>0?"Venc.":"Al día", c:overdue>0?"#f87171":"#34d399"},
                    ].map((s,i)=>(
                      <div key={i} style={{
                        background:`${s.c}0e`,border:`1px solid ${s.c}20`,
                        borderRadius:12,padding:"10px 6px",textAlign:"center"}}>
                        <p style={{fontSize:"1.1rem",fontWeight:900,color:s.c,lineHeight:1,marginBottom:3}}>
                          {s.v}
                        </p>
                        <p style={{fontSize:".5rem",fontWeight:800,textTransform:"uppercase",
                          letterSpacing:".08em",color:C.td}}>{s.l}</p>
                      </div>
                    ))}
                  </div>

                  {/* Ring / Aura picker */}
                  <div style={{background:surf,borderRadius:14,overflow:"hidden",
                    border:`1px solid ${C.bdr}`}}>
                    <div style={{padding:"9px 14px 7px",borderBottom:`1px solid ${C.bdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <Palette size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Aura de Perfil</p>
                      <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:5}}>
                        <div style={{width:7,height:7,borderRadius:"50%",
                          background:`linear-gradient(135deg,${ring.a},${ring.b})`,
                          boxShadow:`0 0 6px ${ring.a}66`}}/>
                        <span style={{fontSize:".58rem",fontWeight:700,color:ring.a,lineHeight:1}}>
                          Activa
                        </span>
                      </div>
                    </div>
                    <div style={{padding:"10px 14px 12px",display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
                      {RINGS.map((r,i)=>{
                        const active=user?.ring===r.tw||user?.ring===r.id;
                        return(
                          <button key={i} onClick={()=>setRing(r.tw)} style={{
                            width:30,height:30,borderRadius:"50%",cursor:"pointer",border:"none",
                            background:`linear-gradient(135deg,${r.a},${r.b})`,
                            outline:active?`3px solid ${r.a}`:"3px solid transparent",
                            outlineOffset:2,
                            transform:active?"scale(1.22)":"scale(1)",
                            boxShadow:active?`0 0 14px ${r.a}88`:"0 2px 6px rgba(0,0,0,.2)",
                            transition:"all .18s cubic-bezier(.16,1,.3,1)"}}/>
                        );
                      })}
                    </div>
                  </div>

                  {/* Overdue alert */}
                  {overdue>0&&(
                    <div style={{display:"flex",alignItems:"center",gap:9,
                      background:"rgba(248,113,113,.07)",
                      border:"1px solid rgba(248,113,113,.16)",
                      borderRadius:12,padding:"10px 13px"}}>
                      <AlertCircle size={13} style={{color:"#f87171",flexShrink:0}}/>
                      <p style={{fontSize:".74rem",color:C.dark===false?"#991b1b":"rgba(254,202,202,.9)"}}>
                        <strong style={{color:"#f87171"}}>{overdue}</strong> tarea{overdue!==1?"s":""} vencida{overdue!==1?"s":""}
                      </p>
                      <button onClick={()=>{setShowProf(false);setSect("tasks");setTF("overdue");}}
                        style={{marginLeft:"auto",fontSize:".6rem",fontWeight:800,color:"#f87171",
                          background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.2)",
                          borderRadius:7,padding:"3px 8px",cursor:"pointer",whiteSpace:"nowrap"}}>
                        Ver →
                      </button>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{display:"flex",gap:8,marginTop:2}}>
                    <button onClick={()=>{setShowProf(false);setSect("settings");}} style={{
                      flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                      padding:"10px",borderRadius:12,
                      background:cBg,border:`1px solid ${cBdr}`,
                      color:C.tm,fontWeight:700,fontSize:".75rem",cursor:"pointer",
                      fontFamily:"'DM Sans',sans-serif"}}>
                      <SlidersHorizontal size={12}/>Ajustes
                    </button>
                    <button onClick={()=>{setShowProf(false);setSect("social");}} style={{
                      flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                      padding:"10px",borderRadius:12,
                      background:`${C.acc}12`,border:`1px solid ${C.acc}28`,
                      color:C.acc,fontWeight:700,fontSize:".75rem",cursor:"pointer",
                      fontFamily:"'DM Sans',sans-serif"}}>
                      <Users size={12}/>Comunidad
                    </button>
                    <button onClick={logout} style={{
                      flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6,
                      padding:"10px",borderRadius:12,
                      background:"rgba(239,68,68,.07)",border:"1px solid rgba(239,68,68,.14)",
                      color:"#f87171",fontWeight:700,fontSize:".75rem",cursor:"pointer",
                      fontFamily:"'DM Sans',sans-serif"}}>
                      <LogOut size={12}/>Salir
                    </button>
                  </div>
                </div>

                {/* ════ TAB: ACADÉMICO ═════════════════════ */}
                <div className="hs" style={{
                  position:"absolute",inset:0,overflowY:"auto",
                  padding:"14px 16px 24px",
                  display:pTab==="academico"?"flex":"none",
                  flexDirection:"column",gap:12}}>

                  {/* GPA hero */}
                  <div style={{
                    borderRadius:14,padding:"18px 16px 14px",
                    background:surf,border:`1px solid ${C.bdr}`,
                    textAlign:"center",position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",inset:0,
                      background:`radial-gradient(ellipse 70% 60% at 50% 0%,${gpaCol}12,transparent)`,
                      pointerEvents:"none"}}/>
                    <p style={{fontSize:"3.2rem",fontWeight:900,letterSpacing:"-.04em",lineHeight:1,
                      color:globalGpa===null?C.td:gpaCol,marginBottom:2}}>
                      {globalGpa!==null?globalGpa:"—"}
                    </p>
                    <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",
                      letterSpacing:".12em",color:C.td,marginBottom:globalGpa!==null?10:0}}>
                      Promedio Global · {globalGpa!==null?(globalGpa>=8?"Destacado":globalGpa>=6?"Aprobado":"En Riesgo"):"Sin Califs."}
                    </p>
                    {globalGpa!==null&&(
                      <>
                      <div style={{maxWidth:140,margin:"0 auto 8px",height:4,
                        borderRadius:9999,background:S2?"rgba(0,0,0,.08)":"rgba(255,255,255,.08)",overflow:"hidden"}}>
                        <div style={{height:"100%",borderRadius:9999,
                          width:`${(globalGpa/10)*100}%`,background:gpaCol,
                          transition:"width .5s",boxShadow:`0 0 8px ${gpaCol}55`}}/>
                      </div>
                      <div style={{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap"}}>
                        <span style={{fontSize:".65rem",fontWeight:700,color:"#34d399"}}>✓ {passing} aprobadas</span>
                        {gpaAll.length-passing>0&&<span style={{fontSize:".65rem",fontWeight:700,color:"#f87171"}}>✗ {gpaAll.length-passing} en riesgo</span>}
                        <span style={{fontSize:".65rem",color:C.td}}>{uSubjIds.length-gpaAll.length} sin calificar</span>
                      </div>
                      </>
                    )}
                  </div>

                  {/* Per-subject GPA list */}
                  {uSubjIds.length>0&&(
                    <div style={{background:surf,borderRadius:14,overflow:"hidden",
                      border:`1px solid ${C.bdr}`}}>
                      <div style={{padding:"9px 14px 8px",borderBottom:`1px solid ${C.bdr}`,
                        display:"flex",alignItems:"center",gap:5}}>
                        <BarChart2 size={10} style={{color:C.td}}/>
                        <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                          letterSpacing:".1em",color:C.td}}>Por Materia</p>
                      </div>
                      <div style={{padding:"8px 12px 10px",display:"flex",flexDirection:"column",gap:8}}>
                        {[...uSubjIds].map(sid=>{
                          const det2=getDet(sid);
                          const av2=avgG(det2.grades);
                          const sc2=getSubjColor(sid);
                          const nm=sched.find(c=>c.sid===sid)?.name||sid;
                          const col2=av2===null?C.td:av2>=8?"#34d399":av2>=6?"#fbbf24":"#f87171";
                          const pct2=av2!==null?(av2/10)*100:0;
                          return(
                            <div key={sid}>
                              <div style={{display:"flex",justifyContent:"space-between",
                                alignItems:"baseline",marginBottom:4}}>
                                <div style={{display:"flex",alignItems:"center",gap:6,minWidth:0,flex:1}}>
                                  <div style={{width:6,height:6,borderRadius:"50%",
                                    background:sc2.solid,flexShrink:0}}/>
                                  <span style={{fontSize:".75rem",fontWeight:600,color:C.tm,
                                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                    {nm.split(" ").slice(0,3).join(" ")}
                                  </span>
                                  {det2.absences>=3&&(
                                    <span style={{fontSize:".52rem",fontWeight:800,color:"#f87171",
                                      background:"rgba(248,113,113,.1)",padding:"0 4px",borderRadius:4,flexShrink:0}}>
                                      ⚠ faltas
                                    </span>
                                  )}
                                </div>
                                <span style={{fontSize:".8rem",fontWeight:900,color:col2,
                                  marginLeft:8,flexShrink:0}}>{av2!==null?av2:"—"}</span>
                              </div>
                              <div style={{height:4,borderRadius:9999,overflow:"hidden",
                                background:S2?"rgba(0,0,0,.07)":"rgba(255,255,255,.07)"}}>
                                <div style={{height:"100%",borderRadius:9999,
                                  background:av2!==null?col2:cBdr,
                                  width:`${pct2}%`,transition:"width .5s",
                                  boxShadow:av2!==null?`0 0 6px ${col2}55`:"none"}}/>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Task completion card */}
                  <div style={{background:surf,borderRadius:14,overflow:"hidden",
                    border:`1px solid ${C.bdr}`}}>
                    <div style={{padding:"9px 14px 8px",borderBottom:`1px solid ${C.bdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <CheckSquare size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Tareas</p>
                      <span style={{marginLeft:"auto",fontSize:".65rem",fontWeight:900,color:C.acc}}>
                        {donePct}%
                      </span>
                    </div>
                    <div style={{padding:"12px 14px"}}>
                      <div style={{height:5,borderRadius:9999,overflow:"hidden",
                        background:S2?"rgba(0,0,0,.08)":"rgba(255,255,255,.08)",marginBottom:10}}>
                        <div style={{height:"100%",borderRadius:9999,
                          background:`linear-gradient(90deg,${ring.a},${ring.b})`,
                          width:`${donePct}%`,transition:"width .6s ease",
                          boxShadow:`0 0 8px ${ring.a}44`}}/>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,textAlign:"center"}}>
                        {[
                          {v:totalTasks,   l:"Total",      c:C.td},
                          {v:doneCount,    l:"Completadas",c:"#34d399"},
                          {v:overdue,      l:"Vencidas",   c:overdue>0?"#f87171":"#34d399"},
                        ].map((s,i)=>(
                          <div key={i}>
                            <p style={{fontSize:"1.3rem",fontWeight:900,color:s.c,lineHeight:1,marginBottom:2}}>
                              {s.v}
                            </p>
                            <p style={{fontSize:".52rem",fontWeight:700,textTransform:"uppercase",
                              letterSpacing:".07em",color:C.td}}>{s.l}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Absence warning per subject */}
                  {uSubjIds.some(sid=>getDet(sid).absences>=3)&&(
                    <div style={{background:"rgba(239,68,68,.05)",border:"1px solid rgba(239,68,68,.15)",
                      borderRadius:12,padding:"11px 14px"}}>
                      <p style={{fontSize:".58rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:"#f87171",marginBottom:7,
                        display:"flex",alignItems:"center",gap:4}}>
                        <AlertCircle size={10}/>Materias en Riesgo por Faltas
                      </p>
                      <div style={{display:"flex",flexDirection:"column",gap:4}}>
                        {uSubjIds.filter(sid=>getDet(sid).absences>=3).map(sid=>{
                          const nm=sched.find(c=>c.sid===sid)?.name||sid;
                          const abs=getDet(sid).absences;
                          return(
                            <div key={sid} style={{display:"flex",justifyContent:"space-between",
                              alignItems:"center"}}>
                              <span style={{fontSize:".75rem",fontWeight:600,color:C.tm}}>{nm}</span>
                              <span style={{fontSize:".65rem",fontWeight:800,color:"#f87171",
                                background:"rgba(248,113,113,.1)",padding:"1px 7px",borderRadius:999}}>
                                {abs} faltas
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {uSubjIds.length===0&&(
                    <div style={{textAlign:"center",padding:"32px 0"}}>
                      <GraduationCap size={28} style={{color:C.td,margin:"0 auto 8px",display:"block"}}/>
                      <p style={{fontSize:".82rem",fontWeight:600,color:C.tm}}>Sin materias registradas</p>
                      <p style={{fontSize:".72rem",color:C.td,marginTop:3}}>Agrega desde el editor de horario.</p>
                    </div>
                  )}
                </div>

                {/* ════ TAB: ACTIVIDAD ═════════════════════ */}
                <div className="hs" style={{
                  position:"absolute",inset:0,overflowY:"auto",
                  padding:"14px 16px 24px",
                  display:pTab==="actividad"?"flex":"none",
                  flexDirection:"column",gap:12}}>

                  {/* Upcoming exams */}
                  {upcoming.length>0&&(
                    <div style={{background:surf,borderRadius:14,overflow:"hidden",
                      border:`1px solid ${C.bdr}`}}>
                      <div style={{padding:"9px 14px 8px",borderBottom:`1px solid ${C.bdr}`,
                        display:"flex",alignItems:"center",gap:5}}>
                        <GraduationCap size={10} style={{color:C.td}}/>
                        <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                          letterSpacing:".1em",color:C.td}}>Próximos Exámenes</p>
                      </div>
                      <div style={{padding:"8px 12px 10px",display:"flex",flexDirection:"column",gap:6}}>
                        {upcoming.map(t=>{
                          const diff=Math.ceil((new Date(t.due+"T23:59")-new Date())/86400000);
                          const col=diff<=1?"#f87171":diff<=3?"#fbbf24":C.acc;
                          const cls=sched.find(x=>x.sid===t.sid);
                          return(
                            <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,
                              padding:"9px 11px",borderRadius:10,
                              background:cBg,border:`1px solid ${cBdr}`}}>
                              <div style={{flexShrink:0,textAlign:"center",
                                minWidth:34,background:`${col}12`,
                                border:`1px solid ${col}22`,borderRadius:8,padding:"4px 6px"}}>
                                <p style={{fontSize:".85rem",fontWeight:900,color:col,lineHeight:1}}>{diff}</p>
                                <p style={{fontSize:".44rem",fontWeight:700,color:col,
                                  textTransform:"uppercase",letterSpacing:".06em"}}>días</p>
                              </div>
                              <div style={{flex:1,minWidth:0}}>
                                <p style={{fontSize:".8rem",fontWeight:600,color:C.tm,
                                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                  {t.text}
                                </p>
                                <p style={{fontSize:".62rem",color:C.td,marginTop:1}}>
                                  {cls?.name?.split(" ").slice(0,2).join(" ")||t.sid}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Recent completed */}
                  <div style={{background:surf,borderRadius:14,overflow:"hidden",
                    border:`1px solid ${C.bdr}`}}>
                    <div style={{padding:"9px 14px 8px",borderBottom:`1px solid ${C.bdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <CheckCircle size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Completadas Recientemente</p>
                      <span style={{marginLeft:"auto",fontSize:".56rem",fontWeight:700,
                        color:C.td,background:cBg,border:`1px solid ${cBdr}`,
                        padding:"1px 6px",borderRadius:999}}>
                        {doneCount} total
                      </span>
                    </div>
                    {recentDone.length>0?(
                      <div style={{padding:"8px 12px 10px",display:"flex",flexDirection:"column",gap:4}}>
                        {recentDone.map(t=>{
                          const cls=sched.find(x=>x.sid===t.sid);
                          const sc3=getSubjColor(t.sid);
                          const ago=t.doneAt?(()=>{
                            const diff=Math.floor((Date.now()-t.doneAt)/60000);
                            if(diff<60)return`hace ${diff}m`;
                            if(diff<1440)return`hace ${Math.floor(diff/60)}h`;
                            return`hace ${Math.floor(diff/1440)}d`;
                          })():"—";
                          return(
                            <div key={t.id} style={{display:"flex",alignItems:"center",gap:9,
                              padding:"8px 10px",borderRadius:9,
                              background:cBg,border:`1px solid ${cBdr}`,opacity:.88}}>
                              <div style={{width:18,height:18,borderRadius:5,flexShrink:0,
                                background:"rgba(52,211,153,.15)",
                                display:"flex",alignItems:"center",justifyContent:"center"}}>
                                <CheckCircle size={11} style={{color:"#34d399"}}/>
                              </div>
                              <div style={{flex:1,minWidth:0}}>
                                <p style={{fontSize:".78rem",fontWeight:500,color:C.tm,
                                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",
                                  textDecoration:"line-through",opacity:.7}}>
                                  {t.text}
                                </p>
                              </div>
                              <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
                                <div style={{width:5,height:5,borderRadius:"50%",background:sc3.solid}}/>
                                <span style={{fontSize:".58rem",color:C.td}}>{ago}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ):(
                      <div style={{padding:"24px 14px",textAlign:"center"}}>
                        <CheckCircle size={22} style={{color:C.td,margin:"0 auto 7px",display:"block"}}/>
                        <p style={{fontSize:".78rem",color:C.td}}>Aún no hay tareas completadas.</p>
                      </div>
                    )}
                  </div>

                  {/* Semestre progress full */}
                  <div style={{background:surf,borderRadius:14,overflow:"hidden",
                    border:`1px solid ${C.bdr}`}}>
                    <div style={{padding:"9px 14px 8px",borderBottom:`1px solid ${C.bdr}`,
                      display:"flex",alignItems:"center",gap:5}}>
                      <BookOpen size={10} style={{color:C.td}}/>
                      <p style={{fontSize:".57rem",fontWeight:800,textTransform:"uppercase",
                        letterSpacing:".1em",color:C.td}}>Progreso del Semestre</p>
                    </div>
                    <div style={{padding:"12px 14px 14px"}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                        <span style={{fontSize:".75rem",fontWeight:600,color:C.tm}}>
                          {doneCount} de {totalTasks} tareas
                        </span>
                        <span style={{fontSize:".75rem",fontWeight:900,
                          background:`linear-gradient(90deg,${ring.a},${ring.b})`,
                          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                          {donePct}%
                        </span>
                      </div>
                      <div style={{height:6,borderRadius:9999,overflow:"hidden",
                        background:S2?"rgba(0,0,0,.08)":"rgba(255,255,255,.08)"}}>
                        <div style={{height:"100%",borderRadius:9999,
                          background:`linear-gradient(90deg,${ring.a},${ring.b})`,
                          width:`${donePct}%`,transition:"width .8s ease",
                          boxShadow:`0 0 8px ${ring.a}44`}}/>
                      </div>
                      {totalTasks===0&&(
                        <p style={{fontSize:".65rem",color:C.td,marginTop:6,textAlign:"center"}}>
                          Agrega tareas para ver tu progreso.
                        </p>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        );
      })()}

      </div>
    </div>
  );
}
