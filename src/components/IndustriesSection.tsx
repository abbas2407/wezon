import { BedDouble, Briefcase, Factory, GraduationCap, HeartPulse, ShoppingCart } from 'lucide-react'
import { industries } from '../config/content'
import { openContact, Reveal, SectionHead } from '../lib/ui'

const icons: Record<string, typeof Factory> = { health: HeartPulse, retail: ShoppingCart, factory: Factory, education: GraduationCap, hotel: BedDouble, services: Briefcase }

/** One line drawing per industry. */
const art: Record<string, React.ReactNode> = {
  health: <><path d="M4 46h22l7-20 11 36 9-28 6 12h37" /><rect x="70" y="8" width="24" height="24" rx="6" /><path d="M82 13v14M75 20h14" /></>,
  retail: <><path d="M20 28h60l-6 42H26z" /><path d="M36 28c0-22 28-22 28 0" /><path d="M38 46h24M42 57h16" /></>,
  factory: <><path d="M8 70V36l24 14V36l24 14V36l24 14V10h12v60z" /><path d="M20 60h8M44 60h8M68 60h8" /></>,
  education: <><path d="M6 30L50 12l44 18-44 18z" /><path d="M24 39v19c14 12 38 12 52 0V39M94 30v28" /></>,
  hotel: <><path d="M14 70V14h54v56M68 34h18v36M6 70h88" /><path d="M26 28h8M46 28h8M26 42h8M46 42h8M34 70V56h14v14" /></>,
  services: <><rect x="10" y="26" width="80" height="44" rx="8" /><path d="M36 26v-8h28v8M10 46h80M44 40h12v12H44z" /></>,
}

export default function IndustriesSection() {
  return (
    <section id="industries" className="pad">
      <div className="wrap">
        <SectionHead eyebrow="Industries" title="Technology that understands your industry." text="Every industry operates differently. We build digital solutions around the unique needs of the people and businesses behind them." />
        <div className="industries">
          {industries.map((x, i) => {
            const Icon = icons[x.id]
            return (
              <Reveal key={x.id} delay={(i % 3) * 0.1}>
                <button
                  className="ind"
                  onClick={() => openContact()}
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect()
                    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
                  }}
                >
                  <span className="ind-top"><i><Icon size={19} /></i><small>0{i + 1}</small></span>
                  <b>{x.title}</b>
                  <span className="ind-text">{x.text}</span>
                  <svg viewBox="0 0 100 80" aria-hidden="true">{art[x.id]}</svg>
                  <u />
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
