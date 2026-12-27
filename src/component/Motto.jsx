import { useEffect, useState } from 'react'

const STEPS = 9

const look = (step) => {
  const t = step / STEPS
  return { fontWeight: Math.round(250 + t * 600), fontStretch: `${Math.round(75 + t * 40)}%` }
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const line = <>Trying to be the best person I can, <u>a little more</u> every day.</>

// The line grows bolder and wider by itself when the page opens. Tap to see it again.
export default function Motto() {
  const [step, setStep] = useState(() => (calm() ? STEPS : 0))

  useEffect(() => {
    if (step === STEPS) return
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 600 : 220)
    return () => clearTimeout(timer)
  }, [step])

  return (
    <button className="motto" onClick={() => setStep(calm() ? STEPS : 0)}>
      <span style={look(step)}>{line}</span>
      {/* Holds space for the biggest version so nothing below moves */}
      <span className="ghost" style={look(STEPS)} aria-hidden="true">{line}</span>
    </button>
  )
}
