import './Footer.css'

export default function Footer(){
  return(
    <footer className="footer">
      <div className="container">
        <div className="foot-top">
          <div>
            <div className="foot-logo"><span className="logo-mark" /> MUHAMMAD.Y</div>
            <p>Frontend Developer building modern digital experiences.</p>
          </div>
          <nav className="foot-nav">
            <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
          <div className="foot-social">
            <a href="#" aria-label="GitHub">⌬</a>
            <a href="https://t.me/jurayev_1511" target="_blank" rel="noopener noreferrer" aria-label="Telegram">✈</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="https://instagram.com/jurayev_j_" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Muhammad Yusuf</span>
          <span>Built with React &amp; JavaScript</span>
        </div>
      </div>
    </footer>
  )
}
