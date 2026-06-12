import s from './ControlDeck.module.scss'

const DIFFICULTIES = ['standard', 'hard']
const TARGETS      = [3, 5, 10]

export default function ControlDeck({ difficulty, target, onSetDifficulty, onSetTarget, onReset }) {
  return (
    <div className={s.deck}>
      <div>
        <div className={s.label}>Difficulty</div>
        <div className={s.toggle}>
          {DIFFICULTIES.map(d => (
            <div
              key={d}
              className={`${s.opt} ${difficulty === d ? s.activeDiff : ''}`}
              onClick={() => onSetDifficulty(d)}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className={s.label}>First to win</div>
        <div className={s.toggle}>
          {TARGETS.map(n => (
            <div
              key={n}
              className={`${s.opt} ${target === n ? s.activeRounds : ''}`}
              onClick={() => onSetTarget(n)}
            >
              {n}
            </div>
          ))}
        </div>
      </div>

      <button className={s.resetBtn} onClick={onReset}>↺ Reset</button>
    </div>
  )
}
