import { memo, useMemo, useState, useSyncExternalStore } from "react";
import { Minus, Plus } from "lucide-react";
import { LAYOUTS } from "../../data/habitacion/roomLayouts";
import { SLOTS } from "../../data/habitacion/roomPositions";
import SearchObject from "./SearchObject";

const Scenery = memo(({ layout }) => {
  const html = useMemo(() => ({ __html: layout.html() }), [layout]);
  return <g dangerouslySetInnerHTML={html} />;
});

// Celular sostenido en vertical.
const PORTRAIT = "(max-width: 640px) and (orientation: portrait)";
const subscribe = (notify) => {
  const query = window.matchMedia(PORTRAIT);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const isPortrait = () => window.matchMedia(PORTRAIT).matches;

export default function RoomScene({ game, wrong, onPick }) {
  const [zoom, setZoom] = useState(1);
  const portrait = useSyncExternalStore(subscribe, isPortrait);
  const layout = LAYOUTS[portrait ? "vertical" : "horizontal"];
  const at = (slot) => layout.place(SLOTS[slot]);
  // De atrás hacia adelante según la altura de apoyo.
  const placed = [...game.placed].sort((a, b) => SLOTS[a.slot].y - SLOTS[b.slot].y);

  return (
    <div className={`hab-stage${portrait ? " is-portrait" : ""}`}>
      <div className="hab-scroll" style={{ "--zoom": zoom }}>
        <svg viewBox={`0 0 ${layout.width} ${layout.height}`} role="group" aria-label="Habitación">
          <Scenery layout={layout} />
          {placed.map(({ id, slot }) => (
            <SearchObject
              key={`${id}-${slot}`}
              id={id}
              slot={slot}
              position={at(slot)}
              size={layout.scale}
              found={game.found.includes(id)}
              shake={wrong.id === id ? wrong.n : 0}
              onPick={onPick}
            />
          ))}
          {placed
            .filter(({ id }) => game.found.includes(id))
            .map(({ id, slot }) => (
              <circle key={id} className="hab-ring" cx={at(slot).x} cy={at(slot).y - 30} r="60" />
            ))}
        </svg>
      </div>
      <div className="hab-zoom">
        <button type="button" onClick={() => setZoom((z) => Math.max(1, z - 0.35))} disabled={zoom <= 1} aria-label="Alejar">
          <Minus aria-hidden="true" />
        </button>
        <button type="button" onClick={() => setZoom((z) => Math.min(2.75, z + 0.35))} disabled={zoom >= 2.7} aria-label="Acercar">
          <Plus aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
