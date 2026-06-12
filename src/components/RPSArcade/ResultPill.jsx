import s from './RPSArcade.module.scss'

const MESSAGES = {
  idle:      { text: 'Pick your weapon',      cls: s.idle },
  revealing: { text: 'Revealing…',            cls: s.idle },
  win:       { text: '🏆 You take the round!', cls: s.win  },
  lose:      { text: '💀 CPU takes the round!', cls: s.lose },
  draw:      { text: '🤝 Draw!',               cls: s.draw },
}

export default function ResultPill({ phase, roundResult }) {
  const key = phase === 'idle' || phase === 'revealing' ? phase : roundResult
  const { text, cls } = MESSAGES[key] ?? MESSAGES.idle

  return (
    <div className={s.resultZone}>
      <div className={`${s.pill} ${cls}`}>{text}</div>
    </div>
  )
}
