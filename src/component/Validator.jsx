import { useState } from 'react'

const allowed = ['customers', 'transactions']
const forbidden = ['insert', 'update', 'delete', 'drop', 'alter', 'create', 'truncate', 'attach', 'pragma', 'replace']

const examples = [
  'SELECT city, COUNT(*) FROM customers GROUP BY city',
  'DROP TABLE customers',
  'SELECT * FROM users',
  'SELECT 1 FROM customers; DELETE FROM transactions',
]

function check(sql) {
  const text = sql.toLowerCase()
  const tables = [...text.matchAll(/\b(?:from|join)\s+([a-z_]\w*)/g)].map((m) => m[1])
  const badWord = forbidden.find((w) => new RegExp(`\\b${w}\\b`).test(text))
  const badTable = tables.find((t) => !allowed.includes(t))
  return [
    ['Starts with SELECT', /^\s*select\b/.test(text)],
    [badWord ? `Contains ${badWord.toUpperCase()}` : 'No words that change data', !badWord],
    [
      badTable ? `“${badTable}” isn’t an allowed table`
        : tables.length ? 'Only reads customers or transactions' : 'Doesn’t read an allowed table',
      tables.length > 0 && !badTable,
    ],
  ]
}

export default function Validator() {
  const [sql, setSql] = useState(examples[0])
  const checks = check(sql)
  const ok = checks.every(([, pass]) => pass)

  return (
    <section className="demo">
      <h2>Try to get a bad query through</h2>
      <label htmlFor="sql">SQL query</label>
      <textarea id="sql" className="mono" rows={3} spellCheck={false} value={sql} onChange={(e) => setSql(e.target.value)} />
      <div className="choices">
        {examples.map((e) => (
          <button key={e} className="mono" aria-pressed={e === sql} onClick={() => setSql(e)}>{e}</button>
        ))}
      </div>
      <div aria-live="polite">
        <ul className="checks">
          {checks.map(([text, pass], i) => (
            <li key={i} className={pass ? '' : 'fail'}><b>{pass ? 'Pass' : 'Fail'}</b> {text}</li>
          ))}
        </ul>
        <p className="score"><b>{ok ? 'Allowed' : 'Blocked'}</b></p>
      </div>
      <p className="note">
        A small browser version of the validator idea. Nothing here is executed. In the app, the
        read-only connection is still there if a query slips past.
      </p>
    </section>
  )
}
