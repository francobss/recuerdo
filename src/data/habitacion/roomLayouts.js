// La misma habitación en dos formatos. En vertical se apila en dos niveles:
// arriba la parte izquierda (cama y escritorio) y abajo la derecha
// (biblioteca, cómoda y armario). Las posiciones se trasladan igual.
import { r } from "./svg";
import { scenery } from "./roomScenery";
import { sideClutter } from "./roomClutter";

const CUT = 1036; // x donde se parte el escenario horizontal
const SIDE = (CUT - (1600 - CUT)) / 2; // margen a cada lado del nivel de abajo

function portraitScenery() {
  const level = (x, y, from, width) =>
    `<svg x="${x}" y="${y}" width="${width}" height="1000" viewBox="${from} 0 ${width} 1000"><use href="#hab-sc"/></svg>`;
  return (
    `<defs><g id="hab-sc">${scenery()}</g></defs>` +
    level(0, 0, 0, CUT) +
    r(0, 1000, CUT, 660, "url(#wall)") +
    r(0, 1660, CUT, 340, "url(#floor)") +
    r(0, 1642, CUT, 22, "#fbf1e6") +
    `<g stroke="#3d1f28" stroke-width="2" stroke-linejoin="round">${sideClutter(0, SIDE, 1000)}${sideClutter(CUT - SIDE, SIDE, 1000)}</g>` +
    level(SIDE, 1000, CUT, 1600 - CUT) +
    r(0, 992, CUT, 16, "#6b3f2d")
  );
}

export const LAYOUTS = {
  horizontal: {
    width: 1600,
    height: 1000,
    html: scenery,
    place: ({ x, y }) => ({ x, y }),
    scale: 1,
  },
  vertical: {
    width: CUT,
    height: 2000,
    html: portraitScenery,
    place: ({ x, y }) => (x < CUT ? { x, y } : { x: x - CUT + SIDE, y: y + 1000 }),
    scale: 1.2,
  },
};
