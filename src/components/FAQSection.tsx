import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { faqs } from '../config/content'
import { brand } from '../config/brand'
import { openContact, Reveal, SplitHeading } from '../lib/ui'

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="pad">
      <div className="wrap faq">
        <div className="faq-side">
          <Reveal as="p" className="eyebrow" kind="left">Good questions</Reveal>
          <SplitHeading text="Things you might want to know." />
          <Reveal as="p">Still not sure? Email <a href={`mailto:${brand.email}`}>{brand.email}</a> and tell us how your business runs today.</Reveal>
          <Reveal><button className="btn" onClick={() => openContact()}><span>Ask us anything</span><i><ArrowRight size={14} /></i></button></Reveal>
        </div>
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={(i % 4) * 0.06}>
              <div className={'qa' + (open === i ? ' open' : '')}>
                <h3>
                  <button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}<i><Plus size={15} /></i>
                  </button>
                </h3>
                <div className="qa-body" id={`a${i}`} role="region" aria-labelledby={`q${i}`} inert={open !== i}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
