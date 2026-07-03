import { Link } from "react-router-dom";
import { useState } from "react";
import { PROJECTS } from "../data/data";

const ALL_TAGS = ['All' , ...new Set(PROJECTS.map(p => p.tag))];

function Projects(){
    const [activeTag , setActiveTag] = useState('All');

    const filtered = activeTag === 'All' ? PROJECTS : PROJECTS.filter(p => p.tag === activeTag);

    return(
        <div className="page-content">
            <div className="page-header">
                <h1 className="page-title">Projects</h1>
                <p className="page-sub">ML model , React Apps , and more</p>
            </div>
            <div className="filter-row">
                {ALL_TAGS.map(tag => (
                <button key ={tag} className={`filter-btn ${activeTag === tag ? 'active' : ''}`}  onClick={() => setActiveTag(tag)}>
                    {tag}
                </button>
                ))}
            </div>

            <div className="projects-grid">
                {filtered.map(p => (
                    <Link key={p.id} to={`/projects/${p.id}`} className="project-card">
                        <div className="card-top">
                            <span className="tag">{p.tag}</span>
                            
                        </div>

                        <h3 className="card-title">{p.title}</h3>
                        <p className="card-desc">{p.shortDesc}</p>
                        <div className="stack-row">
                            {p.stack.map(s => (
                                <span key = {s} className="stack-chip">{s}</span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );

}

export default Projects;