import s from './LandingPage.module.scss'

export default function GameCard({ game, onClick }) {
  const playable = game.status === 'play'

  return (
    <div
      className={`${s.card} ${s[`card--${game.color}`]} ${!playable ? s['card--locked'] : ''}`}
      onClick={playable ? onClick : undefined}
      role={playable ? 'button' : undefined}
      tabIndex={playable ? 0 : undefined}
      onKeyDown={playable ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {/* animated glow blob */}
      <div className={s.cardGlow} />

      {/* coming soon ribbon */}
      {!playable && <div className={s.ribbon}>Soon</div>}

      <div className={s.cardInner}>
        <div className={s.cardIcon}>{game.icon}</div>

        <div className={s.cardContent}>
          <div className={s.cardTitle}>{game.title}</div>
          <div className={s.cardSub}>{game.subtitle}</div>
          <p className={s.cardDesc}>{game.description}</p>
        </div>

        <div className={`${s.badge} ${playable ? s['badge--play'] : s['badge--soon']}`}>
          {playable ? '▶ PLAY NOW' : '⏳ COMING SOON'}
        </div>
      </div>
    </div>
  )
}
