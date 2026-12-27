import { Link } from 'react-router-dom'
import { links, skills } from '../data/content.js'

export default function About() {
  return (
    <div className="page">
      <h2 className="title">About</h2>
      <div className="split">
        <div className="prose">
          <p>
            I’m from Kapurthala and study computer engineering at Thapar Institute in Patiala.
            Most of my projects are about language: searching medical papers, sorting symptoms,
            turning questions into SQL.
          </p>
          <p>
            The one that changed my direction was <Link to="/projects/offgrid-onco">OffGrid Onco</Link>,
            a search tool for cancer research. Working on it is when I started enjoying AI and ML,
            and it’s what I want to keep doing.
          </p>
          <p>
            Right now I’m learning about agentic AI. I’ve also started learning one small AI
            concept every day.
          </p>
          <p>
            I learn by building. When I started React I made one small project a day, one
            concept at a time, until it stuck.
          </p>
          <p>
            I also make content about student life
            on <a href={links.instagram}>Instagram</a>, where more than 9,000 people follow along.
            And I’m a huge Bollywood fan.
          </p>
          <p><a href={links.resume}>Resume (PDF)</a></p>
        </div>
        <div className="background">
          <h3>Education</h3>
          <dl className="facts">
            <dt>Thapar Institute</dt>
            <dd>B.E. in Computer Engineering, CGPA 8.68/10, expected June 2027</dd>
            <dt>Bawa Lalvani Public School</dt>
            <dd>Class XII, 94.17% (2023). Class X, 94.6% (2021)</dd>
          </dl>

          <h3>What I work with</h3>
          <dl className="facts">
            {skills.map(([name, items]) => (
              <div key={name}><dt>{name}</dt><dd>{items}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
