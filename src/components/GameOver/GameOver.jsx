import s from './GameOver.module.scss'

export default function GameOver({ youScore, cpuScore, target, onPlayAgain }) {
  const won = youScore >= target

  return (
    <div className={s.overlay}>
      <div className={s.trophy}>{won ? '🏆' : '💀'}</div>

      <div className={`${s.title} ${won ? s.victory : s.defeat}`}>
        {won ? 'VICTORY' : 'DEFEAT'}
      </div>

      <div className={s.final}>
        <span className={s.scoreYou}>{youScore}</span>
        <span className={s.vs}>VS</span>
        <span className={s.scoreCpu}>{cpuScore}</span>
      </div>

      <div className={s.sub}>
        {won
          ? `Champion · best of ${target * 2 - 1}`
          : `Try again · best of ${target * 2 - 1}`}
      </div>

      <button className={s.playBtn} onClick={onPlayAgain}>▶ Play Again</button>
    </div>
  )
}
