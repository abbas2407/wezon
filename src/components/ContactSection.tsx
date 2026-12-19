import { ArrowRight } from 'lucide-react'
import { brand } from '../config/brand'
import { openContact, Reveal, scrollToId, SplitHeading } from '../lib/ui'

export default function ContactSection() {
  return (
    <section id="contact" className="pad-sm">
      <div className="wrap">
        <Reveal kind="scale">
          <div className="cta">
            <span className="cta-ring r1" aria-hidden="true" />
            <span className="cta-ring r2" aria-hidden="true" />
            <span className="cta-float f-a" aria-hidden="true">✦</span>
            <span className="cta-float f-b" aria-hidden="true">✦</span>
            <p className="eyebrow">Let’s talk</p>
            <SplitHeading text="Have an idea? Let's make it happen." />
            <p>Tell us what you're building, what you're trying to solve or where you want to go next. We'd love to explore how we can help.</p>
            <div className="btn-row">
              <button className="btn btn-light" data-cursor="Click" onClick={() => openContact()}><span>Let’s Talk About Your Project</span><i><ArrowRight size={14} /></i></button>
              <button className="btn btn-outline" onClick={() => scrollToId('services')}><span>Explore Our Services</span><i><ArrowRight size={14} /></i></button>
            </div>
            <ul>
              <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
              {brand.phone && <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></li>}
              <li>{brand.location}</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
