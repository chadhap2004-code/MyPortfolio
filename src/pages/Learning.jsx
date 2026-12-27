import { Link } from 'react-router-dom'
import { studying } from '../data/content.js'

export default function Learning() {
  return (
    <div className="page">
      <h1>Daily AI concepts</h1>
      <p className="lead">I learn one small AI concept a day and keep them all here.</p>
      <ol className="days">
        {studying.map(([topic, note], i) => (
          <li key={topic}>
            <span>Day {i + 1}</span>
            <h2>{topic}</h2>
            <p>{note}</p>
          </li>
        ))}
      </ol>
      <p className="next"><Link to="/about">Back to About</Link></p>
    </div>
  )
}
