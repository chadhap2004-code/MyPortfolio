import { useState } from 'react'
import { Link } from 'react-router-dom'
import rows from '../data/transactions.json'

// Each row: [category, payment method, month, count, total amount, fraud count]
const COUNT = 3
const TOTAL = 4
const FRAUD = 5

const metrics = {
  total: { label: 'the total spend', sql: 'SUM(amount)', value: (r) => sum(r, TOTAL) },
  average: { label: 'the average payment', sql: 'AVG(amount)', value: (r) => sum(r, TOTAL) / sum(r, COUNT) },
  count: { label: 'the number of payments', sql: 'COUNT(*)', value: (r) => sum(r, COUNT) },
  fraud: { label: 'the fraud count', sql: 'SUM(is_fraud)', value: (r) => sum(r, FRAUD) },
}
const groups = {
  category: { label: 'category', col: 0, sql: 'category' },
  method: { label: 'payment method', col: 1, sql: 'payment_method' },
  month: { label: 'month', col: 2, sql: "strftime('%Y-%m', timestamp)" },
}
const methods = {
  all: 'any method',
  upi: 'UPI',
  credit_card: 'credit card',
  debit_card: 'debit card',
  netbanking: 'net banking',
}

function sum(list, i) {
  return list.reduce((n, r) => n + r[i], 0)
}

function nameOf(key, group) {
  if (group === 'method') return methods[key]
  if (group === 'month') {
    return new Date(`${key}-15`).toLocaleString('en', { month: 'long' })
  }
  return key
}

function run(metric, group, method) {
  const buckets = {}
  for (const r of rows) {
    if (method !== 'all' && r[1] !== method) continue
    ;(buckets[r[groups[group].col]] ??= []).push(r)
  }
  const out = Object.entries(buckets).map(([key, r]) => ({ key, value: metrics[metric].value(r) }))
  return group === 'month'
    ? out.sort((a, b) => a.key.localeCompare(b.key))
    : out.sort((a, b) => b.value - a.value)
}

function toSql(metric, group, method) {
  const g = groups[group].sql
  return [
    `SELECT ${g}, ${metrics[metric].sql}`,
    'FROM transactions',
    method !== 'all' && `WHERE payment_method = '${method}'`,
    `GROUP BY ${g}`,
    group === 'month' ? 'ORDER BY 1' : 'ORDER BY 2 DESC',
  ].filter(Boolean).join('\n')
}

function Pick({ label, value, onChange, options }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  )
}

export default function AskTable() {
  const [metric, setMetric] = useState('fraud')
  const [group, setGroup] = useState('category')
  const [method, setMethod] = useState('all')

  const result = run(metric, group, method)
  const max = Math.max(...result.map((r) => r.value))
  const labels = (o) => Object.entries(o).map(([k, v]) => [k, v.label])

  return (
    <section className="ask" aria-label="Ask the transactions table">
      <div className="ask-in">
        <p className="sentence">
          Show me{' '}
          <Pick label="Measure" value={metric} onChange={setMetric} options={labels(metrics)} />
          {' '}by{' '}
          <Pick label="Group by" value={group} onChange={setGroup} options={labels(groups)} />
          {' '}for payments by{' '}
          <Pick label="Payment method" value={method} onChange={setMethod} options={Object.entries(methods)} />
        </p>
        <div className="ask-out">
          <div>
            <pre>{toSql(metric, group, method)}</pre>
            <p className="note">
              Change the underlined words. This is the made-up data behind my{' '}
              <Link to="/projects/text-to-sql">Text-to-SQL project</Link>: 10,000 transactions,
              added up here in your browser. In the full app you type the question and Gemini
              writes the query.
            </p>
          </div>
          <table className="bars">
            <caption className="sr">Query result</caption>
            <tbody>
              {result.map((r) => (
                <tr key={r.key}>
                  <th scope="row">{nameOf(r.key, group)}</th>
                  <td className="track">
                    <div className="bar" style={{ width: `${(r.value / max) * 100}%` }} />
                  </td>
                  <td className="num">{Math.round(r.value).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
