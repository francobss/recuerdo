import EscapeRoom from "../components/Habitacion/EscapeRoom";
import VolverLink from "../components/VolverLink";

export default function Habitacion() {
  return (
    <div className="animate-fadeIn">
      <VolverLink />
      <EscapeRoom />
    </div>
  );
}
