import { OBJECTS_BY_ID } from "../../data/habitacion/objectsCatalog";
import { SLOTS } from "../../data/habitacion/roomPositions";

export default function SearchObject({ id, slot, position, size, found, shake, onPick }) {
  const object = OBJECTS_BY_ID[id];
  const { tag } = SLOTS[slot];
  const { x, y } = position;

  function handleKey(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onPick(id);
    }
  }

  return (
    <g
      className={`hab-obj${found ? " is-found" : ""}`}
      transform={`translate(${x} ${y}) scale(${(tag === "piso" ? 0.82 : 0.72) * size})`}
      role="button"
      tabIndex={found ? -1 : 0}
      aria-label={object.nombre}
      onClick={() => onPick(id)}
      onKeyDown={handleKey}
    >
      <rect className="hab-hit" x="-45" y="-84" width="90" height="92" rx="14" fill="transparent" />
      {/* La key reinicia la vibración en cada error. El dibujo es contenido fijo del catálogo. */}
      <g key={shake} className={`hab-art${shake ? " is-wrong" : ""}`}>
        {tag !== "pared" && <ellipse rx="28" ry="6" fill="#2d1210" opacity=".22" />}
        <g stroke="#3d1f28" strokeWidth="2" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: object.arte }} />
      </g>
    </g>
  );
}
