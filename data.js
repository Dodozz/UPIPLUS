// horario — schedule + subject + mock data (lifted/condensed from upiicsa-pro.jsx)

const SUBJECTS = {
  bases:        { name: "Diseño de Bases de Datos",        short: "Bases",          color: "#7c3aed", prof: "Martínez Vázquez Gustavo",     code: "BDD", profEmail: "gmartinezv@ipn.mx",     profOffice: "Ingeniería · 3er piso",  profHours: "Lun-Vie 9-11" },
  metodologia:  { name: "Metodología de la Investigación", short: "Metodología",    color: "#0ea5e9", prof: "Del Castillo Neumann Enrique", code: "MET", profEmail: "edelcastillo@ipn.mx",   profOffice: "Básicas · 2do piso",      profHours: "Mar-Jue 12-14" },
  conta:        { name: "Contabilidad y Costos",           short: "Contabilidad",   color: "#f59e0b", prof: "Gonsen Huerta Ricardo",        code: "CON", profEmail: "rgonsen@ipn.mx",        profOffice: "Sociales · 3er piso",     profHours: "Lun-Vie 15-17" },
  comunicaciones:{ name: "Comunicación de Datos",           short: "Comunicaciones", color: "#10b981", prof: "Chávez Pérez José Luis",       code: "COM", profEmail: "jlchavezp@ipn.mx",      profOffice: "Ingeniería · Cómputo",    profHours: "Lun-Mié 16-18" },
  modelos:      { name: "Modelos Determinísticos",         short: "Modelos",        color: "#ef4444", prof: "Escamilla García Pablo",       code: "MOD", profEmail: "pescamilla@ipn.mx",     profOffice: "Ingeniería · 2do piso",   profHours: "Mar-Jue 13-15" },
  estadistica:  { name: "Estadística",                     short: "Estadística",    color: "#e879f9", prof: "Aguilar Pérez Enrique",        code: "EST", profEmail: "eaguilarp@ipn.mx",      profOffice: "Básicas · 3er piso",      profHours: "Lun-Mié 16-18" },
  probabilidad: { name: "Probabilidad",                    short: "Probabilidad",   color: "#6366f1", prof: "Ramírez Barbosa Erika",        code: "PRO", profEmail: "eramirezb@ipn.mx",      profOffice: "Básicas · 3er piso",      profHours: "Mar-Vie 18-20" },
  teoria:       { name: "Teoría de Comp. y Compiladores",  short: "Compiladores",   color: "#84cc16", prof: "Mortera Zenteno Carlos",       code: "TCC", profEmail: "cmortera@ipn.mx",       profOffice: "Ingeniería · Sistemas",   profHours: "Mié-Vie 14-16" },
  construccion: { name: "Construcción de Software",        short: "Construcción",   color: "#f97316", prof: "Cruz Martínez Ramón",          code: "CSW", profEmail: "rcruzm@ipn.mx",         profOffice: "Ingeniería · UPIS",       profHours: "Lun-Jue 17-19" },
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

// Synthetic grades / attendance / pending tasks per subject.
// `evaluations[]` is the weighted breakdown — score 0..10, weight sums to 1.0 per subject.
const SUBJECT_STATE = {
  bases:         { p1:"8.5", p2:"7.4", p3:"",    absences:1, pending:3, nextEval:{ type:"Parcial 3", date:"Lun 25 May", in:"11d" },
    evaluations:[
      { id:"tareas",   label:"Tareas",       weight:0.20, score:9.0  },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:8.5  },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:7.4  },
      { id:"proyecto", label:"Proyecto ER",  weight:0.30, score:null },
    ]},
  metodologia:   { p1:"9.0", p2:"8.0", p3:"",    absences:0, pending:1, nextEval:{ type:"Entrega",   date:"Vie 16 May", in:"2d"  },
    evaluations:[
      { id:"part",     label:"Participación", weight:0.15, score:9.5 },
      { id:"p1",       label:"Parcial 1",     weight:0.25, score:9.0 },
      { id:"p2",       label:"Parcial 2",     weight:0.25, score:8.0 },
      { id:"protocolo",label:"Protocolo",     weight:0.35, score:null },
    ]},
  conta:         { p1:"6.2", p2:"5.8", p3:"",    absences:3, pending:2, nextEval:{ type:"Parcial 3", date:"Jue 22 May", in:"8d"  },
    evaluations:[
      { id:"tareas",   label:"Tareas",       weight:0.20, score:6.0 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:6.2 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:5.8 },
      { id:"caso",     label:"Caso final",   weight:0.30, score:null },
    ]},
  comunicaciones:{ p1:"8.0", p2:"8.5", p3:"",    absences:1, pending:1, nextEval:{ type:"Práctica",  date:"Lun 18 May", in:"4d"  },
    evaluations:[
      { id:"practicas",label:"Prácticas",    weight:0.30, score:8.8 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:8.0 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:8.5 },
      { id:"proyecto", label:"Proyecto red", weight:0.20, score:null },
    ]},
  modelos:       { p1:"7.0", p2:"7.5", p3:"",    absences:2, pending:0, nextEval:{ type:"Parcial 3", date:"Mar 26 May", in:"12d" },
    evaluations:[
      { id:"tareas",   label:"Ejercicios",   weight:0.25, score:7.6 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:7.0 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:7.5 },
      { id:"final",    label:"Final",        weight:0.25, score:null },
    ]},
  estadistica:   { p1:"5.5", p2:"6.0", p3:"",    absences:2, pending:2, nextEval:{ type:"Parcial 3", date:"Mar 26 May", in:"12d" },
    evaluations:[
      { id:"tareas",   label:"Tareas",       weight:0.20, score:5.8 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:5.5 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:6.0 },
      { id:"proyecto", label:"Proyecto",     weight:0.30, score:null },
    ]},
  probabilidad:  { p1:"9.2", p2:"8.8", p3:"",    absences:0, pending:0, nextEval:{ type:"Parcial 3", date:"Vie 29 May", in:"15d" },
    evaluations:[
      { id:"tareas",   label:"Tareas",       weight:0.20, score:9.5 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:9.2 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:8.8 },
      { id:"final",    label:"Final",        weight:0.30, score:null },
    ]},
  teoria:        { p1:"7.8", p2:"7.2", p3:"",    absences:1, pending:1, nextEval:{ type:"Proyecto",  date:"Mié 20 May", in:"6d"  },
    evaluations:[
      { id:"tareas",   label:"Tareas",       weight:0.20, score:7.5 },
      { id:"p1",       label:"Parcial 1",    weight:0.25, score:7.8 },
      { id:"p2",       label:"Parcial 2",    weight:0.25, score:7.2 },
      { id:"proyecto", label:"Compilador",   weight:0.30, score:null },
    ]},
  construccion:  { p1:"8.4", p2:"9.0", p3:"",    absences:0, pending:1, nextEval:{ type:"Sprint",    date:"Jue 22 May", in:"8d"  },
    evaluations:[
      { id:"s1",       label:"Sprint 1",     weight:0.25, score:8.4 },
      { id:"s2",       label:"Sprint 2",     weight:0.25, score:9.0 },
      { id:"s3",       label:"Sprint 3",     weight:0.25, score:null },
      { id:"demo",     label:"Demo final",   weight:0.25, score:null },
    ]},
};

// Attendance log per subject. UPIICSA: 3 faltas no justificadas = NA.
// status: "absent" | "late" | "justified" | "present" (default for unlogged = present).
const ATTENDANCE = {
  bases:         [{ date:"2026-04-21", status:"absent",    reason:"" }],
  metodologia:   [],
  conta:         [
    { date:"2026-03-31", status:"absent",    reason:"" },
    { date:"2026-04-14", status:"absent",    reason:"" },
    { date:"2026-05-05", status:"absent",    reason:"" },
  ],
  comunicaciones:[{ date:"2026-04-14", status:"absent",    reason:"" }],
  modelos:       [
    { date:"2026-03-31", status:"absent",    reason:"" },
    { date:"2026-04-28", status:"late",      reason:"Tráfico" },
    { date:"2026-05-05", status:"absent",    reason:"" },
  ],
  estadistica:   [
    { date:"2026-04-07", status:"absent",    reason:"" },
    { date:"2026-04-28", status:"absent",    reason:"" },
  ],
  probabilidad:  [],
  teoria:        [{ date:"2026-04-15", status:"justified", reason:"Convocatoria académica" }],
  construccion:  [],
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
  { id:1, name:"Estephanie Torres", handle:"@este_t",    career:"ISC", sem:6, gpa:9.1, initials:"ET", color:"#ec4899", online:true,  shared:["bases","teoria","estadistica"],
    bio:"Siempre en la biblio 📚", status:"Estudiando para parcial de Bases", lastSeen:Date.now()-1000*60*2,
    schedule:[{sid:"bases",day:"Lun",s:11,e:13},{sid:"teoria",day:"Mié",s:16,e:18},{sid:"estadistica",day:"Mar",s:18,e:20},{sid:"bases",day:"Vie",s:11,e:13},{sid:"teoria",day:"Vie",s:16,e:18},{sid:"estadistica",day:"Vie",s:18,e:20}] },
  { id:2, name:"Diego Fuentes",     handle:"@diegof",    career:"ISC", sem:6, gpa:7.8, initials:"DF", color:"#0ea5e9", online:true,  shared:["bases","construccion","conta"],
    bio:"Backend dev 💻 Node + PostgreSQL", status:"En clase de Construcción", lastSeen:Date.now()-1000*60*5,
    schedule:[{sid:"bases",day:"Lun",s:11,e:13},{sid:"conta",day:"Lun",s:17,e:18},{sid:"construccion",day:"Mié",s:20,e:21},{sid:"conta",day:"Jue",s:16,e:18},{sid:"construccion",day:"Jue",s:20,e:22},{sid:"bases",day:"Vie",s:11,e:13}] },
  { id:3, name:"Ana Daniela Rojas", handle:"@anad",      career:"IIA", sem:4, gpa:7.4, initials:"AR", color:"#8b5cf6", online:false, shared:["modelos","probabilidad"],
    bio:"Industrial en formación 🏭", status:"", lastSeen:Date.now()-1000*60*60*3,
    schedule:[{sid:"modelos",day:"Mar",s:14,e:16},{sid:"probabilidad",day:"Mar",s:20,e:22},{sid:"modelos",day:"Mié",s:14,e:16},{sid:"probabilidad",day:"Vie",s:20,e:22}] },
  { id:4, name:"Valeria Gutiérrez", handle:"@vale",      career:"LCD", sem:4, gpa:9.4, initials:"VG", color:"#10b981", online:true,  shared:["estadistica","probabilidad"],
    bio:"Data science + café ☕", status:"Disponible para estudiar", lastSeen:Date.now()-1000*60*1,
    schedule:[{sid:"estadistica",day:"Mar",s:18,e:20},{sid:"probabilidad",day:"Mar",s:20,e:22},{sid:"estadistica",day:"Vie",s:18,e:20},{sid:"probabilidad",day:"Vie",s:20,e:22}] },
  { id:5, name:"Mariana López",     handle:"@mlopez",    career:"IIA", sem:6, gpa:8.3, initials:"ML", color:"#84cc16", online:true,  shared:["teoria","comunicaciones"],
    bio:"UX / UI + Ing. Industrial", status:"Haciendo proyecto de compiladores", lastSeen:Date.now()-1000*60*15,
    schedule:[{sid:"teoria",day:"Mié",s:16,e:18},{sid:"comunicaciones",day:"Lun",s:18,e:20},{sid:"teoria",day:"Vie",s:16,e:18},{sid:"comunicaciones",day:"Jue",s:18,e:20}] },
  { id:6, name:"Kevin Solano",      handle:"@kevs",      career:"ISC", sem:2, gpa:7.1, initials:"KS", color:"#f59e0b", online:false, shared:["modelos","estadistica"],
    bio:"Apenas empezando esto 🫠", status:"", lastSeen:Date.now()-1000*60*60*8,
    schedule:[{sid:"modelos",day:"Mar",s:14,e:16},{sid:"estadistica",day:"Mar",s:18,e:20},{sid:"modelos",day:"Mié",s:14,e:16},{sid:"estadistica",day:"Vie",s:18,e:20}] },
  { id:7, name:"Roberto Hernández", handle:"@robhz",     career:"ISC", sem:6, gpa:8.0, initials:"RH", color:"#6366f1", online:false, shared:["bases","modelos","comunicaciones"],
    bio:"Redes + seguridad informática 🔐", status:"", lastSeen:Date.now()-1000*60*60*2,
    schedule:[{sid:"bases",day:"Lun",s:11,e:13},{sid:"modelos",day:"Mar",s:14,e:16},{sid:"comunicaciones",day:"Lun",s:18,e:20},{sid:"bases",day:"Vie",s:11,e:13},{sid:"modelos",day:"Mié",s:14,e:16},{sid:"comunicaciones",day:"Jue",s:18,e:20}] },
  { id:8, name:"Sofía Castillo",    handle:"@soficast",  career:"ISC", sem:6, gpa:8.7, initials:"SC", color:"#f43f5e", online:true,  shared:["bases","construccion","teoria"],
    bio:"Full-stack en progreso 🚀", status:"Preparando sprint de Construcción", lastSeen:Date.now()-1000*60*8,
    schedule:[{sid:"bases",day:"Lun",s:11,e:13},{sid:"construccion",day:"Mié",s:20,e:21},{sid:"teoria",day:"Mié",s:16,e:18},{sid:"bases",day:"Vie",s:11,e:13},{sid:"construccion",day:"Jue",s:20,e:22},{sid:"teoria",day:"Vie",s:16,e:18}] },
  { id:9, name:"Carlos Méndez",     handle:"@carlosm",   career:"IIA", sem:6, gpa:7.6, initials:"CM", color:"#14b8a6", online:false, shared:["modelos","estadistica","probabilidad"],
    bio:"IO + Producción 📊", status:"", lastSeen:Date.now()-1000*60*60*5,
    schedule:[{sid:"modelos",day:"Mar",s:14,e:16},{sid:"estadistica",day:"Mar",s:18,e:20},{sid:"probabilidad",day:"Mar",s:20,e:22},{sid:"modelos",day:"Mié",s:14,e:16},{sid:"estadistica",day:"Vie",s:18,e:20},{sid:"probabilidad",day:"Vie",s:20,e:22}] },
  { id:10, name:"Daniela Vega",     handle:"@danivega",  career:"LCD", sem:4, gpa:9.0, initials:"DV", color:"#a855f7", online:true,  shared:["estadistica","probabilidad"],
    bio:"Ciencia de datos 📈 Python + R", status:"Resolviendo tarea de Proba", lastSeen:Date.now()-1000*60*3,
    schedule:[{sid:"estadistica",day:"Mar",s:18,e:20},{sid:"probabilidad",day:"Mar",s:20,e:22},{sid:"estadistica",day:"Vie",s:18,e:20},{sid:"probabilidad",day:"Vie",s:20,e:22}] },
];

const STUDY_GROUPS = [
  { id:"g1", name:"Equipo BDD Final", sid:"bases", color:"#7c3aed", members:[1,2,7,8],  leader:2, created:Date.now()-1000*60*60*24*14 },
  { id:"g2", name:"Estudio Estadística", sid:"estadistica", color:"#e879f9", members:[1,4,6,9,10], leader:4, created:Date.now()-1000*60*60*24*7 },
  { id:"g3", name:"Proyecto Compiladores", sid:"teoria", color:"#84cc16", members:[1,5,8],  leader:1, created:Date.now()-1000*60*60*24*3 },
  { id:"g4", name:"Repaso Modelos", sid:"modelos", color:"#ef4444", members:[3,6,7,9],  leader:7, created:Date.now()-1000*60*60*24*10 },
];

const CHAT_SEED = [
  { id:"m1", from:1, to:0, text:"¿Ya hiciste la tarea de Bases?", ts:Date.now()-1000*60*60*2 },
  { id:"m2", from:0, to:1, text:"Todavía no, ¿tú sí?", ts:Date.now()-1000*60*60*2+30000 },
  { id:"m3", from:1, to:0, text:"Sí, si quieres te paso mis notas de normalización", ts:Date.now()-1000*60*55 },
  { id:"m4", from:2, to:0, text:"Bro, ¿a qué hora es el sprint review mañana?", ts:Date.now()-1000*60*30 },
  { id:"m5", from:0, to:2, text:"A las 8pm, en el salón de siempre", ts:Date.now()-1000*60*28 },
  { id:"m6", from:4, to:0, text:"¿Estudiamos para el parcial de Proba el viernes?", ts:Date.now()-1000*60*10 },
  { id:"m7", from:8, to:0, text:"¡Ya subí el PR del proyecto! Revísalo cuando puedas 🚀", ts:Date.now()-1000*60*5 },
];

// Buildings on the UPIICSA campus.
// Pin positions are normalized from the official interactive induction map
// (1000 x 550 canvas). Floor plan image assets were rendered from the PDFs.
const BUILDINGS = [
  {
    id:"LL", slug:"ligeros", short:"Ligeros",
    name:"Edificio de Laboratorios Ligeros",
    category:"Laboratorios", x:30, y:13, hue:"#0ea5e9",
    access:"Franja norte del campus, sobre el corredor cercano a Calle Canela.",
    aliases:["laboratorios ligeros","fisica","quimica","sala modelo","sala de computo"],
    areas:["Laboratorio de Física","Laboratorio de Química","Sala de Cómputo","Sala Modelo","Almacén de Física","Almacén de Química"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/ligeros-1.png", highlights:["Laboratorios 1-6","Cubículos 1-6","Almacén de Física","Almacén de Química","Sanitarios"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/ligeros-2.png", highlights:["Laboratorios 7-12","Sala de Cómputo","Sala Modelo","Jefatura de Física","Jefatura de Química"] },
    ],
  },
  {
    id:"CB", slug:"basicas", short:"Básicas",
    name:"Edificio de Formación Básica",
    category:"Académico", x:28, y:28, hue:"#10b981",
    access:"Zona poniente-media; entrada directa desde el corredor central.",
    aliases:["basicas","formacion basica","matematicas","fisica","quimica","humanidades"],
    areas:["Jefatura de Formación Básica","Academia de Física","Academia de Química","Academia de Matemáticas","Academia de Humanidades y Ciencias Sociales","Coordinación de Electivas","Prefectura"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/basicas-1.png", highlights:["Salones 01-05","Academia de Humanidades y Ciencias Sociales","Jefatura de Formación Básica","Coordinación de Electivas","Prefectura"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/basicas-2.png", highlights:["Salones 101-112","Academia de Matemáticas","Sanitarios"] },
      { id:"p2", label:"Segundo piso", plan:"assets/maps/basicas-3.png", highlights:["Salones 201-213","Academia de Química","Jefatura"] },
      { id:"p3", label:"Tercer piso", plan:"assets/maps/basicas-4.png", highlights:["Salones 301-312","Academia de Física","Jefatura"] },
    ],
  },
  {
    id:"CS", slug:"sociales", short:"Sociales",
    name:"Edificio de Estudios Profesionales Genéricos",
    category:"Académico", x:60, y:14, hue:"#f59e0b",
    access:"Zona central-norte, entre Básicas y Gobierno.",
    aliases:["sociales","estudios profesionales genericos","administracion","derecho","finanzas","mercadotecnia"],
    areas:["Jefatura de Estudios Profesionales Genéricos","Academia de Administración","Academia de Derecho","Academia de Finanzas","Academia de Economía","Academia de Tecnología Informática","Academia de Mercadotecnia","Academia de Recursos Humanos","Red de Género","COSECOVI"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/sociales-1.png", highlights:["Centro de Copiado","Prefectura","Red de Género","Promoción institucional","Salones 1-20"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/sociales-2.png", highlights:["Salones 101-114","Academia de Mercadotecnia y Recursos Humanos","Academia de Derecho"] },
      { id:"p2", label:"Segundo piso", plan:"assets/maps/sociales-3.png", highlights:["Salones 201-210","Laboratorios de Cómputo 1 y 2","Academia de Administración","Tecnología Informática"] },
      { id:"p3", label:"Tercer piso", plan:"assets/maps/sociales-4.png", highlights:["Salones 301-321","Finanzas","Jefatura"] },
    ],
  },
  {
    id:"GOB", slug:"gobierno", short:"Gobierno",
    name:"Edificio de Gobierno",
    category:"Servicios", x:40, y:44, hue:"#64748b",
    access:"Patio central; referencia principal para trámites y servicios escolares.",
    aliases:["gobierno","gestion escolar","servicio medico","direccion","subdireccion","becas"],
    areas:["Gestión Escolar","Servicio Médico","Subdirección Administrativa","Subdirección de Servicios Educativos e Integración Social","Dirección","Subdirección Académica","Asesoría Jurídica","Orientación Educativa","Servicio Dental","Extensión y Apoyos Educativos"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/gobierno-1.png", highlights:["Gestión Escolar","Atención a la Salud","Subdirección Administrativa","Subdirección de Servicios Educativos e Integración Social"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/gobierno-2.png", highlights:["Dirección","Subdirección Académica","Farmacia","Servicio Dental","Orientación Educativa","Consultorios"] },
    ],
  },
  {
    id:"AC", slug:"culturales", short:"Culturales",
    name:"Edificio de Actividades Culturales",
    category:"Servicios", x:62, y:46, hue:"#a855f7",
    access:"Zona centro-oriente, frente al patio central.",
    aliases:["culturales","biblioteca","celex","cafeteria","auditorio","udi","robotica"],
    areas:["Biblioteca","CAE","Auditorio A Víctor Bravo Ahuja","Auditorio B Generalísimo Morelos","Cafetería","Centro de idiomas CELEX","Unidad de Informática UDI","Club de Robótica","Laboratorio de Redes","Campus Virtual"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/culturales-1.png", highlights:["Biblioteca","Centro de Apoyo para Estudiantes","Centro de Copiado","Auditorios A y B","Cafetería"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/culturales-2.png", highlights:["CELEX 1-12","UDI","Club de Robótica","Sala de Proyecciones","Laboratorio de Redes","Campus Virtual"] },
    ],
  },
  {
    id:"CI", slug:"ingenieria", short:"Ingeniería",
    name:"Edificio de Desarrollo Profesional Específico",
    category:"Académico", x:62, y:68, hue:"#1f6feb",
    access:"Zona sur-oriente; acceso desde Eje 4 Sur Avenida Té y pasillo de estacionamiento.",
    aliases:["ingenieria","desarrollo profesional especifico","informatica","industrial","computacion","produccion","sistemas de transporte"],
    areas:["Academias de Ciencias Básicas de la Ingeniería","Academia de Producción","Academia de Informática","Academia de Computación","Academia de Ingeniería Industrial","Investigación de Operaciones","Sistemas de Transporte","SEPI UPIICSA","Tutorías","Prácticas y Visitas Escolares","Laboratorios de Diseño"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/ingenieria-1.png", highlights:["SEPI UPIICSA","Tutorías","Titulación","Laboratorios de Diseño 1 y 2","Academia de Producción"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/ingenieria-2.png", highlights:["Salones 101-118","Academia de Informática","Academia de Ingeniería Industrial"] },
      { id:"p2", label:"Segundo piso", plan:"assets/maps/ingenieria-3.png", highlights:["Salones 201-218","Sistemas de Transporte","Ciencias Básicas de la Ingeniería","Laboratorio de Cómputo"] },
      { id:"p3", label:"Tercer piso", plan:"assets/maps/ingenieria-4.png", highlights:["Salones 301-310","Investigación de Operaciones","Academia de Computación","Laboratorios de Cómputo Poniente y Oriente"] },
    ],
  },
  {
    id:"PES", slug:"pesados", short:"Pesados",
    name:"Edificio de Competencias Integrales e Institucionales",
    category:"Laboratorios", x:88, y:62, hue:"#ef4444",
    access:"Extremo sur-oriente, junto al edificio de Ingeniería.",
    aliases:["pesados","competencias integrales","metrologia","metalografia","robotica","electricidad","control","cisco","sala sun"],
    areas:["Academias de Procesos de Manufactura","Control de Calidad","Ingeniería de Métodos","Electricidad y Control","Sistemas Automotrices","Automatización","Robótica","Unidad Politécnica de Integración Social"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/pesados-1.png", highlights:["Metrología","Metalografía","LR01","LR02","Automatización y Robótica","LM 01-03","LE 01-05","Área de Maquinados","Soldadura Eléctrica"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/pesados-2.png", highlights:["SC01","Salón de Cátedra UPIICSA CISCO","Sala SUN","UPIS","ISISA","Calidad","LP","LE"] },
    ],
  },
  {
    id:"GIM", slug:"gimnasio", short:"Gimnasio",
    name:"Edificio de Gimnasio",
    category:"Deportivo", x:87, y:18, hue:"#6b7280",
    access:"Zona oriente del campus, junto a canchas y áreas deportivas.",
    aliases:["gimnasio","deportes","pesas","cardio","gradas"],
    areas:["Actividades Deportivas","Pesas","Cardio","Vestidores","Jefatura","Gradas"],
    floors:[
      { id:"pb", label:"Planta baja", plan:"assets/maps/gimnasio-1.png", highlights:["Cancha central","Pesas","Vestidor Hombres","Oficina Administrativa","Trofeos","Jefatura"] },
      { id:"p1", label:"Primer piso", plan:"assets/maps/gimnasio-2.png", highlights:["Cardio","Gradas"] },
    ],
  },
];

// Academic calendar — parciales, finales, entregas, días no hábiles, eventos institucionales.
// Dates in ISO YYYY-MM-DD (CDMX timezone). Types: parcial | entrega | final | holiday | institutional.
const EVENTS = [
  // Parciales (sourced from SUBJECT_STATE.nextEval)
  { id:"p-bases-3",   date:"2026-05-25", time:"11:00", type:"parcial",       sid:"bases",          title:"Parcial 3 · Bases",          room:"215",        bldg:"CI" },
  { id:"p-conta-3",   date:"2026-05-22", time:"16:00", type:"parcial",       sid:"conta",          title:"Parcial 3 · Contabilidad",   room:"304",        bldg:"CS" },
  { id:"p-modelos-3", date:"2026-05-26", time:"14:00", type:"parcial",       sid:"modelos",        title:"Parcial 3 · Modelos",        room:"306",        bldg:"CI" },
  { id:"p-estad-3",   date:"2026-05-26", time:"18:00", type:"parcial",       sid:"estadistica",    title:"Parcial 3 · Estadística",    room:"111",        bldg:"CB" },
  { id:"p-prob-3",    date:"2026-05-29", time:"20:00", type:"parcial",       sid:"probabilidad",   title:"Parcial 3 · Probabilidad",   room:"304",        bldg:"CB" },
  // Entregas / prácticas / proyectos
  { id:"e-met",       date:"2026-05-16", time:"23:59", type:"entrega",       sid:"metodologia",    title:"Entrega · Metodología",      room:null,         bldg:null, desc:"Protocolo final" },
  { id:"e-com",       date:"2026-05-18", time:"18:00", type:"entrega",       sid:"comunicaciones", title:"Práctica · Comunicaciones",  room:"Sala Redes", bldg:"CI" },
  { id:"e-teoria",    date:"2026-05-20", time:"16:00", type:"entrega",       sid:"teoria",         title:"Proyecto · Compiladores",    room:"201",        bldg:"CI" },
  { id:"e-cons",      date:"2026-05-22", time:"20:00", type:"entrega",       sid:"construccion",   title:"Sprint · Construcción",      room:"115-A",      bldg:"CI" },
  // Finales (primera semana de junio típica en IPN)
  { id:"f-bases",     date:"2026-06-05", time:"11:00", type:"final",         sid:"bases",          title:"Final · Bases",              room:"215",        bldg:"CI" },
  { id:"f-met",       date:"2026-06-08", time:"13:00", type:"final",         sid:"metodologia",    title:"Final · Metodología",        room:"3",          bldg:"CB" },
  { id:"f-conta",     date:"2026-06-09", time:"16:00", type:"final",         sid:"conta",          title:"Final · Contabilidad",       room:"304",        bldg:"CS" },
  { id:"f-modelos",   date:"2026-06-10", time:"14:00", type:"final",         sid:"modelos",        title:"Final · Modelos",            room:"306",        bldg:"CI" },
  // Días no hábiles oficiales
  { id:"h-may1",      date:"2026-05-01",               type:"holiday",                              title:"Día del Trabajo" },
  { id:"h-may5",      date:"2026-05-05",               type:"holiday",                              title:"Batalla de Puebla" },
  { id:"h-may15",     date:"2026-05-15",               type:"holiday",                              title:"Día del Maestro" },
  // Eventos institucionales UPIICSA / IPN
  { id:"i-est",       date:"2026-05-21",               type:"institutional",                        title:"Semana del Estudiante",       desc:"Hasta el 23 de mayo" },
  { id:"i-fin",       date:"2026-06-01",               type:"institutional",                        title:"Período de finales · inicia", desc:"Hasta el 12 de junio" },
  { id:"i-cierre",    date:"2026-06-15",               type:"institutional",                        title:"Cierre de semestre",          desc:"Entrega de calificaciones" },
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

// Weighted average from evaluations[]. Skips null scores; renormalizes weights
// across only the scored items. Returns null if nothing scored yet.
const weightedAvg = (evals) => {
  if (!Array.isArray(evals) || !evals.length) return null;
  const scored = evals.filter(e => e.score != null && Number.isFinite(parseFloat(e.score)));
  if (!scored.length) return null;
  const totalWeight = scored.reduce((acc, e) => acc + (parseFloat(e.weight) || 0), 0);
  if (totalWeight === 0) return null;
  const sum = scored.reduce((acc, e) => acc + parseFloat(e.score) * (parseFloat(e.weight) || 0), 0);
  return +(sum / totalWeight).toFixed(2);
};

// Projected final grade if all pending evaluations score `assumed` (default 7).
const projectedAvg = (evals, assumed = 7) => {
  if (!Array.isArray(evals) || !evals.length) return null;
  const totalWeight = evals.reduce((acc, e) => acc + (parseFloat(e.weight) || 0), 0);
  if (totalWeight === 0) return null;
  const sum = evals.reduce((acc, e) => {
    const score = (e.score != null && Number.isFinite(parseFloat(e.score))) ? parseFloat(e.score) : assumed;
    return acc + score * (parseFloat(e.weight) || 0);
  }, 0);
  return +(sum / totalWeight).toFixed(2);
};

// UPIICSA absence rules: 3 unjustified absences = NA.
const countAbsences = (log) => {
  if (!Array.isArray(log)) return { total: 0, unjustified: 0, late: 0, justified: 0 };
  return log.reduce((acc, e) => {
    if (e.status === "absent")    { acc.total += 1; acc.unjustified += 1; }
    else if (e.status === "late") { acc.late += 1; }
    else if (e.status === "justified") { acc.total += 1; acc.justified += 1; }
    return acc;
  }, { total: 0, unjustified: 0, late: 0, justified: 0 });
};

const ABSENCE_LIMIT = 3;

Object.assign(window, {
  SUBJECTS, SCHED, DAYS, DAYS_FULL, SUBJECT_STATE, NOTES, STUDENT, FRIENDS, BUILDINGS, STUDY_GROUPS, CHAT_SEED, EVENTS, ATTENDANCE,
  subj, fmtTime, avg, needed, weightedAvg, projectedAvg, countAbsences, ABSENCE_LIMIT,
});
