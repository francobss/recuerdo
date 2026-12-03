// Persistencia de "Nuestra habitación" en localStorage.
import { COUPONS, COUPONS_BY_ID } from "../data/coupons";
import { OBJECTS_BY_ID } from "../data/habitacion/objectsCatalog";
import { SLOTS } from "../data/habitacion/roomPositions";
import { pickCoupon } from "./couponRandomizer";
import { grantBonusCoupon } from "./couponStorage";

export const STORAGE_KEY = "habitacion_v1";
const HISTORY_LIMIT = 30;

const empty = () => ({ game: null, history: [], bestMs: null, completed: 0, daily: null });

/** Fecha local AAAA-MM-DD: el desafío del día cambia a la medianoche del dispositivo. */
export function todayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isValidGame(game) {
  return (
    Array.isArray(game?.targets) &&
    Array.isArray(game.placed) &&
    Array.isArray(game.found) &&
    game.placed.every((p) => p.id in OBJECTS_BY_ID && SLOTS[p.slot]) &&
    game.targets.every((id) => game.placed.some((p) => p.id === id))
  );
}

export function readData() {
  try {
    const data = { ...empty(), ...JSON.parse(window.localStorage.getItem(STORAGE_KEY)) };
    if (!isValidGame(data.game)) data.game = null;
    if (!Array.isArray(data.history)) data.history = [];
    return data;
  } catch {
    return empty();
  }
}

function writeData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* sin acceso o sin espacio: la partida sigue en memoria */
  }
}

export function saveGame(game) {
  writeData({ ...readData(), game });
}

export const isDailyClaimed = (data = readData()) => data.daily?.date === todayKey();

/**
 * Premio del desafío diario: un cupón de la colección, una sola vez por día.
 * Sortea entre todo el catálogo: puede salir uno repetido.
 * Es el punto de entrada para cualquier desafío diario que use este juego.
 */
export function claimDailyReward() {
  const data = readData();
  if (isDailyClaimed(data)) return null;
  const chosen = pickCoupon(COUPONS, []);
  if (!chosen) return null;
  if (!grantBonusCoupon(chosen.id).ok) return null;
  writeData({ ...data, daily: { date: todayKey(), couponId: chosen.id } });
  return COUPONS_BY_ID[chosen.id];
}

/** Registra una partida terminada y devuelve la partida con su resultado. */
export function completeGame(game) {
  const reward = claimDailyReward();
  const data = readData();
  const isRecord = data.bestMs === null || game.elapsed < data.bestMs;
  const finished = { ...game, done: true, isRecord, rewardId: reward?.id ?? null };
  writeData({
    ...data,
    game: finished,
    completed: data.completed + 1,
    bestMs: isRecord ? game.elapsed : data.bestMs,
    history: [
      { at: Date.now(), ms: game.elapsed, tries: game.tries, targets: game.targets },
      ...data.history,
    ].slice(0, HISTORY_LIMIT),
  });
  return finished;
}
