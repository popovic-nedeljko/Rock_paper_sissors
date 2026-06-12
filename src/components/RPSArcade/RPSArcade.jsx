import { useRPSGame }   from '../../hooks/useRPSGame'
import Header           from '../Header/Header'
import ScoreRail        from '../ScoreRail/ScoreRail'
import Arena            from '../Arena/Arena'
import WeaponCards      from '../WeaponCards/WeaponCards'
import StreakDots       from '../StreakDots/StreakDots'
import ControlDeck      from '../ControlDeck/ControlDeck'
import GameOver         from '../GameOver/GameOver'
import Footer           from '../Footer/Footer'
import ResultPill       from './ResultPill'
import s                from './RPSArcade.module.scss'

export default function RPSArcade({ onBack }) {
  const { state, play, setDifficulty, setTarget, reset } = useRPSGame()
  const {
    youScore, cpuScore, target, difficulty,
    streak, phase, youChoice, cpuChoice, roundResult,
    totalWins, totalLosses, totalDraws,
  } = state

  return (
    <div className={s.arc}>
      {onBack && (
        <button className={s.backBtn} onClick={onBack}>← Back</button>
      )}
      <Header
        totalWins={totalWins}
        totalDraws={totalDraws}
        totalLosses={totalLosses}
      />

      <ScoreRail
        youScore={youScore}
        cpuScore={cpuScore}
        target={target}
      />

      <Arena
        phase={phase}
        youChoice={youChoice}
        cpuChoice={cpuChoice}
        roundResult={roundResult}
      />

      <ResultPill phase={phase} roundResult={roundResult} />

      <StreakDots streak={streak} target={target} />

      <WeaponCards phase={phase} onPlay={play} />

      <ControlDeck
        difficulty={difficulty}
        target={target}
        onSetDifficulty={setDifficulty}
        onSetTarget={setTarget}
        onReset={reset}
      />

      <Footer />

      {phase === 'done' && (
        <GameOver
          youScore={youScore}
          cpuScore={cpuScore}
          target={target}
          onPlayAgain={reset}
        />
      )}
    </div>
  )
}
