import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import CouponModalShell from "../Coupons/CouponModalShell";
import { createRound } from "../../utils/escapeRoomLogic";
import { completeGame, isDailyClaimed, readData, saveGame } from "../../utils/escapeRoomStorage";
import RoomScene from "./RoomScene";
import ObjectList from "./ObjectList";
import GameResult from "./GameResult";
import { formatTime } from "./formatTime";
import "../Coupons/coupons.css";
import "./habitacion.css";

function newGame(previous) {
  return { ...createRound(previous), found: [], tries: 0, elapsed: 0, started: false, done: false };
}

export default function EscapeRoom() {
  const [game, setGame] = useState(() => readData().game ?? newGame(null));
  const [showResult, setShowResult] = useState(game.done);
  const [wrong, setWrong] = useState({ id: null, n: 0 });
  const playing = game.started && !game.done;

  useEffect(() => saveGame(game), [game]);

  // El reloj solo corre mientras se está jugando y la pestaña está visible.
  useEffect(() => {
    if (!playing) return undefined;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      const delta = document.visibilityState === "visible" ? now - last : 0;
      last = now;
      if (delta) setGame((g) => (g.done ? g : { ...g, elapsed: g.elapsed + delta }));
    }, 500);
    return () => clearInterval(timer);
  }, [playing]);

  function pick(id) {
    if (!playing || game.found.includes(id)) return;
    const tries = game.tries + 1;
    if (!game.targets.includes(id)) {
      navigator.vibrate?.(60);
      setWrong((w) => ({ id, n: w.n + 1 }));
      setGame({ ...game, tries });
      return;
    }
    const next = { ...game, tries, found: [...game.found, id] };
    if (next.found.length < next.targets.length) {
      setGame(next);
      return;
    }
    setGame(completeGame(next));
    // Deja ver el último hallazgo antes de la pantalla de victoria.
    setTimeout(() => setShowResult(true), 900);
  }

  function replay() {
    setShowResult(false);
    setWrong({ id: null, n: 0 });
    setGame({ ...newGame(game), started: true });
  }

  const daily = !isDailyClaimed();

  return (
    <div className="vale hab">
      <header className="hab-header">
        <h1>Nuestra habitación</h1>
        <div className="hab-stats">
          <span aria-live="polite">
            Encontrados: <b>{game.found.length} de {game.targets.length}</b>
          </span>
          <span>Tiempo <b>{formatTime(game.elapsed)}</b></span>
          <span>Intentos <b>{game.tries}</b></span>
        </div>
      </header>

      <ObjectList targets={game.targets} found={game.found} />
      <RoomScene game={game} wrong={wrong} onPick={pick} />

      <div className="hab-footer">
        <p>Deslizá para recorrer la habitación. Usá + para acercarte.</p>
        <button type="button" className="vale-btn vale-btn--ghost" onClick={replay}>
          <RotateCcw aria-hidden="true" /> Nueva partida
        </button>
      </div>

      {!game.started && (
        <CouponModalShell label="Nuestra habitación" onClose={() => setGame({ ...game, started: true })} showClose={false}>
          <div className="hab-modal">
            <h2>Nuestra habitación</h2>
            <p>Hay algunos objetos perdidos en esta habitación. ¿Podrás encontrarlos todos?</p>
            {daily && <p className="hab-note">Desafío de hoy: si encontrás todo, ganás un cupón.</p>}
            <div className="vale-actions">
              <button type="button" className="vale-btn vale-btn--primary" onClick={() => setGame({ ...game, started: true })}>
                Empezar a buscar
              </button>
            </div>
          </div>
        </CouponModalShell>
      )}

      {game.done && showResult && (
        <GameResult game={game} onReplay={replay} onClose={() => setShowResult(false)} />
      )}
    </div>
  );
}
