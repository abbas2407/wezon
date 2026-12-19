import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, openModal, reducedMotion, Reveal, SectionHead } from '../lib/ui'
import { Booking, PhoneUI, Shop, SiteUI, siteNames } from './Mockups'

type Tile = { h: string; label: string; el: React.ReactNode }
const site = (v: number, h: string): Tile => ({ h, label: siteNames[v], el: <SiteUI variant={v} /> })

const columns: Tile[][] = [
  [site(0, 'tall'), { h: 'short', label: 'Atelier store', el: <Shop /> }, site(3, 'mid')],
  [site(1, 'mid'), { h: 'tall', label: 'Staff app', el: <div className="tile-phones"><PhoneUI /><PhoneUI variant={1} /></div> }, site(4, 'short')],
  [site(2, 'short'), site(5, 'tall'), { h: 'mid', label: 'Booking flow', el: <Booking /> }],
]

export default function PortfolioGallery() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    const mm = gsap.matchMedia(root)
    mm.add('(min-width: 800px)', () => {
      ;[60, -90, 110].forEach((shift, i) =>
        gsap.fromTo(`.gcol-${i}`, { y: shift }, { y: -shift, ease: 'none', scrollTrigger: { trigger: '.gallery', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }),
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="pad-sm" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow="Websites" title="Experiences designed to stand out." text="Design studies across different industries: considered typography, clear journeys and layouts that stay sharp on any screen." />
        <div className="gallery">
          {columns.map((col, c) => (
            <div className={`gcol gcol-${c}`} key={c}>
              {col.map((t, i) => (
                <Reveal key={t.label} kind="scale" delay={i * 0.08}>
                  <figure className={`tile ${t.h}`}>
                    <div className="tile-media" aria-hidden="true">{t.el}</div>
                    <figcaption>{t.label}<small>Design concept</small></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
        <div className="center">
          <button className="btn" onClick={() => openModal({ type: 'projects' })}><span>View All Projects</span><i><ArrowRight size={14} /></i></button>
        </div>
      </div>
    </section>
  )
}
