// Desorden fijo de la habitación: muchas cosas chicas que confunden la vista.
// Ninguna imita a un objeto del catálogo, para que buscar siga siendo justo.
// Se dibuja detrás de los objetos buscables y es igual en todas las partidas.
import { r, c, e, p } from "./svg";

const COLORS = ["#a8425c", "#e7b7c0", "#c9a46a", "#6f8f7a", "#f6e8d8", "#75485b", "#d9806a", "#7d93b0", "#e5c374", "#8e3550", "#9cc3b8"];

// Azar con semilla: el escenario sale siempre igual.
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const color = () => COLORS[Math.floor(rnd() * COLORS.length)];

// Cada cosa se dibuja apoyada en (0,0), de unos 40 de ancho y hasta 50 de alto.
const THINGS = [
  // frasco
  (a, b) => r(-13, -34, 26, 34, a, 6) + r(-10, -41, 20, 8, b, 2) + r(-9, -24, 18, 11, "#fff6e8"),
  // pelota
  (a, b) => c(0, -17, 17, a) + p("M-16-22Q0-10 16-22M0-34Q-10-17 0 0", "none", b, 3),
  // lata con pinceles
  (a, b) => p("M-6-26l-8-22M1-26v-26M7-26l9-20", "none", "#6b3f2d", 4) + c(-14, -49, 4, b) + c(1, -52, 4, a) + r(-12, -28, 24, 28, a, 3),
  // maceta
  (a, b) => p("M0-18q-26-6-22-26 20 4 22 26q2-30 14-32 8 22-14 32q10-18 24-14-4 18-24 14Z", "#6f8f7a") + p("M-13-18h26l-4 18h-18Z", a),
  // caja
  (a, b) => r(-19, -26, 38, 26, a, 2) + r(-22, -32, 44, 8, b, 2) + c(0, -13, 4, "#fff6e8"),
  // pila de revistas
  (a, b) => r(-22, -9, 44, 9, a, 1) + r(-19, -17, 40, 8, b, 1) + r(-23, -25, 42, 8, "#fff6e8", 1) + r(-18, -32, 36, 7, a, 1),
  // vela
  (a, b) => r(-9, -28, 18, 28, a, 3) + p("M0-28v-6", "none", "#4a2430", 2) + p("M0-46q9 9 0 13q-9-4 0-13Z", "#ffcf6b"),
  // trofeo
  (a) => p("M-13-40h26q0 22-13 22t-13-22ZM-13-36q-12 0-4 12M13-36q12 0 4 12", "#e5c374", "#a8742f", 3) + r(-3, -18, 6, 10, "#e5c374") + r(-12, -8, 24, 8, a, 2),
  // radio
  (a, b) => p("M-14-30l22-16", "none", "#6b3f2d", 3) + r(-24, -30, 48, 30, a, 5) + c(-9, -15, 9, "#4a2430") + r(5, -22, 14, 6, b) + c(12, -9, 4, "#fff6e8"),
  // patito
  () => e(0, -11, 18, 11, "#f2c94c") + c(10, -27, 10, "#f2c94c") + p("M18-28l10 3-10 5Z", "#e08a3c") + c(12, -30, 2, "#4a2430"),
  // zapatilla
  (a, b) => p("M-22 0v-22h14l8 10q20 0 22 12Z", a) + r(-23, -4, 46, 5, "#fff6e8", 2) + p("M-10-16l8-2M-5-11l8-2", "none", b, 3),
  // ovillo
  (a, b) => c(0, -15, 15, a) + p("M-13-22q14 4 24 18M-15-12q12 0 18 12M-6-29q14 8 20 18M13 0q12 4 18-4", "none", b, 2.5),
  // florero
  (a, b) => p("M-4-30l-10-18M0-30v-24M5-30l12-16", "none", "#587864", 3) + c(-14, -50, 7, b) + c(0, -55, 7, "#e7b7c0") + c(17, -48, 7, b) + p("M-6-32h12q16 16 4 32h-20q-12-16 4-32Z", a),
  // cubos
  (a, b) => r(-22, -20, 20, 20, a, 2) + r(1, -18, 18, 18, b, 2) + r(-11, -38, 19, 18, "#e5c374", 2) + c(-2, -29, 4, a),
  // gorra
  (a, b) => p("M-18-2q0-28 20-28t18 28Z", a) + p("M18-4q16-4 18 6l-20 0Z", b) + c(2, -30, 3, b),
  // lápices y papeles
  (a, b) => r(-22, -6, 34, 6, "#fff6e8") + p("M-18-14L18-4", "none", a, 6) + p("M-14-4L20-16", "none", b, 5),
];

const thing = (x, y, k = 1) => {
  const draw = THINGS[Math.floor(rnd() * THINGS.length)];
  const a = color();
  let b = color();
  if (b === a) b = "#fff6e8";
  return `<g transform="translate(${Math.round(x)} ${Math.round(y)}) scale(${(k * (0.8 + rnd() * 0.35)).toFixed(2)}) rotate(${Math.round(rnd() * 8 - 4)})">${draw(a, b)}</g>`;
};

/** Fila de cosas apoyadas sobre una superficie. */
const row = (x1, x2, y, k = 1, gap = 40) => {
  let out = "";
  for (let x = x1; x <= x2; x += gap * k + rnd() * 10) out += thing(x, y, k);
  return out;
};

/** Cosas desparramadas en una zona, de atrás hacia adelante. */
const scatter = (x1, y1, x2, y2, n, k = 1) =>
  Array.from({ length: n }, (_, i) => y1 + ((y2 - y1) * i) / n)
    .map((y) => thing(x1 + rnd() * (x2 - x1), y + rnd() * 12, k))
    .join("");

const shelf = (x, y, w) =>
  r(x, y, w, 10, "#8a5a3b", 3) + p(`M${x + 16} ${y + 10}v18l18-18M${x + w - 16} ${y + 10}v18l-18-18`, "none", "#6b3f2d", 5);

/** Ropa hecha un bollo. */
const cloth = (x, y) => {
  const a = color();
  return `<g transform="translate(${x} ${y}) rotate(${Math.round(rnd() * 50 - 25)})">${p("M-34 0q-8-22 16-20t24-8q26 0 28 20t-18 14q-26 8-50-6Z", a)}${p("M-18-8q16 8 34-4M-6 4q10-8 26-4", "none", "#4a2430", 2)}</g>`;
};

const paper = (x, y) =>
  `<g transform="translate(${x} ${y}) rotate(${Math.round(rnd() * 70 - 35)})">${r(-20, -13, 40, 26, "#fff6e8", 2)}${p("M-13-5h24M-13 2h18", "none", "#b8a6ae", 2)}</g>`;

function wall() {
  let out = "";
  // banderines
  out += p("M0 78Q300 130 600 80M980 80Q1300 134 1600 76", "none", "#75485b", 2);
  [40, 110, 180, 250, 320, 390, 460, 530, 1040, 1110, 1180, 1250, 1320, 1390, 1460, 1530].forEach((x, i) => {
    const t = x < 600 ? x / 600 : (x - 980) / 620;
    const y = 80 + 100 * t * (1 - t);
    out += p(`M${x - 18} ${y}h36l-18 34Z`, COLORS[i % COLORS.length]);
  });
  // estantes extra, cartelera y pósters
  out += shelf(14, 214, 78) + row(30, 78, 214, 0.75);
  out += shelf(60, 476, 360) + row(82, 400, 476, 0.95);
  out += shelf(440, 156, 140) + row(458, 566, 156, 0.8);
  out += shelf(972, 540, 66) + row(992, 1020, 540, 0.8);
  out += r(1006, 316, 28, 150, "#c9a46a", 4) + [334, 366, 398, 430].map((y) => r(1010, y, 20, 24, color(), 2)).join("");
  out += r(1462, 22, 100, 100, "#f6e8d8", 4) + c(1512, 72, 34, "#d9806a") + p("M1512 38v68M1478 72h68", "none", "#fff6e8", 4);
  [[24, 250], [26, 326], [450, 462], [556, 440], [1536, 126]].forEach(([x, y]) => {
    out += r(x, y, 46, 58, color(), 2) + c(x + 23, y + 24, 12, color()) + p(`M${x + 9} ${y + 46}h28`, "none", "#fff6e8", 4);
  });
  return out;
}

function furniture() {
  let out = "";
  // arriba de los muebles
  out += row(1062, 1296, 112) + row(1346, 1560, 150) + row(1360, 1540, 260, 0.7) + row(1356, 1458, 730, 0.9);
  // biblioteca y cómoda
  out += row(1070, 1136, 230, 0.8) + row(1224, 1300, 230, 0.8) + row(1124, 1214, 350, 0.9) + row(1076, 1150, 470, 0.85) + row(1236, 1296, 470, 0.85);
  out += row(1070, 1300, 592, 0.85) + row(1084, 1280, 676, 0.5);
  // escritorio y debajo
  out += row(610, 690, 520, 0.85) + row(850, 940, 520, 0.85) + row(630, 830, 764, 1.1) + row(964, 970, 764);
  // mesa de luz y alféizar
  out += row(540, 568, 632, 0.65) + row(640, 940, 412, 0.7, 52);
  // estampado de la manta
  for (let i = 0; i < 34; i++) {
    const x = 206 + (i % 7) * 31 + rnd() * 12;
    const y = 652 + Math.floor(i / 7) * 25 + rnd() * 10;
    out += c(x, y, 7, i % 3 ? "#e7b7c0" : "#e5c374") + c(x, y, 2.5, "#8e3550");
  }
  // peluches de tela y almohadones
  out += r(84, 540, 56, 44, "#6f8f7a", 12) + r(270, 590, 60, 36, "#e5c374", 12) + r(330, 584, 52, 42, "#7d93b0", 12);
  // debajo de la cama
  out += r(68, 782, 360, 66, "#3d1c18", 4) + row(90, 410, 846, 1.1);
  return out;
}

function floor() {
  let out = "";
  for (let i = 0; i < 26; i++) out += paper(Math.round(rnd() * 1580), Math.round(800 + rnd() * 190));
  for (let i = 0; i < 24; i++) out += cloth(Math.round(rnd() * 1580), Math.round(805 + rnd() * 180));
  out += row(1330, 1590, 800, 1) + row(0, 30, 700, 1) + row(440, 580, 790, 0.9);
  out += scatter(0, 815, 1600, 1000, 110, 1.05);
  return out;
}

export function clutter() {
  seed = 7;
  return wall() + furniture() + floor();
}

/** Relleno para los costados del nivel de abajo en la versión vertical. */
export function sideClutter(x, width, top) {
  seed = 31 + x;
  let out = "";
  [200, 330, 460].forEach((y) => {
    out += shelf(x + 14, top + y, width - 28) + row(x + 40, x + width - 36, top + y, 0.9);
  });
  out += row(x + 30, x + width - 30, top + 700, 1.2);
  for (let i = 0; i < 6; i++) out += paper(Math.round(x + 24 + rnd() * (width - 48)), Math.round(top + 760 + rnd() * 220));
  for (let i = 0; i < 5; i++) out += cloth(Math.round(x + 36 + rnd() * (width - 72)), Math.round(top + 770 + rnd() * 200));
  return out + scatter(x + 24, top + 780, x + width - 24, top + 990, 22);
}
