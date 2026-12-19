import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { nav } from '../config/content'
import { brand } from '../config/brand'
import { lockScroll, openContact, scrollToId, Wordmark } from '../lib/ui'

/** Which nav section currently crosses the upper third of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.38
      let current = 'home'
      for (const { id } of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return active
}

export default function Navigation() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState({ x: 0, w: 0 })

  useLayoutEffect(() => {
    const place = () => {
      const el = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth })
    }
    place()
    document.fonts.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    lockScroll(false)
    scrollToId(id)
  }

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <button className="nav-logo" onClick={() => go('home')} aria-label={`${brand.name} home`}><Wordmark /></button>
        <ul className="nav-links" ref={list}>
          <li className="nav-pill" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />
          {nav.map((n) => (
            <li key={n.id}>
              <button data-id={n.id} className={active === n.id ? 'on' : ''} aria-current={active === n.id ? 'true' : undefined} onClick={() => go(n.id)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="btn btn-sm nav-cta" onClick={() => openContact()}><span>Let’s Talk</span><i><ArrowRight size={13} /></i></button>
        <button className={'burger' + (open ? ' open' : '')} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
          <i /><i />
        </button>
      </nav>
      <div className={'mobile-menu' + (open ? ' open' : '')} inert={!open}>
        {nav.map((n, i) => (
          <button key={n.id} style={{ transitionDelay: open ? `${0.08 + i * 0.045}s` : '0s' }} className={active === n.id ? 'on' : ''} onClick={() => go(n.id)}>
            <small>0{i + 1}</small>{n.label}
          </button>
        ))}
        <button className="btn" onClick={() => { setOpen(false); openContact() }}><span>Let’s Talk</span><i><ArrowRight size={14} /></i></button>
      </div>
    </header>
  )
}
