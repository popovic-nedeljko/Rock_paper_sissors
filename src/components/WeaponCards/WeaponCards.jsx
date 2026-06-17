import s from "./WeaponCards.module.scss";
import { MOVES, EMOJI, TIPS } from "../../constants/game";

export default function WeaponCards({ phase, onPlay }) {
  const disabled = phase === "revealing" || phase === "done";

  return (
    <>
      <div className={s.label}>Choose your move</div>
      <div className={s.grid}>
        {MOVES.map((move) => (
          <WeaponCard
            key={move}
            move={move}
            disabled={disabled}
            onPlay={onPlay}
          />
        ))}
      </div>
    </>
  );
}

function WeaponCard({ move, disabled, onPlay }) {
  const cardClass = `${s.card} ${s[move]}`;

  return (
    <button
      className={cardClass}
      onClick={() => onPlay(move)}
      disabled={disabled}
    >
      <span className={s.emoji}>{EMOJI[move]}</span>
      <span className={s.name}>{move.toUpperCase()}</span>
      <span className={s.tip}>{TIPS[move]}</span>
    </button>
  );
}
