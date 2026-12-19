import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Building2, Check, ChevronRight, Database, Factory, Lightbulb, LineChart, PenTool, Rocket, Code2, Receipt, Store, TrendingUp, Users, Cloud, Smartphone } from 'lucide-react'
import { audiences } from '../config/content'
import { openContact, Reveal, SectionHead } from '../lib/ui'

const icons = [Rocket, Store, TrendingUp, Building2]

function Startup() {
  const steps = [[Lightbulb, 'Idea'], [PenTool, 'Prototype'], [Code2, 'Build'], [Rocket, 'Launch']] as const
  return (
    <>
      <div className="sc-cards">
        {[['Market fit', 'Define the one job your product does'], ['Clickable demo', 'Test with real users early'], ['MVP release', 'Ship, measure, improve']].map(([t, s], i) => (
          <div className="ui-card" key={t} style={{ '--i': i } as React.CSSProperties}><b>{t}</b><small>{s}</small></div>
        ))}
      </div>
      <div className="sc-flow">
        {steps.map(([Icon, label], i) => <span key={label} style={{ '--i': i } as React.CSSProperties}><i><Icon size={16} /></i>{label}</span>)}
      </div>
    </>
  )
}

function Smb() {
  return (
    <div className="sc-list">
      {[[Receipt, 'Quotation #Q-204', 'Converted to invoice'], [Database, 'Stock updated', 'Synced across channels'], [Users, 'Customer follow-up', 'Reminder scheduled'], [LineChart, 'Daily summary', 'Sent to the owner']].map(([Icon, t, s], i) => {
        const I = Icon as typeof Receipt
        return (
          <div className="ui-card" key={t as string} style={{ '--i': i } as React.CSSProperties}>
            <i><I size={15} /></i>
            <span><b>{t as string}</b><small>{s as string}</small></span>
            <em><Check size={12} /> Auto</em>
          </div>
        )
      })}
    </div>
  )
}

function Growth() {
  const nodes = [['CRM', 14, 16], ['HRMS', 82, 14], ['Finance', 88, 74], ['Inventory', 16, 80], ['Support', 50, 92]] as const
  return (
    <div className="sc-hub">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map(([n, x, y]) => <path key={n} d={`M50 50 Q ${x} 50 ${x} ${y}`} />)}
      </svg>
      <b className="core"><Database size={20} />One data core</b>
      {nodes.map(([n, x, y], i) => <span key={n} style={{ left: `${x}%`, top: `${y}%`, '--i': i } as React.CSSProperties}>{n}</span>)}
    </div>
  )
}

function Established() {
  return (
    <div className="sc-layers">
      {[[Smartphone, 'Experience layer', 'Portals and mobile apps'], [Cloud, 'Integration layer', 'APIs connecting old and new'], [Factory, 'Core systems', 'Modernised step by step, no big-bang switch']].map(([Icon, t, s], i) => {
        const I = Icon as typeof Cloud
        return (
          <div className="ui-card" key={t as string} style={{ '--i': i } as React.CSSProperties}>
            <i><I size={17} /></i><span><b>{t as string}</b><small>{s as string}</small></span>
          </div>
        )
      })}
    </div>
  )
}

const scenes = [Startup, Smb, Growth, Established]
const notes = ['From first sketch to first users', 'Less retyping, faster replies', 'Every department on the same page', 'Modernise without stopping the business']

export default function WhoWeServe() {
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)
  const [seen, setSeen] = useState(false)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    io.observe(root.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % audiences.length), 6000)
    return () => clearTimeout(t)
  }, [index, auto, seen])

  return (
    <section className="pad serve" ref={root}>
      <div className="wrap serve-grid">
        <div>
          <SectionHead stacked eyebrow="Built for ambition" title="Every business has a different challenge. We build for yours." text="Whether you're starting from scratch or transforming an established operation, we create technology that fits the way you work." />
          <div className="serve-tabs" role="tablist" aria-label="Business types">
            {audiences.map((a, i) => {
              const Icon = icons[i]
              return (
                <button key={a.id} role="tab" aria-selected={i === index} className={(i === index ? 'on' : '') + (auto && seen ? ' timed' : '')} onClick={() => { setIndex(i); setAuto(false) }}>
                  <i><Icon size={17} /></i>
                  <span><b><small>0{i + 1}</small> {a.title}</b><small>{a.short}</small></span>
                  <ChevronRight size={15} />
                  <u />
                </button>
              )
            })}
          </div>
        </div>
        <Reveal kind="scale" className="serve-stage">
          {scenes.map((Scene, i) => (
            <div key={i} role="tabpanel" className={'scene' + (i === index ? ' on' : '')} inert={i !== index}>
              <h3>{audiences[i].title}</h3>
              <p>{audiences[i].text}</p>
              <div className="scene-body">{i === index && <Scene />}</div>
              <div className="scene-foot">
                <b>{notes[i]}</b>
                <button onClick={() => openContact()}>Talk to us <ArrowUpRight size={14} /></button>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
