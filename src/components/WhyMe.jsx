import './WhyMe.css'

const items=[
  { t:"Clean Code", d:"Readable, maintainable and scalable code with consistent structure.", i:"✓" },
  { t:"Responsive Design", d:"Pixel-perfect layouts that adapt beautifully to every screen.", i:"◫" },
  { t:"Modern UI", d:"Premium, minimal interfaces with attention to typography and spacing.", i:"✦" },
  { t:"Continuous Learning", d:"Always improving — following best practices and new web standards.", i:"↗" },
]

export default function WhyMe(){
  return(
    <section className="section why">
      <div className="container">
        <div className="why-head">
          <h2>Why work with me?</h2>
          <p>Professional, reliable and focused on quality over shortcuts.</p>
        </div>
        <div className="why-grid">
          {items.map(x=>(
            <div key={x.t} className="why-card">
              <span className="why-icon">{x.i}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
