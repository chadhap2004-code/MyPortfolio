import { useState } from 'react'
import { Link } from 'react-router-dom'
import { studying } from '../data/content.js'

const SHOWN = 5 // the latest few days; the full list is on /learning
const recent = studying.map(([topic, note], i) => ({ day: i + 1, topic, note })).slice(-SHOWN)

export default function Studying() {
  const [pick, setPick] = useState(recent.at(-1))

  return (
    <section className="studying" aria-label="Daily AI concepts">
      <h3>Daily AI concepts</h3>
      <p>I’m learning one small AI concept a day. Pick a day.</p>
      <div className="choices">
        {recent.map((r) => (
          <button key={r.day} aria-pressed={r === pick} onClick={() => setPick(r)}>Day {r.day}</button>
        ))}
      </div>
      <div className="lesson" aria-live="polite">
        <b>{pick.topic}</b>
        <p>{pick.note}</p>
      </div>
      <p className="all-days"><Link to="/learning">See everything I’ve studied</Link></p>
    </section>
  )
}
