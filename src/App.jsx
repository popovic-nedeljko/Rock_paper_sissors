import { useState } from 'react'
import LandingPage from './components/LandingPage/LandingPage'
import RPSArcade   from './components/RPSArcade/RPSArcade'

export default function App() {
  const [view, setView] = useState('landing')  // 'landing' | 'cpu'

  if (view === 'cpu') {
    return (
      <div className="game-view">
        <RPSArcade onBack={() => setView('landing')} />
      </div>
    )
  }

  return <LandingPage onPlayCPU={() => setView('cpu')} />
}
