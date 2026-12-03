import { Link } from "react-router-dom";
import CouponModalShell from "../Coupons/CouponModalShell";
import CouponTicket from "../Coupons/CouponTicket";
import { COUPONS_BY_ID } from "../../data/coupons";
import { formatTime } from "./formatTime";
import { readState } from "../../utils/couponStorage";

const CONFETTI = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  animationDelay: `${((i * 7) % 12) / 10}s`,
  background: ["#a8425c", "#e7b7c0", "#c9a46a", "#75485b"][i % 4],
}));

export default function GameResult({ game, onReplay, onClose }) {
  const reward = COUPONS_BY_ID[game.rewardId];
  const copies = reward ? readState().coupons[reward.id]?.copies ?? 1 : 0;

  return (
    <CouponModalShell label="Encontraste todo" onClose={onClose}>
      <div aria-hidden="true">
        {CONFETTI.map((style, i) => (
          <i key={i} className="hab-confetti" style={style} />
        ))}
      </div>
      <div className="hab-modal">
        <h2>¡Encontraste todo!</h2>
        <p>Cada cosa en su lugar, y mi lugar es con vos.</p>
        <p className="hab-summary">
          Tiempo: <b>{formatTime(game.elapsed)}</b> · Intentos: <b>{game.tries}</b>
          {game.isRecord && <span> · ¡Nuevo récord!</span>}
        </p>
        {reward ? (
          <>
            <p>
              {copies > 1
                ? `Tu premio de hoy es una copia más. Ya te salió ${copies} veces:`
                : "Tu premio de hoy ya está en tu colección:"}
            </p>
            <CouponTicket coupon={reward} />
          </>
        ) : (
          <p className="hab-note">Esta partida fue solo por diversión.</p>
        )}
        <div className="vale-actions">
          <button type="button" className="vale-btn vale-btn--primary" onClick={onReplay}>
            Jugar otra vez
          </button>
          {reward && (
            <Link className="vale-btn vale-btn--ghost" to="/cupones">
              Ver mis cupones
            </Link>
          )}
        </div>
      </div>
    </CouponModalShell>
  );
}
