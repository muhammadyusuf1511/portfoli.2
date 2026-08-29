import './ProjectCard.css'

export default function ProjectCard({ project, onOpen, featured }){
  return(
    <article className={`p-card ${featured?'featured':''}`} onClick={()=>onOpen(project)}>
      <div className="p-media">
        <img src={project.image} alt={project.title} loading="lazy" />
        <span className="p-cat">{project.category}</span>
        {featured && <span className="p-feat">Featured</span>}
      </div>
      <div className="p-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="p-tech">
          {project.technologies.map(t=> <span key={t}>{t}</span>)}
        </div>
        <div className="p-actions" onClick={e=>e.stopPropagation()}>
          <a href={project.liveUrl} className="p-btn primary" onClick={e=>e.preventDefault()}>Live Demo</a>
          <a href={project.githubUrl} className="p-btn" onClick={e=>e.preventDefault()}>GitHub</a>
        </div>
      </div>
    </article>
  )
}
