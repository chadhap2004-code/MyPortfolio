import { useState } from 'react'
import { resumeText } from '../data/content.js'

const stop = new Set(`a an and are as at be by can for from has have if in into is it its of on or our
that the their then they this to was we were will with you your who what how all any not but more than
about across also such using use used work working looking join team role job strong good great ability
experience years year skills knowledge understanding must should plus etc including we're you'll
intern internship build building ship results through useful looking candidate ideal responsibilities requirements preferred`.split(/\s+/))

const example = `Machine learning intern. You will build retrieval and NLP pipelines in Python, evaluate transformer models, and ship results through REST APIs. Experience with SQL, React or Node.js is useful. Docker and AWS are a plus.`

function counts(text) {
  const words = text.toLowerCase().match(/[a-z][a-z0-9+#]*(?:[.-][a-z0-9]+)*/g) ?? []
  const map = new Map()
  for (const w of words) {
    if (stop.has(w) || (w.length < 2 && w !== 'c')) continue
    map.set(w, (map.get(w) ?? 0) + 1)
  }
  return map
}

const mine = counts(resumeText)

function compare(job) {
  const theirs = counts(job)
  // Smoothed IDF over two documents: shared words weigh 1, others ln(3/2) + 1.
  const idf = (w) => (mine.has(w) && theirs.has(w) ? 1 : Math.log(1.5) + 1)
  const length = (m) => Math.sqrt([...m].reduce((n, [w, c]) => n + (c * idf(w)) ** 2, 0))
  let dot = 0
  for (const [w, c] of theirs) if (mine.has(w)) dot += c * mine.get(w)
  const words = [...theirs].sort((a, b) => b[1] - a[1]).map(([w]) => w)
  return {
    score: theirs.size ? dot / (length(mine) * length(theirs)) : 0,
    found: words.filter((w) => mine.has(w)),
    missing: words.filter((w) => !mine.has(w)),
  }
}

export default function Matcher() {
  const [job, setJob] = useState('')
  const { score, found, missing } = compare(job)

  return (
    <section className="demo">
      <h2>Check my resume against your job</h2>
      <label htmlFor="job">Job description</label>
      <textarea id="job" rows={7} value={job} onChange={(e) => setJob(e.target.value)} placeholder="Paste a job description" />
      <div className="choices">
        <button onClick={() => setJob(example)}>Use an example</button>
        {job && <button onClick={() => setJob('')}>Clear</button>}
      </div>
      {job.trim() && (
        <div aria-live="polite">
          <p className="score"><b>{score.toFixed(2)}</b> cosine similarity</p>
          <h3>On my resume</h3>
          <p>{found.slice(0, 30).join(', ') || 'No matching words'}</p>
          <h3>Not on it</h3>
          <p>{missing.slice(0, 30).join(', ') || 'Nothing missing'}</p>
        </div>
      )}
      <p className="note">
        The text stays in your browser. This only matches exact words, so “model” and “models”
        count as different, and the word lists tell you more than the score does.
      </p>
    </section>
  )
}
