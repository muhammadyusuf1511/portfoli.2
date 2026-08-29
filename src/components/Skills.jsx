import skills from '../data/skills.js'
import './Skills.css'

export default function Skills(){
  return(
    <section id="skills" className="section">
      <div className="container">
        <span className="section-label">MY SKILLS</span>
        <h2 className="section-heading">Technologies I <em>work with.</em></h2>
        <p className="section-desc">A focused toolkit for building fast, accessible and delightful interfaces.</p>

        <div className="skills-grid">
          {skills.map(s=>(
            <article key={s.name} className="skill-card">
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-cat">{s.cat}</div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
