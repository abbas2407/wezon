import { useEffect, useRef } from 'react'
import { gsap, reducedMotion, ScrollTrigger, SectionHead } from '../lib/ui'
import { steps } from '../config/content'

export default function ProcessSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current!
    const items = [...el.querySelectorAll('.step')]
    const line = el.querySelector<HTMLElement>('.timeline')!
    const set = (p: number) => {
      line.style.setProperty('--p', String(p))
      items.forEach((s, i) => s.classList.toggle('on', p >= i * 0.48))
    }
    if (reducedMotion()) return set(1)
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: line, start: 'top 85%', end: 'top 30%', scrub: true, onUpdate: (s) => set(s.progress) })
      gsap.fromTo(el, { clipPath: 'inset(0 5% 0 5% round 48px)' }, { clipPath: 'inset(0 0% 0 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" className="pad process" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow="How we work" title="From the first conversation to the final launch." text="A clear, collaborative process that turns your ideas into reliable digital solutions." />
        <div className="timeline">
          <div className="t-line" aria-hidden="true"><i /></div>
          <ol>
            {steps.map((s) => (
              <li className="step" key={s.n}>
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
