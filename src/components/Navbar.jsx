import { useEffect, useState } from 'react'
import './Navbar.css'

const links = [
  { id:'home', label:'Home' },
  { id:'about', label:'About' },
  { id:'skills', label:'Skills' },
  { id:'projects', label:'Projects' },
  { id:'experience', label:'Experience' },
  { id:'services', label:'Services' },
  { id:'contact', label:'Contact' },
]

export default function Navbar({ theme, onToggle }){
  const [open,setOpen]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const [active,setActive]=useState('home')

  useEffect(()=>{
    const onScroll=()=>{
      setScrolled(window.scrollY>16)
      // active section
      let cur='home'
      for(const l of links){
        const el=document.getElementById(l.id)
        if(el){
          const rect=el.getBoundingClientRect()
          if(rect.top<=120) cur=l.id
        }
      }
      setActive(cur)
    }
    window.addEventListener('scroll',onScroll,{passive:true})
    onScroll()
    return()=>window.removeEventListener('scroll',onScroll)
  },[])

  useEffect(()=>{
    document.body.style.overflow=open?'hidden':''
    return()=>{document.body.style.overflow=''}
  },[open])

  return(
    <header className={`nav ${scrolled?'is-scrolled':''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" aria-label="Home">
          <span className="logo-mark" /> MUHAMMAD.Y
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map(l=>(
            <a key={l.id} href={`#${l.id}`} className={active===l.id?'active':''}>{l.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="theme-btn" onClick={onToggle} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`}>
            <span className="theme-icon">{theme==='dark'?'☾':'☀'}</span>
            <span className="theme-label">{theme==='dark'?'Dark':'Light'}</span>
          </button>
          <button className={`hamburger ${open?'open':''}`} aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open?'open':''}`}>
        <nav>
          {links.map(l=>(
            <a key={l.id} href={`#${l.id}`} onClick={()=>setOpen(false)} className={active===l.id?'active':''}>{l.label}</a>
          ))}
        </nav>
        <button className="mobile-theme" onClick={onToggle}>{theme==='dark'?'☀ Light mode':'☾ Dark mode'}</button>
      </div>
      {open && <button className="mobile-backdrop" aria-label="Close menu" onClick={()=>setOpen(false)} />}
    </header>
  )
}
