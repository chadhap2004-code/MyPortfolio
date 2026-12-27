import { useState } from 'react'
import { practice, projects } from '../data/content.js'
import ProjectList from '../component/ProjectList.jsx'

const techs = [...new Set(projects.flatMap((p) => p.stack))]

export default function Projects() {
  const [tech, setTech] = useState(null)
  const shown = tech ? projects.filter((p) => p.stack.includes(tech)) : projects

  return (
    <div className="page">
      <h2 className="title">Projects</h2>
      <div className="choices" role="group" aria-label="Filter by technology">
        <button aria-pressed={!tech} onClick={() => setTech(null)}>Everything</button>
        {techs.map((t) => (
          <button key={t} aria-pressed={t === tech} onClick={() => setTech(t === tech ? null : t)}>{t}</button>
        ))}
      </div>
      <ProjectList items={shown} />

      <details>
        <summary>Small React exercises from when I was learning</summary>
        <ul className="practice">
          {practice.map(([name, topic]) => <li key={name}>{name} <span>{topic}</span></li>)}
        </ul>
      </details>
    </div>
  )
}
