import { useState } from 'react'
import projects from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import './Projects.css'

const filters=["All","React","JavaScript","UI/UX","Web Apps"]

export default function Projects(){
  const [active,setActive]=useState("All")
  const [selected,setSelected]=useState(null)

  const filtered = active==="All" ? projects : projects.filter(p=> p.category===active)

  return(
    <section id="projects" className="section">
      <div className="container">
        <span className="section-label">MY WORK</span>
        <div className="projects-head">
          <div>
            <h2 className="section-heading">Selected <em>Projects</em></h2>
            <p className="section-desc">A selection of projects I&apos;ve built while learning and developing my skills.</p>
          </div>
          <div className="filters" role="tablist" aria-label="Project filters">
            {filters.map(f=>(
              <button key={f} role="tab" aria-selected={active===f} className={active===f?'active':''} onClick={()=>setActive(f)}>{f}</button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map(p=>(
            <ProjectCard key={p.id} project={p} onOpen={setSelected} featured={p.featured && active==="All"} />
          ))}
        </div>
        {filtered.length===0 && <p className="empty">No projects in this category yet.</p>}
      </div>
      {selected && <ProjectModal project={selected} onClose={()=>setSelected(null)} />}
    </section>
  )
}
