import { useState } from 'react'
import { Link } from 'react-router-dom'
import { askMe } from '../data/content.js'

export default function AskMe() {
  const [pick, setPick] = useState(0)
  const { answer, link } = askMe[pick]

  return (
    <section className="ask-me" aria-label="Ask me">
      <div className="choices">
        {askMe.map((q, i) => (
          <button key={q.question} aria-pressed={i === pick} onClick={() => setPick(i)}>{q.question}</button>
        ))}
      </div>
      <p aria-live="polite">
        {answer} {link && <Link to={link}>See it</Link>}
      </p>
    </section>
  )
}
