import { useRef, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Reveal, scrollToId, SectionHead } from '../lib/ui'

const principles = [
  {
    title: 'Purpose-built',
    text: 'Designed around your actual business requirements. We map how your team works before we design a screen, so the software fits your process and not the other way round.',
    tags: ['Process mapping', 'Custom workflows', 'No unused features'],
    target: 'process',
    art: 'fit',
  },
  {
    title: 'Future-ready',
    text: 'Developed with scalability, security and performance in mind. Clean architecture and documented integrations let you add users, features and systems without starting again.',
    tags: ['Scalable architecture', 'Secure by design', 'API-ready'],
    target: 'services',
    art: 'grow',
  },
  {
    title: 'Human-focused',
    text: 'Built to make technology easier for the people who use it. Clear screens, plain language and hands-on training help your team feel confident from the first week.',
    tags: ['Intuitive UX', 'Team training', 'Ongoing support'],
    target: 'faq',
    art: 'people',
  },
]

/** Hover accordion: opens on hover (mouse), tap (touch) or keyboard focus. */
export default function CustomSolutions() {
  const [open, setOpen] = useState<number | null>(null)
  const pointer = useRef('')

  return (
    <section className="pad custom">
      <div className="wrap">
        <SectionHead eyebrow="Made around your business" title="Not another off-the-shelf solution." text="Your business deserves more than a generic template. We build technology around your processes, your people and your long-term ambitions." />
        <Reveal>
          <div className={'principles' + (open !== null ? ' has-open' : '')} onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}>
            {principles.map((p, i) => (
              <div
                key={p.title}
                className={'principle' + (open === i ? ' open' : '')}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
                onFocus={(e) => e.target.matches(':focus-visible') && setOpen(i)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setOpen(null)}
              >
                <h3>
                  <button
                    id={`pr-b${i}`}
                    aria-expanded={open === i}
                    aria-controls={`pr-p${i}`}
                    onPointerDown={(e) => (pointer.current = e.pointerType)}
                    onClick={(e) => {
                      // a mouse click keeps the hovered row open; tap and Enter toggle it
                      const mouse = e.detail > 0 && pointer.current === 'mouse'
                      setOpen(mouse || open !== i ? i : null)
                    }}
                  >
                    <span className="pr-n">0{i + 1}</span>
                    <span className="pr-title">{p.title}</span>
                    <Plus className="pr-plus" size={26} aria-hidden="true" />
                  </button>
                </h3>
                <div className="pr-body" id={`pr-p${i}`} role="region" aria-labelledby={`pr-b${i}`} inert={open !== i}>
                  <div>
                    <div className="pr-content">
                      <div>
                        <p>{p.text}</p>
                        <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                        <button className="link" onClick={() => scrollToId(p.target)}>Learn more <ArrowRight size={14} /></button>
                      </div>
                      <span className={`pr-art ${p.art}`} aria-hidden="true"><i /><i /><i /><i /></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
