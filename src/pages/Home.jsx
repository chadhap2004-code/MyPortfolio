import { PROJECTS } from "../data/data";
import { Link } from "react-router-dom";

function Home(){
    const featuredProjects = PROJECTS.slice(0,3);

    return(
        <div className="home">
            <section className="hero">
                <div className="hero-tag">Computer Engineering · Thapar University · 2027</div>
                <h1 className="hero-title">
                     Hi, I'm <span className="accent">Palak Chadha</span>
                </h1>
        <p className="hero-sub">
          Building frontend and ML projects. Interested in applied AI,
          product development, and shipping things that work.
        </p>  
        <div className="hero-btns">
          <Link to="/projects" className="btn primary">View Projects</Link>
          <Link to="/contact"  className="btn secondary">Get in touch</Link>
        </div>                      
            </section>

           <section className="stats-strip">
            {[
                {nums: '6+' , label:'Projects'},
                {nums: '10k' , label: 'Instagram followers'},
                {nums: '30'  ,label:'Day Of React'},
                {nums:'2027' , label:'Graduating'},
            ].map(s => (
                <div key={s.label} className="stat-item">
                    <span className="stat-num">{s.nums}</span>
                    <span className="stat-label">{s.label}</span>
                </div>
            ))}
            </section>  

            <section className="section">
                <div className="section-header">
                    <h2 className="section-title">Featured Projects</h2>
                     <Link to="/projects" className="see-all">See all →</Link>
                </div>
                <div className="projects-grid">
                    {featuredProjects.map(p => (
                        <Link key={p.id} to={`/projects/${p.id}`} className="project-card">
                            <div className="card-top">
                                <span className="tag">{p.tag}</span>
                            </div>
                            <h3 className="card-title">{p.title}</h3>
                            <p className="card-desc">{p.shortDesc}</p>
                            <div className="stack-row">
                            {p.stack.slice(0,3).map(s => (
                                <span key={s} className="stack-chip">{s}</span>
                            ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;