export const MOVES    = ['rock', 'paper', 'scissors']
export const BEATS    = { rock: 'scissors', scissors: 'paper', paper: 'rock' }
export const EMOJI    = { rock: '✊', paper: '✋', scissors: '✌️' }
export const TIPS     = { rock: 'Crushes scissors', paper: 'Covers rock', scissors: 'Cuts paper' }

export function cpuPick(history, difficulty) {
  if (difficulty === 'hard' && history.length >= 3) {
    const last3  = history.slice(-3).map(h => h.y)
    const cnt    = { rock: 0, paper: 0, scissors: 0 }
    last3.forEach(m => cnt[m]++)
    const likely  = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0]
    const counter = { rock: 'paper', paper: 'scissors', scissors: 'rock' }
    return Math.random() < 0.7 ? counter[likely] : MOVES[Math.floor(Math.random() * 3)]
  }
  return MOVES[Math.floor(Math.random() * 3)]
}
