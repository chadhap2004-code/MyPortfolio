import { Link } from 'react-router-dom'
import photo from '../assets/palak.png'
import { links, projects } from '../data/content.js'
import AskTable from '../component/AskTable.jsx'
import OffDuty from '../component/OffDuty.jsx'
import ProjectList from '../component/ProjectList.jsx'

export default function Home() {
  return (
    <>
      <header className="hero">
        <h1 className="name">Palak Chadha</h1>
        <img src={photo} width="357" height="310" alt="Palak outside a café in the evening, wearing a black sweatshirt" />
        <div className="intro">
          <p>
            I’m a computer engineering student at Thapar, graduating in 2027. I build search
            and language tools, and I like finding out where they get things wrong.
          </p>
          <p>
            <a href={links.resume}>Resume (PDF)</a>
            <Link to="/contact">Contact</Link>
          </p>
        </div>
      </header>

      <AskTable />

      <section className="page">
        <h2>Projects</h2>
        <ProjectList items={projects} />
      </section>

      <OffDuty />
    </>
  )
}
