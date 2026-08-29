import './Services.css'

const services=[
  { n:"01", t:"Web Development", d:"Build modern websites and web applications with clean and maintainable code.", icon:"◈" },
  { n:"02", t:"Responsive Websites", d:"Create interfaces that work smoothly on desktop, tablet and mobile devices.", icon:"▭" },
  { n:"03", t:"React Applications", d:"Build reusable React components and interactive user interfaces.", icon:"⚛" },
  { n:"04", t:"UI Implementation", d:"Transform designs and ideas into accurate and responsive web interfaces.", icon:"⬡" },
]

export default function Services(){
  return(
    <section id="services" className="section">
      <div className="container">
        <span className="section-label">WHAT I DO</span>
        <h2 className="section-heading">What I can <em>do</em></h2>
        <div className="services">
          {services.map(s=>(
            <article key={s.n} className="svc">
              <div className="svc-top">
                <span className="svc-icon">{s.icon}</span>
                <span className="svc-num">{s.n}</span>
              </div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
