// Generación de partidas. Sin React ni almacenamiento: recibe datos y devuelve datos.
import { OBJECTS } from "../data/habitacion/objectsCatalog";
import { SLOTS } from "../data/habitacion/roomPositions";

export const MIN_TARGETS = 4;
export const MAX_TARGETS = 6;
export const OBJECTS_IN_ROOM = 25;
// Objetos que siempre están en la habitación (se busquen o no).
const ALWAYS_PRESENT = ["mochila"];

function shuffle(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const targetsKey = (targets) => [...targets].sort().join();

/**
 * @param {object|null} previous  partida anterior, para no repetir combinación ni lugares
 * @returns {{targets: string[], placed: {id: string, slot: number}[]}}
 */
export function createRound(previous = null, rng = Math.random) {
  const count = MIN_TARGETS + Math.floor(rng() * (MAX_TARGETS - MIN_TARGETS + 1));
  const lastKey = previous ? targetsKey(previous.targets) : "";
  const lastSlot = Object.fromEntries((previous?.placed ?? []).map((p) => [p.id, p.slot]));

  let order = shuffle(OBJECTS, rng);
  let targets = order.slice(0, count).map((o) => o.id);
  if (targetsKey(targets) === lastKey) {
    // Misma combinación que la anterior: se corre la selección un lugar.
    order = [...order.slice(1), order[0]];
    targets = order.slice(0, count).map((o) => o.id);
  }

  // Primero los buscados, después los obligatorios y al final los de relleno.
  const rank = (o) => (targets.includes(o.id) ? 0 : ALWAYS_PRESENT.includes(o.id) ? 1 : 2);
  const queue = [...order].sort((a, b) => rank(a) - rank(b));

  const free = new Set(SLOTS);
  const placed = [];
  for (const object of queue) {
    if (placed.length >= OBJECTS_IN_ROOM) break;
    let options = [...free].filter((s) => object.posiciones.includes(s.tag));
    const fresh = options.filter((s) => s.i !== lastSlot[object.id]);
    if (fresh.length) options = fresh;
    if (!options.length) continue;
    const slot = options[Math.floor(rng() * options.length)];
    free.delete(slot);
    placed.push({ id: object.id, slot: slot.i });
  }
  return { targets, placed };
}
