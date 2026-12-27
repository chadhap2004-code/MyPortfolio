import { useState } from 'react'

const LINE = 'Trying to be the best person I can, a little more every day.'
const DAYS = 10

// Each tap is a day: the line gets a little bolder and wider until day 10.
const look = (day) => {
  const t = (day - 1) / (DAYS - 1)
  return { fontWeight: Math.round(250 + t * 600), fontStretch: `${Math.round(75 + t * 40)}%` }
}

export default function Motto() {
  const [day, setDay] = useState(1)
  const done = day === DAYS

  return (
    <div className="motto">
      <button onClick={() => setDay(done ? 1 : day + 1)}>
        <span style={look(day)}>{LINE}</span>
        {/* Holds space for the biggest version so nothing below moves */}
        <span className="ghost" style={look(DAYS)} aria-hidden="true">{LINE}</span>
      </button>
      <p aria-live="polite">
        {day === 1 && 'Day 1. Tap the line.'}
        {day > 1 && !done && `Day ${day}`}
        {done && `Day ${DAYS}. A little every day adds up.`}
      </p>
    </div>
  )
}
