import { useReducer, useEffect, useCallback } from 'react'
import { cpuPick, BEATS } from '../constants/game'

// ─── state shape ───────────────────────────────────────────────────────────────

const initialState = {
  youScore:     0,
  cpuScore:     0,
  target:       3,
  difficulty:   'standard',
  history:      [],   // [{ y, c, r }]
  streak:       [],   // ['win'|'lose'|'draw']
  phase:        'idle',    // 'idle' | 'revealing' | 'revealed' | 'done'
  youChoice:    null,
  cpuChoice:    null,
  roundResult:  null,      // 'win' | 'lose' | 'draw'
  totalWins:    0,
  totalLosses:  0,
  totalDraws:   0,
}

// ─── reducer ───────────────────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {

    case 'START_REVEAL':
      return { ...state, phase: 'revealing', youChoice: action.youChoice, cpuChoice: null }

    case 'REVEAL': {
      const { youChoice, cpuChoice } = action
      let roundResult,
          youScore = state.youScore,
          cpuScore = state.cpuScore

      if (youChoice === cpuChoice)          { roundResult = 'draw' }
      else if (BEATS[youChoice] === cpuChoice) { roundResult = 'win';  youScore++ }
      else                                  { roundResult = 'lose'; cpuScore++ }

      const isDone      = youScore >= state.target || cpuScore >= state.target
      const totalWins   = state.totalWins   + (roundResult === 'win'  ? 1 : 0)
      const totalLosses = state.totalLosses + (roundResult === 'lose' ? 1 : 0)
      const totalDraws  = state.totalDraws  + (roundResult === 'draw' ? 1 : 0)

      return {
        ...state,
        youScore, cpuScore,
        streak:      [...state.streak,  roundResult],
        history:     [...state.history, { y: youChoice, c: cpuChoice, r: roundResult }],
        roundResult, youChoice, cpuChoice,
        phase: isDone ? 'done' : 'revealed',
        totalWins, totalLosses, totalDraws,
      }
    }

    case 'SET_DIFFICULTY':
      return { ...initialState, difficulty: action.difficulty, target: state.target,
               totalWins: state.totalWins, totalLosses: state.totalLosses, totalDraws: state.totalDraws }

    case 'SET_TARGET':
      return { ...initialState, target: action.target, difficulty: state.difficulty,
               totalWins: state.totalWins, totalLosses: state.totalLosses, totalDraws: state.totalDraws }

    case 'RESET':
      return { ...initialState, target: state.target, difficulty: state.difficulty,
               totalWins: state.totalWins, totalLosses: state.totalLosses, totalDraws: state.totalDraws }

    default:
      return state
  }
}

// ─── hook ──────────────────────────────────────────────────────────────────────

export function useRPSGame() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { phase, history, difficulty } = state

  const play = useCallback((move) => {
    if (phase === 'revealing' || phase === 'done') return
    const cpu = cpuPick(history, difficulty)
    dispatch({ type: 'START_REVEAL', youChoice: move })
    setTimeout(() => dispatch({ type: 'REVEAL', youChoice: move, cpuChoice: cpu }), 600)
  }, [phase, history, difficulty])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '1') play('rock')
      if (e.key === '2') play('paper')
      if (e.key === '3') play('scissors')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [play])

  return {
    state,
    play,
    setDifficulty: (d) => dispatch({ type: 'SET_DIFFICULTY', difficulty: d }),
    setTarget:     (t) => dispatch({ type: 'SET_TARGET',     target:     t }),
    reset:         ()  => dispatch({ type: 'RESET' }),
  }
}
