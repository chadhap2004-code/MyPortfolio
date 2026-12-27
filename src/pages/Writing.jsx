import { Link } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function Writing() {
  return (
    <div className="page">
      <h1>Writing</h1>
      <ul className="rows">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link className="row two" to={`/writing/${p.slug}`}>
              <h3>{p.title}</h3>
              <span>{p.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
