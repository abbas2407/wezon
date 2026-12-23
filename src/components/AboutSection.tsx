import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { gsap, reducedMotion, Reveal, scrollToId, SplitHeading } from '../lib/ui'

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
  const film = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const [muted, setMuted] = useState(true)

  // the film only runs while it is on screen
  useEffect(() => {
    const v = film.current!
    if (!playing) return v.pause()
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [playing])

  useEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      // words light up as the reader scrolls past them
      gsap.fromTo('.about-scrub span', { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.about-scrub', start: 'top 82%', end: 'bottom 52%', scrub: true } })
      gsap.fromTo('.reel', { scale: 0.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 25%', scrub: true } })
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
          <div className="reel-wrap">
            <div className="reel">
              <video ref={film} src="/brand/film.mp4" poster="/brand/film.webp" muted={muted} loop playsInline preload="none" aria-label="we.zon brand film" />
            </div>
            <div className="reel-ctrl">
              <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause brand film' : 'Play brand film'}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button onClick={() => { setMuted((m) => !m); if (muted) setPlaying(true) }} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
