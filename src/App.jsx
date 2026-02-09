import { useState, useEffect } from 'react'
import ValentineQuestion from './components/ValentineQuestion'
import ConfirmationScreen from './components/ConfirmationScreen'
import FloatingHearts from './components/FloatingHearts'
import Confetti from './components/Confetti'
import Sparkles from './components/Sparkles'
import BokehBackground from './components/BokehBackground'
import GlowRings from './components/GlowRings'
import './App.css'

function App() {
  const [noCount, setNoCount] = useState(0)
  const [confirmed, setConfirmed] = useState(false)
  const [name, setName] = useState('Dikri')
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const paramName = params.get('name')
    if (paramName) {
      setName(paramName)
    }
  }, [])

  const handleYes = () => {
    setShowConfetti(true)
    setConfirmed(true)
  }

  const handleNo = () => {
    setNoCount(prev => prev + 1)
  }

  return (
    <>
      <BokehBackground />
      <FloatingHearts />
      <Sparkles />
      <Confetti trigger={showConfetti} />

      <div className="app">
        <GlowRings />
        <div className={`card ${confirmed ? 'celebration' : ''}`}>
          {confirmed ? (
            <ConfirmationScreen name={name} />
          ) : (
            <ValentineQuestion
              name={name}
              noCount={noCount}
              onYes={handleYes}
              onNo={handleNo}
            />
          )}
        </div>
      </div>
    </>
  )
}

export default App
