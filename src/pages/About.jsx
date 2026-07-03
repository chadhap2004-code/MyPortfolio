import { Link } from 'react-router-dom';
import { SKILLS } from '../data/data';

function About() {
  return (
    <div className="page-content about-page">

      <div className="about-hero">
        <div className="about-avatar">P</div>
        <div>
          <h1 className="page-title">Palak Chadha</h1>
          <p className="page-sub">Computer Engineering · Thapar University · Batch 2027</p>
        </div>
      </div>

      <section className="about-section">
        <h2>About me</h2>
        <p>
          I'm a CE student building frontend and ML projects while preparing for campus placements.
          My work spans NLP models (BioBERT for medical triage), React applications,
          and content creation on Instagram where I share student lifestyle and tech content.
        </p>
        <p>
          I learn best by building — my 30-day React series is a example of how I approach
          new technologies: one concept, one project, every day until it sticks.
        </p>
      </section>

      <section className="about-section">
        <h2>Skills</h2>
        <div className="skills-grid">
          {SKILLS.map(group => (
            <div key={group.category} className="skill-group">
              <h3>{group.category}</h3>
              <div className="chips">
                {group.items.map(item => (
                  <span key={item} className="stack-chip">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>Currently</h2>
        <ul className="currently-list">
          <li>Completing 30 Days of React</li>
          <li>Building RAG capstone project</li>
          <li>Preparing for campus placements 2027</li>
          <li>Growing Instagram to 15K followers</li>
        </ul>
      </section>

      <Link to="/contact" className="btn primary">Get in touch →</Link>

    </div>
  );
}

export default About;