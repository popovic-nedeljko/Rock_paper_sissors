import s from './StreakDots.module.scss'

const DOT_CLASS = { win: s.win, lose: s.lose, draw: s.draw }

export default function StreakDots({ streak, target }) {
  const total = target * 2 - 1

  return (
    <div className={s.row}>
      {Array.from({ length: total }).map((_, i) => {
        const result = streak[i]
        return (
          <div
            key={i}
            className={`${s.dot} ${result ? DOT_CLASS[result] : s.empty}`}
          />
        )
      })}
    </div>
  )
}
