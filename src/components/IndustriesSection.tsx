import { useEffect, useRef } from 'react'
import { BedDouble, Briefcase, Factory, GraduationCap, HeartPulse, ShoppingCart } from 'lucide-react'
import { industries } from '../config/content'
import { openContact, Reveal, SectionHead } from '../lib/ui'

const icons: Record<string, typeof Factory> = { health: HeartPulse, retail: ShoppingCart, factory: Factory, education: GraduationCap, hotel: BedDouble, services: Briefcase }

export default function IndustriesSection() {
  const grid = useRef<HTMLDivElement>(null)

  // Touch screens have no hover: the card nearest the middle of the screen plays the hover state instead.
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return
    const cards = grid.current!.querySelectorAll('.ind')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-on', e.isIntersecting)),
      { rootMargin: '-38% 0px -38% 0px' },
    )
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section id="industries" className="pad">
      <div className="wrap ind-wrap">
        <SectionHead eyebrow="Industries" title="Technology that understands your industry." text="Every industry operates differently. We build digital solutions around the unique needs of the people and businesses behind them." />
        <div className="industries" ref={grid}>
          {industries.map((x, i) => {
            const Icon = icons[x.id]
            return (
              <Reveal key={x.id} delay={(i % 3) * 0.1}>
                <button className="ind" onClick={() => openContact()}>
                  <span className="ind-top"><i><Icon /></i><small>0{i + 1}</small></span>
                  <span className="ind-title">{x.title}</span>
                  <span className="ind-flip">
                    <span className="ind-before">{x.before}</span>
                    <span className="ind-after">{x.after}</span>
                  </span>
                  <span className="ind-bar" aria-hidden="true" />
                  <span className="ind-mark" aria-hidden="true"><Icon strokeWidth={1.1} /></span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
