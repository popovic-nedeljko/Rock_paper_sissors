import s from './Header.module.scss'

export default function Header({ totalWins, totalDraws, totalLosses }) {
  return (
    <header className={s.head}>
      <div className={s.brand}>
        <div className={s.brandLogo}>⚡</div>
        <div className={s.brandText}>
          <div className={s.brandName}>RPS ARCADE</div>
          <div className={s.brandSub}>Neon Edition · v2</div>
        </div>
      </div>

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
