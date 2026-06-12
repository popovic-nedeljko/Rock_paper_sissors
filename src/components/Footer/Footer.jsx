import s from './Footer.module.scss'

const RULES = [
  { emoji: '✊', winner: 'Rock',     winnerCls: s.rock,     loser: 'Scissors', loserCls: s.scissors },
  { emoji: '✋', winner: 'Paper',    winnerCls: s.paper,    loser: 'Rock',     loserCls: s.rock     },
  { emoji: '✌️', winner: 'Scissors', winnerCls: s.scissors, loser: 'Paper',    loserCls: s.paper    },
]

export default function Footer() {
  return (
    <footer className={s.foot}>
      {RULES.map((r, i) => (
        <div key={i} className={s.rule}>
          <span className={s.ruleEmoji}>{r.emoji}</span>
          <b className={r.winnerCls}>{r.winner}</b>
          <span className={s.beats}>beats</span>
          <b className={r.loserCls}>{r.loser}</b>
          {i < RULES.length - 1 && <span className={s.sep}>·</span>}
        </div>
      ))}
    </footer>
  )
}
