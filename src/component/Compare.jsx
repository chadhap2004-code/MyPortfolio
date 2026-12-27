import { useState } from 'react'

const sets = {
  recall: {
    title: 'What reranking changed',
    unit: 'Recall@5',
    note: 'Each dot is one point out of 100. Recall@5 is how much of the relevant text shows up in the first five results.',
    options: [
      { name: 'Before reranking', score: 67, text: '0.67' },
      { name: 'After reranking', score: 81, text: '0.81' },
    ],
  },
  triage: {
    title: 'How the two models did',
    unit: 'test accuracy',
    note: 'Each dot is one point out of 100. Macro F1 was 76% for the BiLSTM and 88% for BioBERT.',
    options: [
      { name: 'BiLSTM + GloVe', score: 78, text: '78%' },
      { name: 'BioBERT', score: 89, text: '89%' },
    ],
  },
}

export default function Compare({ kind }) {
  const { title, unit, note, options } = sets[kind]
  const [pick, setPick] = useState(0)
  const { score, text } = options[pick]
  const base = options[0].score

  return (
    <section className="demo">
      <h2>{title}</h2>
      <div className="choices">
        {options.map((o, i) => (
          <button key={o.name} aria-pressed={i === pick} onClick={() => setPick(i)}>{o.name}</button>
        ))}
      </div>
      <p className="score" aria-live="polite"><b>{text}</b> {unit}</p>
      <div className="dots" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <i key={i} className={i < score ? (i >= base ? 'on gain' : 'on') : ''} />
        ))}
      </div>
      <p className="note">{note}</p>
    </section>
  )
}
