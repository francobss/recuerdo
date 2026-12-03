import { Check } from "lucide-react";
import { OBJECTS_BY_ID } from "../../data/habitacion/objectsCatalog";

export default function ObjectList({ targets, found }) {
  return (
    <ul className="hab-list" aria-label="Objetos por encontrar">
      {targets.map((id) => {
        const ok = found.includes(id);
        return (
          <li key={id} className={ok ? "is-found" : ""}>
            {ok && <Check aria-label="Encontrado" />}
            <span>{OBJECTS_BY_ID[id].nombre}</span>
          </li>
        );
      })}
    </ul>
  );
}
