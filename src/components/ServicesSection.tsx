import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { serviceCards } from '../config/content'
import { openContact, reducedMotion, Reveal, scrollToY, SectionHead, SERVICE_EVENT } from '../lib/ui'
import ServiceVisual, { type VisualKind } from './ServiceVisual'

const meta: Record<string, { pill: string; visual: VisualKind }> = {
  erp: { pill: 'Systems', visual: 'analytics' },
  web: { pill: 'Platforms', visual: 'flow' },
  mobile: { pill: 'Apps', visual: 'signal' },
  site: { pill: 'Web', visual: 'code' },
  uiux: { pill: 'Design', visual: 'cube' },
  media: { pill: 'Marketing', visual: 'signal' },
  performance: { pill: 'Growth', visual: 'analytics' },
  graphic: { pill: 'Creative', visual: 'cube' },
  automation: { pill: 'AI & Ops', visual: 'flow' },
}
const tone = (i: number) => (i % 2 ? '#7c6cff' : '#4d7cff')
const name = (i: number) => serviceCards[i].tab ?? serviceCards[i].title

// With a mouse and room to spare the card floats beside the pointer; otherwise rows expand.
const query = '(hover: hover) and (pointer: fine) and (min-width: 1024px)'
const subscribe = (notify: () => void) => {
  const m = window.matchMedia(query)
  m.addEventListener('change', notify)
  return () => m.removeEventListener('change', notify)
}

function Preview({ i }: { i: number }) {
  const s = serviceCards[i]
  return (
    <>
      <ServiceVisual kind={meta[s.id].visual} />
      <div className="sv-info">
        {s.tab && <h4>{s.title}</h4>}
        <p>{s.text}</p>
        {s.features && <p className="sv-tags">{s.features.join(' · ')}</p>}
      </div>
    </>
  )
}

export default function ServicesSection({ ready }: { ready: boolean }) {
  const floating = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
  const [active, setActive] = useState(-1)
  const list = useRef<HTMLUListElement>(null)
  const float = useRef<HTMLDivElement>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const locked = useRef(false) // until the mouse really moves, rows scrolling under it are ignored
  const last = useRef(0)
  const arrived = useRef(false)
  if (active >= 0) last.current = active // the card keeps its content while fading out

  // the card springs after the pointer (stiffness 260, damping 24) and leans into its speed
  useEffect(() => {
    if (!floating || active < 0) return
    const el = float.current!
    const still = reducedMotion()
    const fresh = !el.classList.contains('on')
    const p = { x: Number(el.dataset.x) || 0, y: Number(el.dataset.y) || 0, vx: 0, vy: 0 }
    let raf = 0
    let before = 0

    const target = () => {
      const box = list.current!.getBoundingClientRect()
      const row = list.current!.children[active] as HTMLElement
      const r = row.getBoundingClientRect()
      const w = el.offsetWidth
      const h = el.offsetHeight
      const max = box.width - w
      const from = row.querySelector('.sv-title')!.getBoundingClientRect().right - box.left + 32
      const at = still ? null : pointer.current
      const x = at ? Math.min(max, Math.max(at.x - box.left + 48, from)) : max - 180
      const y = Math.min(Math.max((at ? at.y : r.top + r.height / 2) - h / 2, 96), window.innerHeight - h - 16)
      return { x: Math.max(0, x), y: y - box.top }
    }
    const draw = () => {
      el.dataset.x = String(p.x)
      el.dataset.y = String(p.y)
      const tilt = still ? 0 : Math.max(-3, Math.min(3, p.vx / 220))
      el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${tilt}deg)`
    }
    const tick = (now: number) => {
      const dt = Math.min((now - (before || now)) / 1000, 1 / 30)
      before = now
      const t = target()
      if (still) Object.assign(p, t)
      else {
        p.vx += (260 * (t.x - p.x) - 24 * p.vx) * dt
        p.vy += (260 * (t.y - p.y) - 24 * p.vy) * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
      }
      draw()
      raf = requestAnimationFrame(tick)
    }

    if (fresh) Object.assign(p, target()) // appear in place rather than flying in
    draw()
    el.classList.add('on')
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, floating])

  useEffect(() => {
    if (active < 0) float.current?.classList.remove('on')
  }, [active])

  const moved = (e: React.PointerEvent) => {
    if (e.movementX || e.movementY) locked.current = false
    return !locked.current
  }

  const point = (e: React.PointerEvent, i: number) => {
    if (!floating || e.pointerType !== 'mouse' || !moved(e)) return
    pointer.current = { x: e.clientX, y: e.clientY }
    if (i !== active) setActive(i)
  }

  // footer links (and addresses ending #service-<id>) bring that row into view and open it
  useEffect(() => {
    const jump = (id: string, from?: { y: number; x: number }) => {
      const i = serviceCards.findIndex((c) => c.id === id)
      if (i < 0) return
      const row = list.current!.children[i] as HTMLElement
      const mouse = floating && from
      const meet = mouse ? Math.min(Math.max(from.y, 200), window.innerHeight * 0.55) : floating ? window.innerHeight * 0.45 : 140
      pointer.current = mouse ? { x: from.x, y: meet } : null
      locked.current = floating
      setActive(i)
      // on small screens the row above may still be closing, so measure after it has
      window.setTimeout(() => {
        const r = row.querySelector('.sv-btn')!.getBoundingClientRect()
        scrollToY(window.scrollY + r.top + (floating ? r.height / 2 : 0) - meet)
      }, floating ? 0 : 450)
    }
    const picked = (e: Event) => {
      const { id, from } = (e as CustomEvent).detail
      jump(id, from)
    }
    window.addEventListener(SERVICE_EVENT, picked)
    const linked = ready && !arrived.current && window.location.hash.match(/^#service-(\w+)$/)
    if (ready) arrived.current = true
    if (linked) jump(linked[1])
    return () => window.removeEventListener(SERVICE_EVENT, picked)
  }, [floating, ready])

  return (
    <section
      id="services"
      className="pad sv"
      style={{ '--tone': tone(last.current) } as CSSProperties}
      onPointerMove={(e) => active >= 0 && floating && e.pointerType === 'mouse' && moved(e) && !list.current!.contains(e.target as Node) && setActive(-1)}
    >
      <i className={'sv-glow' + (active >= 0 ? ' on' : '')} aria-hidden="true" />
      <div className="wrap">
        <SectionHead eyebrow="What we create" title="Four ways to move your business forward." text="From intelligent systems to customer-facing experiences, we build connected digital solutions around your business goals." />
        <div className="sv-stage">
          <ul
            className={'sv-list' + (active >= 0 ? ' has' : '')}
            ref={list}
            onPointerLeave={(e) => floating && e.pointerType === 'mouse' && moved(e) && setActive(-1)}
            onBlur={(e) => floating && !e.currentTarget.contains(e.relatedTarget) && setActive(-1)}
          >
            {serviceCards.map((s, i) => {
              const open = !floating && active === i
              return (
                <Reveal as="li" key={s.id} delay={Math.min(i, 4) * 0.05}>
                  <div id={`service-${s.id}`} className={'sv-row' + (active === i ? ' on' : '')} style={{ '--tone': tone(i) } as CSSProperties}>
                    <button
                      className="sv-btn"
                      aria-expanded={floating ? undefined : open}
                      aria-describedby={floating ? `sv-about-${s.id}` : undefined}
                      onPointerMove={(e) => point(e, i)}
                      onPointerEnter={(e) => point(e, i)}
                      onFocus={(e) => {
                        if (!floating || !e.target.matches(':focus-visible')) return
                        pointer.current = null
                        locked.current = true
                        setActive(i)
                      }}
                      onClick={() => (floating ? openContact(s.service) : setActive(open ? -1 : i))}
                    >
                      <small className="sv-num">{String(i + 1).padStart(2, '0')}</small>
                      <span className="sv-title">{name(i)}</span>
                      <span className="sv-pill">{meta[s.id].pill}</span>
                      <ArrowUpRight className="sv-arrow" size={26} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    {floating ? (
                      <p className="sr-only" id={`sv-about-${s.id}`}>{s.text} {s.features?.join(', ')}</p>
                    ) : (
                      <div className="sv-drop" inert={!open}>
                        <div>
                          <div className="sv-card">
                            <Preview i={i} />
                            <button className="btn sv-cta" onClick={() => openContact(s.service)}><span>{s.cta}</span><i><ArrowRight size={14} /></i></button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </ul>
          {floating && (
            <div className="sv-float" ref={float} aria-hidden="true">
              <div className="sv-card">
                {serviceCards.map((s, i) => (
                  <div key={s.id} className={'sv-face' + (i === last.current ? ' on' : '')} style={{ '--tone': tone(i) } as CSSProperties}>
                    <Preview i={i} />
                    <span className="sv-hint">{s.cta}<ArrowRight size={13} /></span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
