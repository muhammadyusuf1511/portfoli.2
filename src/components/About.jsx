import './About.css'

export default function About(){
  return(
    <section id="about" className="section about">
      <div className="container">
        <span className="section-label">ABOUT ME</span>
        <div className="about-grid">
          <div>
            <h2 className="section-heading">Building interfaces<br />with code and <em>creativity.</em></h2>
            <p className="about-p">I&apos;m a passionate frontend developer focused on building modern, responsive and user-friendly web applications. I enjoy turning ideas and designs into functional digital experiences and continuously improving my development skills.</p>
            <p className="about-p muted">My focus is React, JavaScript, UI development and responsive design. I love working with modern web technologies and I&apos;m steadily moving toward full-stack development — learning backend fundamentals, APIs and scalable architecture while staying obsessed with details, performance and polish.</p>
            <div className="about-tags">
              <span>React</span><span>JavaScript</span><span>UI Engineering</span><span>Responsive</span>
            </div>
          </div>
          <div className="stats">
            <div className="stat"><span className="num">01+</span><span className="label">Years Learning</span></div>
            <div className="stat"><span className="num">10+</span><span className="label">Projects</span></div>
            <div className="stat"><span className="num">08+</span><span className="label">Technologies</span></div>
            <div className="stat accent"><span className="num">∞</span><span className="label">Curiosity</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
