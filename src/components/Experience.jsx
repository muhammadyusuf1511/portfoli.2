import experience from '../data/experience.js'
import './Experience.css'

export default function Experience(){
  return(
    <section id="experience" className="section exp">
      <div className="container">
        <span className="section-label">MY JOURNEY</span>
        <h2 className="section-heading">My Development <em>Journey</em></h2>
        <p className="section-desc">From foundations to React — and beyond toward full-stack.</p>

        <div className="timeline">
          <span className="tline" aria-hidden="true" />
          {experience.map(e=>(
            <div key={e.year} className={`titem ${e.current?'current':''}`}>
              <span className="dot"><i /></span>
              <div className="tcard">
                <span className="tyear">{e.year}</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
