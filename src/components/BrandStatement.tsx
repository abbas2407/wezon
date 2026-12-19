import { useEffect, useRef } from 'react'
import { gsap, reducedMotion, Reveal } from '../lib/ui'

const Row = ({ words, className }: { words: string[]; className: string }) => (
  <div className={`bs-row ${className}`} aria-hidden="true">
    {Array.from({ length: 3 }, () => words).flat().map((w, i) => (
      <span key={i} className={i % 2 ? 'outline' : ''}>{w}<i>✦</i></span>
    ))}
  </div>
)

export default function BrandStatement() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
      gsap.fromTo('.bs-a', { xPercent: -4 }, { xPercent: -36, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.bs-b', { xPercent: -36 }, { xPercent: -4, ease: 'none', scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="brand-statement" ref={root}>
      <h2 className="sr-only">THINK BIGGER. BUILD SMARTER.</h2>
      <Row className="bs-a" words={['THINK BIGGER.', 'BUILD SMARTER.']} />
      <Row className="bs-b" words={['BUILD SMARTER.', 'THINK BIGGER.']} />
      <Reveal as="p" className="bs-note">Technology isn’t just what we build. It’s how we help businesses move forward.</Reveal>
    </section>
  )
}
