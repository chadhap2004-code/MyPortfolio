import { Link } from 'react-router-dom'

export default function ProjectList({ items }) {
  return (
    <ul className="rows">
      {items.map((p) => (
        <li key={p.slug}>
          <Link className="row" to={`/projects/${p.slug}`}>
            <h3>
              {p.title}
              {p.favourite && <small>my favourite</small>}
            </h3>
            <span>{p.summary}</span>
            <span className="result">{p.result}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
