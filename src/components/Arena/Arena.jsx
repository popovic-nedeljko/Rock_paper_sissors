import s from './Arena.module.scss'
import { EMOJI } from '../../constants/game'

export default function Arena({ phase, youChoice, cpuChoice, roundResult }) {
  const youDisplay = getDisplay(phase, youChoice, 'you', s)
  const cpuDisplay = getDisplay(phase, cpuChoice, 'cpu', s)

  const youClass = buildFighterClass(s, 'you', roundResult, phase)
  const cpuClass = buildFighterClass(s, 'cpu', roundResult, phase)

  return (
    <div className={s.arena}>
      <div className={s.fighter}>
        <div className={`${s.name} ${s.nameYou}`}>You</div>
        <div className={youClass}>{youDisplay}</div>
      </div>

      <div className={s.vsCenter}>
        <div className={s.vsRing}>
          <span className={s.vsText}>VS</span>
        </div>
      </div>

      <div className={s.fighter}>
        <div className={`${s.name} ${s.nameCpu}`}>CPU</div>
        <div className={cpuClass}>{cpuDisplay}</div>
      </div>
    </div>
  )
}

// ─── helpers ───────────────────────────────────────────────────────────────────

function getDisplay(phase, choice, side, s) {
  const idleEmoji = side === 'you' ? '🥷' : '🤖'
  if (phase === 'idle') return idleEmoji
  if (phase === 'revealing') {
    const src = side === 'you' ? EMOJI[choice] : '🤖'
    return <span className={s.thinking}>{src}</span>
  }
  return <span className={s.popIn}>{EMOJI[choice]}</span>
}

function buildFighterClass(s, side, roundResult, phase) {
  const base  = side === 'you' ? `${s.display} ${s.displayYou}` : `${s.display} ${s.displayCpu}`
  const won   = (side === 'you' && roundResult === 'win')  || (side === 'cpu' && roundResult === 'lose')
  const lost  = (side === 'you' && roundResult === 'lose') || (side === 'cpu' && roundResult === 'win')
  const shown = phase !== 'revealing'

  if (won  && shown) return `${base} ${s.winner} ${side === 'you' ? s.winnerYou : s.winnerCpu}`
  if (lost && shown) return `${base} ${s.loser}  ${side === 'you' ? s.shk : ''}`
  return base
}
