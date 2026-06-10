// Generated from icons.jsx. Do not edit directly.
(() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Minimal icon set as inline SVG components — Lucide-style, all in one place.
// Each icon takes { size = 20, stroke = 1.75, ...rest }.

const Svg = ({
  size = 20,
  stroke = 1.75,
  children,
  ...rest
}) => /*#__PURE__*/React.createElement("svg", _extends({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: stroke,
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, rest), children);
const Icon = {
  // tabs
  home: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 11.5 12 4l9 7.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 10.5V20h14v-9.5"
  })),
  book: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 4.5A2 2 0 0 1 6 3h12.5v15.5H6.5A2.5 2.5 0 0 0 4 21"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 4.5V21"
  })),
  pen: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 19l8-8-3-3-8 8v3z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 6l3 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20h6"
  })),
  grid: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "14",
    width: "7",
    height: "7",
    rx: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "7",
    height: "7",
    rx: "1.5"
  })),
  // common
  search: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m20 20-3.5-3.5"
  })),
  user: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"
  })),
  users: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8",
    r: "3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2.5 20.5v-.5A4.5 4.5 0 0 1 7 15.5h4A4.5 4.5 0 0 1 15.5 20v.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "7",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21.5 15.5A3 3 0 0 0 18.5 13H17"
  })),
  bell: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M6 9a6 6 0 1 1 12 0c0 3 1.5 5 1.5 6h-15C5 14 6 12 6 9z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 18a2 2 0 1 0 4 0"
  })),
  settings: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.4 15a1.7 1.7 0 0 0 .35 1.85l.05.06a2 2 0 0 1-2.83 2.83l-.06-.05a1.7 1.7 0 0 0-1.85-.35 1.7 1.7 0 0 0-1 1.55V21a2 2 0 0 1-4 0v-.05a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.85.35l-.06.05A2 2 0 0 1 4.3 16.9l.05-.06a1.7 1.7 0 0 0 .35-1.85 1.7 1.7 0 0 0-1.55-1H3a2 2 0 0 1 0-4h.05a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.35-1.85l-.05-.06a2 2 0 0 1 2.83-2.83l.06.05a1.7 1.7 0 0 0 1.85.35h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 0 1 4 0v.05a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.85-.35l.06-.05a2 2 0 0 1 2.83 2.83l-.05.06a1.7 1.7 0 0 0-.35 1.85V9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 0 1 0 4h-.05a1.7 1.7 0 0 0-1.55 1z"
  })),
  chevR: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m9 6 6 6-6 6"
  })),
  chevL: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m15 6-6 6 6 6"
  })),
  chevD: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  })),
  chevU: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m6 15 6-6 6 6"
  })),
  plus: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  })),
  x: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  })),
  check: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l5 5 9-11"
  })),
  share: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m8 7 4-4 4 4"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "13",
    width: "16",
    height: "8",
    rx: "2"
  })),
  link: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 1 0 5.66 5.66l1-1"
  })),
  copy: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "8",
    y: "8",
    width: "12",
    height: "12",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
  })),
  pin: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 22v-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 15h6l-2-5V3h-2v7l-2 5z"
  })),
  clock: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v5l3 2"
  })),
  mapPin: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "9",
    r: "2.5"
  })),
  map: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 4v16M15 6v16"
  })),
  calendar: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "18",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 3v4M8 3v4M3 10h18"
  })),
  flame: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 22c-4 0-7-2.5-7-6.5 0-3 2-5 3-6 0 1.5 1 2.5 2 2.5C9 9 11 6 11 2c2.5 2 7 5 7 9.5 0 5-3 10.5-6 10.5z"
  })),
  zap: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M13 2 4 14h7l-1 8 9-12h-7z"
  })),
  alert: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v5M12 16.5h.01"
  })),
  filter: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 5h16l-6 8v6l-4-2v-4z"
  })),
  sort: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 7h12M3 12h8M3 17h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m17 8 3-3 3 3M20 5v15"
  })),
  edit: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M14 4l6 6L8 22H2v-6z"
  })),
  trash: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"
  })),
  more: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "12",
    r: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "12",
    r: "1.5"
  })),
  arrowR: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 5l7 7-7 7"
  })),
  arrowU: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 19V5M5 12l7-7 7 7"
  })),
  trend: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 17l6-6 4 4 8-8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 7h7v7"
  })),
  brain: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M9 4a3 3 0 0 0-3 3v0a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3v0a3 3 0 0 0 3 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 4a3 3 0 0 1 3 3v0a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3v0a3 3 0 0 1-3 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 4v16M15 4v16"
  })),
  sparkle: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2 2M16.5 16.5l2 2M5.5 18.5l2-2M16.5 7.5l2-2"
  })),
  qr: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "7",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "14",
    width: "7",
    height: "7",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 14h3v3h-3zM20 14v3M14 20h3M17 17v3M20 20v.01"
  })),
  download: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 4v12M6 12l6 6 6-6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20h16"
  })),
  upload: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 20V4M6 10l6-6 6 6"
  })),
  bookmark: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M6 4h12v18l-6-4-6 4z"
  })),
  globe: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
  })),
  layers: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m12 2 10 6-10 6L2 8z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m2 16 10 6 10-6"
  })),
  bold: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"
  })),
  italic: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M14 5h-4M14 19h-4M15 5 9 19"
  })),
  list: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M8 6h12M8 12h12M8 18h12"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "4",
    cy: "6",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "4",
    cy: "12",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "4",
    cy: "18",
    r: "1"
  })),
  hash: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 9h14M5 15h14M10 3l-2 18M16 3l-2 18"
  })),
  flag: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 21V4h12l-2 4 2 4H4"
  })),
  award: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "9",
    r: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m8 14-2 7 6-3 6 3-2-7"
  })),
  graph: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 21h18"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "13",
    width: "3",
    height: "8",
    rx: ".5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "11",
    y: "9",
    width: "3",
    height: "12",
    rx: ".5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "17",
    y: "5",
    width: "3",
    height: "16",
    rx: ".5"
  })),
  toggle: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "6",
    width: "20",
    height: "12",
    rx: "6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "12",
    r: "3"
  })),
  palette: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 22a10 10 0 0 1 0-20c5 0 9 4 9 8 0 3-2 4-4 4h-2a2 2 0 0 0-2 2 3 3 0 0 1-1 6z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "11",
    r: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "6",
    r: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "14",
    cy: "5",
    r: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "9",
    r: "1.2"
  })),
  briefcase: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "7",
    width: "18",
    height: "13",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"
  })),
  target: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.5"
  })),
  star: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"
  })),
  info: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 10v6M12 7.5v.01"
  })),
  eye: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  reload: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 12a8 8 0 1 1 2.34 5.66L4 20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 14v-4h4"
  })),
  save: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 3h11l3 3v15H5zM8 3v6h8V3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 14h8v7H8z"
  })),
  checkCircle: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12l3 3 5-6"
  })),
  message: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
  })),
  send: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 2 11 13M22 2l-7 20-4-9-9-4z"
  })),
  crown: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 20h20L19 8l-5 5-2-7-2 7-5-5z"
  })),
  compare: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M8 3v18M16 3v18M3 8h18M3 16h18"
  })),
  heart: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"
  })),
  thumbUp: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M7 22V11M16 5l-4 6h6a2 2 0 0 1 2 2l-1 7a2 2 0 0 1-2 2H7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 5a2 2 0 0 0-2-2h-1a3 3 0 0 0-3 3v3"
  })),
  smile: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "10",
    r: ".8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "15",
    cy: "10",
    r: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 14c1 1.5 2.5 2.5 4 2.5s3-1 4-2.5"
  })),
  attach: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M21 11l-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5L10 18.5a2 2 0 0 1-2.8-2.8L15 8"
  })),
  doubleCheck: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 13l4 4 10-12M11 17l1 1 9-11"
  })),
  mic: p => /*#__PURE__*/React.createElement(Svg, p, /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "3",
    width: "6",
    height: "12",
    rx: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"
  }))
};

// ─────────── Filled variants (for tab bar active state) ───────────
// Solid silhouettes that match the outline counterparts. Used by TabBar
// to express the active state with stronger visual weight.
const FillSvg = ({
  size = 20,
  children,
  ...rest
}) => /*#__PURE__*/React.createElement("svg", _extends({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  stroke: "none"
}, rest), children);
Icon.homeFill = p => /*#__PURE__*/React.createElement(FillSvg, p, /*#__PURE__*/React.createElement("path", {
  d: "M3 20.5V11.2a1 1 0 0 1 .35-.76l8-7a1 1 0 0 1 1.3 0l8 7a1 1 0 0 1 .35.76V20.5a.5.5 0 0 1-.5.5H15v-5.5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1V21H3.5a.5.5 0 0 1-.5-.5z"
}));
Icon.flagFill = p => /*#__PURE__*/React.createElement(FillSvg, p, /*#__PURE__*/React.createElement("path", {
  d: "M5.4 2A.4.4 0 0 0 5 2.4V22a1 1 0 0 0 2 0v-9h10.4a1 1 0 0 0 .82-1.58L16 8l2.22-3.42A1 1 0 0 0 17.4 3H7v-.6A.4.4 0 0 0 6.6 2z"
}));
Icon.bookFill = p => /*#__PURE__*/React.createElement(FillSvg, p, /*#__PURE__*/React.createElement("path", {
  d: "M5 4.5A2.5 2.5 0 0 1 7.5 2H18.5a.5.5 0 0 1 .5.5V19a.5.5 0 0 1-.5.5H7.5A1.5 1.5 0 0 0 6 21a1 1 0 0 1-1 1z"
}), /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "3",
  width: "1.5",
  height: "18",
  rx: ".75",
  opacity: ".55"
}));
Icon.usersFill = p => /*#__PURE__*/React.createElement(FillSvg, p, /*#__PURE__*/React.createElement("circle", {
  cx: "9",
  cy: "8",
  r: "3.8"
}), /*#__PURE__*/React.createElement("path", {
  d: "M2 20.6v-.6A5 5 0 0 1 7 15h4a5 5 0 0 1 5 5v.6a.4.4 0 0 1-.4.4H2.4a.4.4 0 0 1-.4-.4z"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "17.4",
  cy: "7",
  r: "2.7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M22 16.6a3.6 3.6 0 0 0-3.6-2.6h-1.7a5 5 0 0 1 1.7 3.5v.5h3.2a.4.4 0 0 0 .4-.4z"
}));
Icon.gridFill = p => /*#__PURE__*/React.createElement(FillSvg, p, /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "3",
  width: "7.5",
  height: "7.5",
  rx: "2"
}), /*#__PURE__*/React.createElement("rect", {
  x: "13.5",
  y: "3",
  width: "7.5",
  height: "7.5",
  rx: "2"
}), /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "13.5",
  width: "7.5",
  height: "7.5",
  rx: "2"
}), /*#__PURE__*/React.createElement("rect", {
  x: "13.5",
  y: "13.5",
  width: "7.5",
  height: "7.5",
  rx: "2"
}));
window.Icon = Icon;
})();
