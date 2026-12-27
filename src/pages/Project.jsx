import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content.js'
import Compare from '../component/Compare.jsx'
import Matcher from '../component/Matcher.jsx'
import Validator from '../component/Validator.jsx'

const demos = {
  recall: <Compare key="recall" kind="recall" />,
  triage: <Compare key="triage" kind="triage" />,
  validator: <Validator />,
  match: <Matcher />,
}

export default function Project() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) {
    return (
      <div className="page">
        <h1>No such project</h1>
        <p><Link to="/projects">See all projects</Link></p>
      </div>
    )
  }
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <article className="page">
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <div className="split">
        <div className="prose">
          {p.body.map((text) => <p key={text}>{text}</p>)}
          <p>Built with {p.stack.join(', ')}.</p>
          <p><a href={p.github}>Code on GitHub</a></p>
        </div>
        {demos[p.demo]}
      </div>
      <p className="next">Next project: <Link to={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  )
}
