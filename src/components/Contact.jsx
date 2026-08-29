import { useState } from 'react'
import './Contact.css'

export default function Contact(){
  const [form,setForm]=useState({name:'',email:'',message:''})
  const [errors,setErrors]=useState({})
  const [success,setSuccess]=useState(false)

  const validate=()=>{
    const e={}
    if(!form.name.trim()) e.name="Name is required"
    if(!form.email.trim()) e.email="Email is required"
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email="Enter a valid email"
    if(!form.message.trim()) e.message="Message is required"
    else if(form.message.trim().length<10) e.message="Message should be at least 10 characters"
    return e
  }

  const onSubmit=e=>{
    e.preventDefault()
    const errs=validate()
    setErrors(errs)
    if(Object.keys(errs).length===0){
      setSuccess(true)
      setForm({name:'',email:'',message:''})
      setTimeout(()=>setSuccess(false),4000)
    }
  }

  return(
    <section id="contact" className="section contact">
      <div className="container">
        <span className="section-label">CONTACT</span>
        <h2 className="section-heading">Have a project in <em>mind?</em></h2>
        <p className="section-desc">Let&apos;s build something great together. I&apos;m available for freelance and collaborations.</p>

        <div className="contact-grid">
          <form className="cform" onSubmit={onSubmit} noValidate>
            {success && <div className="success">✓ Message ready — demo submission successful! I&apos;ll get back to you soon.</div>}
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" aria-invalid={!!errors.name} />
              {errors.name && <span className="err">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" aria-invalid={!!errors.email} />
              {errors.email && <span className="err">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me about your project..." aria-invalid={!!errors.message} />
              {errors.message && <span className="err">{errors.message}</span>}
            </div>
            <button type="submit" className="btn btn-primary cta-send">Send Message →</button>
            <p className="form-note">Demo form — no backend. Validation is frontend-only.</p>
          </form>

          <div className="csocial">
            <a href="#" className="c-card"><span className="c-ico">⌬</span><div><b>GitHub</b><span>github.com/muhammadyusuf</span></div><i>↗</i></a>
            <a href="https://t.me/jurayev_1511" target="_blank" rel="noopener noreferrer" className="c-card"><span className="c-ico">✈</span><div><b>Telegram</b><span>t.me/jurayev_1511</span></div><i>↗</i></a>
            <a href="#" className="c-card"><span className="c-ico">in</span><div><b>LinkedIn</b><span>linkedin.com/in/muhammadyusuf</span></div><i>↗</i></a>
            <a href="https://instagram.com/jurayev_j_" target="_blank" rel="noopener noreferrer" className="c-card"><span className="c-ico">◎</span><div><b>Instagram</b><span>instagram.com/jurayev_j_</span></div><i>↗</i></a>
            <div className="c-info">
              <p>Prefer email? <a href="mailto:hello@muhammadyusuf.dev">hello@muhammadyusuf.dev</a></p>
              <p className="muted">Response time — within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
