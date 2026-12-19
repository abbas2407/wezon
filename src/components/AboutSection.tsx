import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { gsap, reducedMotion, Reveal, scrollToId, SplitHeading } from '../lib/ui'
import { Dashboard, PhoneUI, SiteUI } from './Mockups'

// *asterisks* mark the phrases shown in blue
const statement =
  'We believe great technology should make business *simpler, smarter and more connected.* We bring *strategy, creativity and engineering* together to build digital solutions that solve *real challenges* and create *measurable value.*'

/** One span per word (for the scroll reveal), with marked words coloured. */
function highlightWords(text: string) {
  let on = false
  return text.split(' ').map((raw, i) => {
    const starts = raw.startsWith('*')
    const ends = raw.endsWith('*')
    const word = raw.replaceAll('*', '')
    const lit = on || starts
    on = lit && !ends
    return <span key={i}>{lit ? <em className="key">{word}</em> : word} </span>
  })
}

export default function AboutSection() {
  const root = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      // words light up as the reader scrolls past them
      gsap.fromTo('.about-scrub span', { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.about-scrub', start: 'top 82%', end: 'bottom 52%', scrub: true } })
      gsap.fromTo('.reel', { scale: 0.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 25%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.reel [data-depth]').forEach((el) => {
        const d = Number(el.dataset.depth)
        gsap.fromTo(el, { y: 50 * d }, { y: -50 * d, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="pad" ref={root}>
      <div className="wrap about">
        <Reveal as="p" className="eyebrow" kind="left">Who we are</Reveal>
        <SplitHeading className="about-title" text="Technology should move your business forward." />
        <p className="about-scrub">{highlightWords(statement)}</p>
        <div className="about-foot">
          <Reveal as="p">From your first idea to your next stage of growth, we’re here to <em className="key">make technology work for you</em>.</Reveal>
          <Reveal delay={0.12}>
            <button className="btn" onClick={() => scrollToId('process')}><span>Discover Our Approach</span><i><ArrowRight size={14} /></i></button>
          </Reveal>
        </div>
        <Reveal kind="clip">
          <div className={'reel' + (playing ? '' : ' paused')}>
            <div className="reel-grid" aria-hidden="true" />
            <div className="reel-a" data-depth="0.6" aria-hidden="true"><div className="float"><Dashboard /></div></div>
            <div className="reel-b" data-depth="1.3" aria-hidden="true"><div className="float f2"><PhoneUI /></div></div>
            <div className="reel-c" data-depth="1" aria-hidden="true"><div className="float f3"><SiteUI variant={0} /></div></div>
            <div className="reel-caption">
              <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause showcase motion' : 'Play showcase motion'}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <span><b>Strategy · Design · Engineering</b><small>Interface showcase</small></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
