import { useState } from 'react'
import GameCard    from './GameCard'
import LoginModal  from '../LoginModal/LoginModal'
import s           from './LandingPage.module.scss'

const GAMES = [
  {
    id:          'tournament',
    icon:        '🏆',
    title:       'Tournament',
    subtitle:    'Compete for glory',
    description: 'Enter ranked brackets, survive elimination rounds, and claim the champion crown.',
    status:      'coming-soon',
    color:       'gold',
  },
  {
    id:          'cpu',
    icon:        '🤖',
    title:       'vs CPU',
    subtitle:    'Train your mind',
    description: 'Standard or Hard AI. First to 3, 5, or 10 wins takes it all. No mercy.',
    status:      'play',
    color:       'pink',
  },
  {
    id:          'online',
    icon:        '🌐',
    title:       '1v1 Online',
    subtitle:    'Challenge the world',
    description: 'Real-time battles against players worldwide. Rank up. Prove your skills.',
    status:      'coming-soon',
    color:       'cyan',
  },
]

const TICKER_ITEMS = [
  '✊ ROCK', '·', '✋ PAPER', '·', '✌️ SCISSORS', '·',
  '✊ ROCK', '·', '✋ PAPER', '·', '✌️ SCISSORS', '·',
  '✊ ROCK', '·', '✋ PAPER', '·', '✌️ SCISSORS', '·',
]

export default function LandingPage({ onPlayCPU }) {
  const [loginOpen, setLoginOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleCard = (id) => {
    if (id === 'cpu') onPlayCPU()
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={s.page}>

      {/* background layers */}
      <div className={s.bgGrid} />
      <div className={`${s.orb} ${s.orb1}`} />
      <div className={`${s.orb} ${s.orb2}`} />
      <div className={`${s.orb} ${s.orb3}`} />

      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <nav className={s.nav}>
        <div className={s.navLogo}>
          <div className={s.navLogoIcon}>⚡</div>
          <div className={s.navLogoName}>RPS ARCADE</div>
        </div>

        <div className={s.navRight}>
          <div className={`${s.navLinks} ${menuOpen ? s.navLinksOpen : ''}`}>
            <a className={s.navLink} href="#modes" onClick={closeMenu}>Modes</a>
            <a className={s.navLink} href="#modes" onClick={closeMenu}>Leaderboard</a>
          </div>
          <button className={s.loginBtn} onClick={() => setLoginOpen(true)}>
            <span>🔐</span> Login
          </button>
          <button
            className={`${s.hamburger} ${menuOpen ? s.hamburgerOpen : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className={s.hero}>
        <h1 className={s.heroTitle}>
          <span className={s.neonCyan}>Rock.</span>{' '}
          <span className={s.neonYellow}>Paper.</span>{' '}
          <span className={s.neonPink}>Scissors.</span>
        </h1>

        <p className={s.heroSub}>
          Three game modes. One legend.{' '}
          <span className={s.heroSubAccent}>Choose your battleground.</span>
        </p>

        <div className={s.heroStats}>
          <div className={s.heroStat}><span>10K+</span> Players</div>
          <div className={s.heroStatDivider} />
          <div className={s.heroStat}><span>3</span> Game Modes</div>
          <div className={s.heroStatDivider} />
          <div className={s.heroStat}><span>∞</span> Rematches</div>
        </div>
      </section>

      {/* ── GAME CARDS ───────────────────────────────────────────────────── */}
      <section className={s.cards} id="modes">
        <div className={s.cardsLabel}>Choose your mode</div>
        <div className={s.cardsGrid}>
          {GAMES.map(game => (
            <GameCard
              key={game.id}
              game={game}
              onClick={() => handleCard(game.id)}
            />
          ))}
        </div>
      </section>

      {/* ── TICKER ───────────────────────────────────────────────────────── */}
      <div className={s.tickerWrap}>
        <div className={s.tickerTrack}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className={item === '·' ? s.tickerDot : s.tickerItem}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── LOGIN MODAL ──────────────────────────────────────────────────── */}
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </div>
  )
}
