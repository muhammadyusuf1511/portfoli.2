import { useEffect } from 'react'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }){
  useEffect(()=>{
    const onKey=e=>{ if(e.key==='Escape') onClose() }
    document.addEventListener('keydown',onKey)
    const prev=document.body.style.overflow
    document.body.style.overflow='hidden'
    return()=>{ document.removeEventListener('keydown',onKey); document.body.style.overflow=prev }
  },[onClose])

  if(!project) return null
  return(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-media"><img src={project.image} alt={project.title} /></div>
        <div className="modal-body">
          <span className="modal-cat">{project.category}</span>
          <h3>{project.title}</h3>
          <p className="modal-desc">{project.longDescription || project.description}</p>
          <div className="modal-tech">{project.technologies.map(t=> <span key={t}>{t}</span>)}</div>
          <div className="modal-actions">
            <a href={project.liveUrl} className="btn btn-primary">Live Demo →</a>
            <a href={project.githubUrl} className="btn btn-ghost">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  )
}
