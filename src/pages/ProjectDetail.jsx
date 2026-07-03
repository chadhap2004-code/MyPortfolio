import { useParams , Link , useNavigate } from "react-router-dom";
import { PROJECTS } from "../data/data";

function ProjectDetail(){
    const {id} = useParams();
    const navigate = useNavigate();
    const project = PROJECTS.find(p => p.id === Number(id));

    if(!project){
        return(     
     <div className="page-content not-found">
        <h1>Project not found</h1>
        <Link to="/projects" className="btn primary">← Back to projects</Link>
      </div>

        );
    }

    return(
         <div className="page-content detail-page">

      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-header">
        <span className="tag">{project.tag}</span>
        <h1 className="page-title">{project.title}</h1>
        <p className="page-sub">{project.shortDesc}</p>
      </div>

      <p className="detail-body">{project.longDesc}</p>

       <div className="detail-stack">
        <h3>Tech Stack</h3>
        <div className="stack-row">
          {project.stack.map(s => (
            <span key={s} className="stack-chip large">{s}</span>
          ))}
        </div>
      </div>

       <div className="detail-links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="btn primary">
            GitHub ↗
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="btn secondary">
            Live Demo ↗
          </a>
        )}
      </div>

       <div className="more-projects">
        <h3>Other projects</h3>
        <div className="more-grid">
          {PROJECTS.filter(p => p.id !== Number(id)).slice(0, 3).map(p => (
            <Link key={p.id} to={`/projects/${p.id}`} className="more-card">
              <span className="tag small">{p.tag}</span>
              <p className="more-title">{p.title}</p>
            </Link>
          ))}
        </div>
      </div>

    </div>
    );
}

export default ProjectDetail;