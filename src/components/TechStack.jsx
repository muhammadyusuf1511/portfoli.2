import { techGroups } from '../data/skills.js'
import './TechStack.css'

function Group({ title, items }){
  return(
    <div className="tg">
      <div className="tg-title">{title}</div>
      <div className="tg-items">
        {items.map(t=> <span key={t} className="pill">{t}</span>)}
      </div>
    </div>
  )
}

export default function TechStack(){
  return(
    <section className="section tech">
      <div className="container">
        <div className="tech-panel">
          <div className="tech-head">
            <h3>Stack &amp; Focus</h3>
            <p>Carefully chosen tools for speed, quality and maintainability.</p>
          </div>
          <div className="tech-groups">
            <Group title="Frontend" items={techGroups.frontend} />
            <Group title="Tools" items={techGroups.tools} />
            <Group title="Currently Learning" items={techGroups.learning} />
          </div>
        </div>
      </div>
    </section>
  )
}
