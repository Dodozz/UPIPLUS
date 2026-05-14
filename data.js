// horario — schedule + subject + mock data (lifted/condensed from upiicsa-pro.jsx)

const SUBJECTS = {
  bases:        { name: "Diseño de Bases de Datos",        short: "Bases",          color: "#7c3aed", prof: "Martínez Vázquez Gustavo",     code: "BDD" },
  metodologia:  { name: "Metodología de la Investigación", short: "Metodología",    color: "#0ea5e9", prof: "Del Castillo Neumann Enrique", code: "MET" },
  conta:        { name: "Contabilidad y Costos",           short: "Contabilidad",   color: "#f59e0b", prof: "Gonsen Huerta Ricardo",        code: "CON" },
  comunicaciones:{ name: "Comunicación de Datos",           short: "Comunicaciones", color: "#10b981", prof: "Chávez Pérez José Luis",       code: "COM" },
  modelos:      { name: "Modelos Determinísticos",         short: "Modelos",        color: "#ef4444", prof: "Escamilla García Pablo",       code: "MOD" },
  estadistica:  { name: "Estadística",                     short: "Estadística",    color: "#e879f9", prof: "Aguilar Pérez Enrique",        code: "EST" },
  probabilidad: { name: "Probabilidad",                    short: "Probabilidad",   color: "#6366f1", prof: "Ramírez Barbosa Erika",        code: "PRO" },
  teoria:       { name: "Teoría de Comp. y Compiladores",  short: "Compiladores",   color: "#84cc16", prof: "Mortera Zenteno Carlos",       code: "TCC" },
  construccion: { name: "Construcción de Software",        short: "Construcción",   color: "#f97316", prof: "Cruz Martínez Ramón",          code: "CSW" },
};

const SCHED = [
  { id:"x1", sid:"bases",          day:"Lun", s:11, e:13, room:"215",         bldg:"CI", grp:"4CM43" },
  { id:"l1", sid:"metodologia",    day:"Lun", s:13, e:14, room:"3",           bldg:"CB", grp:"2CM21" },
  { id:"l2", sid:"conta",          day:"Lun", s:17, e:18, room:"304",         bldg:"CS", grp:"4CV40" },
  { id:"l3", sid:"comunicaciones", day:"Lun", s:18, e:20, room:"Sala Redes",  bldg:"CI", grp:"4CV41" },
  { id:"m1", sid:"modelos",        day:"Mar", s:14, e:16, room:"306",         bldg:"CI", grp:"4CV40" },
  { id:"m2", sid:"estadistica",    day:"Mar", s:18, e:20, room:"111",         bldg:"CB", grp:"4CV40" },
  { id:"m3", sid:"probabilidad",   day:"Mar", s:20, e:22, room:"304",         bldg:"CB", grp:"3TV30" },
  { id:"x2", sid:"modelos",        day:"Mié", s:14, e:16, room:"306",         bldg:"CI", grp:"4CV40" },
  { id:"x3", sid:"teoria",         day:"Mié", s:16, e:18, room:"201",         bldg:"CI", grp:"4CV41" },
  { id:"x4", sid:"construccion",   day:"Mié", s:20, e:21, room:"Sala SUN",    bldg:"CI", grp:"4CV40" },
  { id:"j1", sid:"conta",          day:"Jue", s:16, e:18, room:"304",         bldg:"CS", grp:"4CV40" },
  { id:"j2", sid:"comunicaciones", day:"Jue", s:18, e:20, room:"Sala Prog.",  bldg:"CI", grp:"4CV41" },
  { id:"j3", sid:"construccion",   day:"Jue", s:20, e:22, room:"115-A",       bldg:"CI", grp:"4CV40" },
  { id:"v1", sid:"bases",          day:"Vie", s:11, e:13, room:"Sala Pon.",   bldg:"CI", grp:"4CM43" },
  { id:"v2", sid:"metodologia",    day:"Vie", s:13, e:15, room:"2",           bldg:"CB", grp:"2CM21" },
  { id:"v3", sid:"teoria",         day:"Vie", s:16, e:18, room:"307",         bldg:"CI", grp:"4CV41" },
  { id:"v4", sid:"estadistica",    day:"Vie", s:18, e:20, room:"104",         bldg:"CB", grp:"4CV40" },
  { id:"v5", sid:"probabilidad",   day:"Vie", s:20, e:22, room:"308",         bldg:"CB", grp:"3TV30" },
];

const DAYS = ["Lun","Mar","Mié","Jue","Vie"];
const DAYS_FULL = ["Lunes","Martes","Miércoles","Jueves","Viernes"];

// Synthetic grades / attendance / pending tasks per subject
const SUBJECT_STATE = {
  bases:         { p1:"8.5", p2:"7.4", p3:"",    absences:1, pending:3, nextEval:{ type:"Parcial 3", date:"Lun 25 May", in:"11d" } },
  metodologia:   { p1:"9.0", p2:"8.0", p3:"",    absences:0, pending:1, nextEval:{ type:"Entrega",   date:"Vie 16 May", in:"2d"  } },
  conta:         { p1:"6.2", p2:"5.8", p3:"",    absences:3, pending:2, nextEval:{ type:"Parcial 3", date:"Jue 22 May", in:"8d"  } },
  comunicaciones:{ p1:"8.0", p2:"8.5", p3:"",    absences:1, pending:1, nextEval:{ type:"Práctica",  date:"Lun 18 May", in:"4d"  } },
  modelos:       { p1:"7.0", p2:"7.5", p3:"",    absences:2, pending:0, nextEval:{ type:"Parcial 3", date:"Mar 26 May", in:"12d" } },
  estadistica:   { p1:"5.5", p2:"6.0", p3:"",    absences:2, pending:2, nextEval:{ type:"Parcial 3", date:"Mar 26 May", in:"12d" } },
  probabilidad:  { p1:"9.2", p2:"8.8", p3:"",    absences:0, pending:0, nextEval:{ type:"Parcial 3", date:"Vie 29 May", in:"15d" } },
  teoria:        { p1:"7.8", p2:"7.2", p3:"",    absences:1, pending:1, nextEval:{ type:"Proyecto",  date:"Mié 20 May", in:"6d"  } },
  construccion:  { p1:"8.4", p2:"9.0", p3:"",    absences:0, pending:1, nextEval:{ type:"Sprint",    date:"Jue 22 May", in:"8d"  } },
};

// Notes (markdown)
const NOTES = [
  { id:"n1", title:"Normalización 3FN", sid:"bases", type:"resumen", pinned:true,
    body:"# Normalización 3FN\n\n## TL;DR\n> Una tabla está en 3FN si está en 2FN y **ningún atributo no-clave depende transitivamente** de la clave primaria.\n\n## Reglas rápidas\n1. Cumplir 1FN (atómicos)\n2. Cumplir 2FN (sin dependencias parciales)\n3. Romper dependencias transitivas\n\n## Ejemplo\n- `Alumno(matrícula, nombre, *carrera*, *director*)` → `director` depende de `carrera`, no de la PK.\n- Separar en `Carrera(id, director)` y FK desde Alumno.",
    updated: Date.now() - 1000*60*60*3 },
  { id:"n2", title:"Fórmulas — Estadística", sid:"estadistica", type:"formula", pinned:true,
    body:"# Fórmulas Estadística\n\n## Media\n`μ = (1/n) · Σxᵢ`\n\n## Varianza\n`σ² = (1/n) · Σ(xᵢ − μ)²`\n\n## Desv. estándar\n`σ = √σ²`\n\n## Coef. variación\n`CV = σ / μ`",
    updated: Date.now() - 1000*60*60*24 },
  { id:"n3", title:"Examen 3er parcial — checklist", sid:"conta", type:"examen", pinned:false,
    body:"# Examen Contabilidad — 3er parcial\n\n**Fecha:** Jue 22 May · 16:00\n\n## Temas\n- [x] Estado de resultados\n- [x] Balance general\n- [ ] Razones financieras\n- [ ] Costos ABC\n- [ ] Punto de equilibrio\n\n## Cosas que SIEMPRE me preguntan\n- Diferencia entre costo y gasto\n- Cálculo de margen de contribución",
    updated: Date.now() - 1000*60*60*8 },
  { id:"n4", title:"Apuntes 12 may — Compiladores", sid:"teoria", type:"apunte", pinned:false,
    body:"# Análisis léxico\n\n## Tokens\n- Identificadores, palabras reservadas, operadores, literales.\n- Se reconocen con **autómatas finitos**.\n\n## Lex / Flex\n- Genera el escáner a partir de expresiones regulares.\n- Cada regla: `patrón { acción }`.\n\n## Ejemplo\n```\n[0-9]+      { return NUM; }\n[a-zA-Z_]+  { return ID;  }\n```",
    updated: Date.now() - 1000*60*60*36 },
  { id:"n5", title:"Reunión equipo — Proyecto BDD", sid:"bases", type:"apunte", pinned:false,
    body:"# Reunión equipo — 11 may\n\n**Asistentes:** Bra, Este, Diego\n\n## Acuerdos\n- Entregar diagrama ER el viernes\n- Bra: backend (Express + pg)\n- Este: frontend\n- Diego: pruebas + seed\n\n## Pendientes\n- [ ] Diagrama ER (Bra)\n- [ ] Mockup UI (Este)\n- [ ] Script de seed (Diego)",
    updated: Date.now() - 1000*60*60*60 },
];

const STUDENT = {
  name: "Braulio Mendoza",
  handle: "@bramen",
  email: "bmendoza@ipn.mx",
  career: "ISC",
  semester: 6,
  group: "4CV40",
  gpa: 8.2,
  initials: "BM",
};

const FRIENDS = [
  { id:1, name:"Estephanie Torres", handle:"@este_t",    career:"ISC", sem:6, gpa:9.1, initials:"ET", color:"#ec4899", online:true,  shared:["bases","teoria","estadistica"] },
  { id:2, name:"Diego Fuentes",     handle:"@diegof",    career:"ISC", sem:6, gpa:7.8, initials:"DF", color:"#0ea5e9", online:true,  shared:["bases","construccion","conta"] },
  { id:3, name:"Ana Daniela Rojas", handle:"@anad",      career:"IIA", sem:4, gpa:7.4, initials:"AR", color:"#8b5cf6", online:false, shared:["modelos","probabilidad"] },
  { id:4, name:"Valeria Gutiérrez", handle:"@vale",      career:"LCD", sem:4, gpa:9.4, initials:"VG", color:"#10b981", online:true,  shared:["estadistica","probabilidad"] },
  { id:5, name:"Mariana López",     handle:"@mlopez",    career:"IIA", sem:6, gpa:8.3, initials:"ML", color:"#84cc16", online:true,  shared:["teoria","comunicaciones"] },
  { id:6, name:"Kevin Solano",      handle:"@kevs",      career:"ISC", sem:2, gpa:7.1, initials:"KS", color:"#f59e0b", online:false, shared:["modelos","estadistica"] },
];

// Buildings on the UPIICSA campus — approximate normalized positions.
// CI = Ciencias de la Ingeniería, CB = Ciencias Básicas, CS = Ciencias Sociales.
const BUILDINGS = [
  { id:"CI",  name:"Edificio de Ingeniería",     x:62, y:46, hue:"#1f6feb" },
  { id:"CB",  name:"Ciencias Básicas",           x:34, y:35, hue:"#10b981" },
  { id:"CS",  name:"Ciencias Sociales",          x:48, y:62, hue:"#f59e0b" },
  { id:"AC",  name:"Auditorio Central",          x:42, y:20, hue:"#a855f7" },
  { id:"BIB", name:"Biblioteca",                 x:72, y:30, hue:"#ec4899" },
  { id:"GIM", name:"Gimnasio",                   x:25, y:65, hue:"#6b7280" },
  { id:"CAF", name:"Cafetería",                  x:58, y:74, hue:"#f97316" },
];

// Helpers
const subj = (sid) => SUBJECTS[sid] || { name: sid, short: sid, color: "#888", prof: "—", code: "?" };
const fmtTime = (h) => {
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:00 ${ampm}`;
};
const avg = (s) => {
  const v = [s.p1, s.p2, s.p3].map(x => parseFloat(x)).filter(x => !isNaN(x));
  return v.length ? +(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2) : null;
};
// Needed grade on remaining partial(s) to pass with 6.0 average (sum 18).
const needed = (s) => {
  const a = parseFloat(s.p1)||0, b = parseFloat(s.p2)||0;
  if (s.p3) return null; // done
  const n = 18 - (a + b);
  if (n <= 0) return 0;
  if (n > 10) return -1;
  return +n.toFixed(1);
};

Object.assign(window, {
  SUBJECTS, SCHED, DAYS, DAYS_FULL, SUBJECT_STATE, NOTES, STUDENT, FRIENDS, BUILDINGS,
  subj, fmtTime, avg, needed,
});
