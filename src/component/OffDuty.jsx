import fixsy from '../assets/fixsy.png'
import { collab, funFacts, links, reels } from '../data/content.js'

export default function OffDuty() {
  return (
    <section className="page offduty">
      <h3 className="sub">When I’m not coding</h3>
      <div className="split">
        <div>
          <p className="insta"><a href={links.instagram}>@palak_c26</a></p>
          <p>
            I make Instagram reels about student life, and more than 9,000 people
            follow along. The ones that take off are usually the relatable ones.
          </p>
          <ul className="reels">
            {reels.map(([title, likes, url]) => (
              <li key={url}><a href={url}>{title}</a> {likes}</li>
            ))}
          </ul>
          <a className="collab" href={collab}>
            <img src={fixsy} width="286" height="295" alt="Fixsy MagninFix, a round magnetic mount on a ring stand" />
            <span>My collab with <b>Fixsy</b> for the MagninFix</span>
          </a>
        </div>
        <div className="facts-list">
          {funFacts.map(([question, answer]) => (
            <details key={question} name="fun-facts">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
