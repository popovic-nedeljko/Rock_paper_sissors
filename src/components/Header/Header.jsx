import s from './Header.module.scss'

export default function Header({ totalWins, totalDraws, totalLosses, onBack }) {
  return (
    <header className={s.head}>
      {onBack && (
        <button className={s.backBtn} onClick={onBack}>← Back</button>
      )}

      <div className={s.stats}>
        <Stat icon="🏆" value={totalWins}   label="Wins"   mod={s.statWin}  />
        <Stat icon="🤝" value={totalDraws}  label="Draws"  mod={s.statDraw} />
        <Stat icon="💀" value={totalLosses} label="Losses" mod={s.statLose} />
      </div>
    </header>
  )
}

function Stat({ icon, value, label, mod }) {
  return (
    <div className={`${s.stat} ${mod}`}>
      <span className={s.statIcon}>{icon}</span>
      <div>
        <div className={s.statVal}>{value}</div>
        <div className={s.statLbl}>{label}</div>
      </div>
    </div>
  )
}
