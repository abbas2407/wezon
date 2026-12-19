import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { allServices, showcases } from '../config/content'
import { openContact, Reveal, SectionHead } from '../lib/ui'
import { Booking, Dashboard, PhoneUI, SiteUI } from './Mockups'

function Visual({ id }: { id: string }) {
  if (id === 'erp')
    return <div className="sx-vis"><Dashboard /><div className="float-card fc1"><b>Leave request</b><small>Awaiting approval</small></div><div className="float-card fc2"><b>Weekly report</b><small>Generated automatically</small></div></div>
  if (id === 'web')
    return <div className="sx-vis"><Booking /><div className="float-card fc1"><b>New booking</b><small>Thu 9 · 11:00</small></div><div className="float-card fc2"><b>Payment received</b><small>Receipt sent</small></div></div>
  if (id === 'mobile')
    return <div className="sx-vis phones"><PhoneUI /><PhoneUI variant={1} /><div className="float-card fc1"><b>Shift starts soon</b><small>Push notification</small></div></div>
  return <div className="sx-vis"><SiteUI variant={1} /><div className="sx-mini"><PhoneUI /></div><div className="float-card fc1"><b>Search-ready</b><small>Clean, fast pages</small></div></div>
}

// Only the side-by-side layout reacts to hover; the stacked one would jump under the pointer.
const hover = (e: React.PointerEvent) => e.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches

export default function ServicesSection() {
  const [open, setOpen] = useState(0)
  return (
    <section id="services" className="pad">
      <div className="wrap">
        <SectionHead eyebrow="What we create" title="Four ways to move your business forward." text="From intelligent systems to customer-facing experiences, we build connected digital solutions around your business goals." />
        <Reveal>
          {/* mouse: hover opens a card, leaving restores the first one. Touch and keyboard: tap or Enter. */}
          <div className="sx" onPointerLeave={(e) => hover(e) && setOpen(0)}>
            {showcases.map((s, i) => (
              <article key={s.id} className={`sx-item${i === open ? ' open' : ''}${i % 2 ? ' deep' : ''}`} onPointerEnter={(e) => hover(e) && setOpen(i)}>
                <button className="sx-tab" aria-expanded={i === open} aria-controls={`sx-${s.id}`} onClick={() => setOpen(i)}>
                  <small>0{i + 1}</small>
                  <span>{s.tab}</span>
                </button>
                <div className="sx-body" id={`sx-${s.id}`} inert={i !== open}>
                  <div className="sx-inner">
                    <div className="sx-copy">
                      <p className="sx-count">0{i + 1} / 04 · {s.tab}</p>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                      <ul>{s.features.map((f, j) => <li key={f} style={{ '--i': j } as React.CSSProperties}><Check size={12} />{f}</li>)}</ul>
                      <button className="btn" onClick={() => openContact(s.service)}><span>{s.cta}</span><i><ArrowRight size={14} /></i></button>
                    </div>
                    <Visual id={s.id} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
        <Reveal className="all-services">
          <p>Everything we offer</p>
          <ul>{allServices.map((s) => <li key={s}><button onClick={() => openContact(s)}>{s}</button></li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}
