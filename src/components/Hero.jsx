import './Hero.css'

export default function Hero(){
  return(
    <section id="home" className="hero">
      <div className="hero-bg">
        <span className="orb orb1" />
        <span className="orb orb2" />
        <span className="grid" />
      </div>

      <div className="container hero-grid">
        <div className="hero-left">
          <span className="badge"><span className="dot" /> AVAILABLE FOR WORK</span>
          <h1 className="hero-title">
            Hi, I&apos;m<br />
            <span className="name">Muhammad<br />Yusuf.</span>
          </h1>
          <p className="hero-role">Frontend Developer &amp; React Developer</p>
          <p className="hero-desc">I build modern, responsive and user-friendly web experiences using React, JavaScript and clean UI design.</p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work <span className="arrow">→</span></a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </div>
          <div className="hero-stats">
            <span><b>10+</b> Projects</span>
            <span className="sep" />
            <span><b>8+</b> Technologies</span>
            <span className="sep" />
            <span><b>∞</b> Curiosity</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="profile-wrap">
            <div className="profile-card">
              <div className="pc-top">
                <div className="avatar">MY</div>
                <div>
                  <div className="pc-name">Muhammad Yusuf</div>
                  <div className="pc-sub">Frontend Developer</div>
                  <div className="pc-tag">React Developer · Available for work</div>
                </div>
              </div>
              <div className="pc-meta">
                <span className="loc">◎ Tashkent, UZ · Remote</span>
                <span className="avail"><i /> Open to opportunities</span>
              </div>
              <div className="pc-social">
                <a href="#" aria-label="GitHub" className="ico">⌬</a>
                <a href="https://t.me/jurayev_1511" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="ico">✈</a>
                <a href="#" aria-label="LinkedIn" className="ico">in</a>
                <a href="https://instagram.com/jurayev_j_" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="ico">◐</a>
              </div>
              <div className="pc-foot">
                <span>React · JavaScript · CSS</span>
                <span className="live"><i /> Available</span>
              </div>
            </div>

            <div className="code-card">
              <div className="code-head"><span /><span /><span /><i>developer.js</i></div>
<pre>{`const developer = {
  role: "Frontend Developer",
  stack: ["React", "JavaScript", "CSS"]
};`}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
