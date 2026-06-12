import s from './ScoreRail.module.scss'

export default function ScoreRail({ youScore, cpuScore, target }) {
  const pctYou = Math.min(50, (youScore / target) * 50)
  const pctCpu = Math.min(50, (cpuScore / target) * 50)

  return (
    <div className={s.rail}>
      <span className={`${s.side} ${s.sideYou}`}>You</span>
      <span className={`${s.score} ${s.scoreYou}`}>{youScore}</span>

      <div className={s.track}>
        <div className={s.fillYou} style={{ width: `${pctYou}%` }} />
        <div className={s.fillCpu} style={{ width: `${pctCpu}%` }} />
        <div className={s.center} />
      </div>

      <span className={`${s.score} ${s.scoreCpu}`}>{cpuScore}</span>
      <span className={`${s.side} ${s.sideCpu}`}>CPU</span>
    </div>
  )
}
