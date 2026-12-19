import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Compass, Layers, Network, Globe, Smartphone, PenTool } from 'lucide-react'
import type { ParticleEngine } from '../lib/particleEngine'
import { heroStates } from '../config/content'
import { scrollToId, openContact } from '../lib/ui'

const icons = [Network, Globe, Smartphone, PenTool]
const AUTO_MS = 8000
const IDLE_MS = 12000

function ParticleController({ index, paused, onSelect }: { index: number; paused: boolean; onSelect: (i: number) => void }) {
  const Icon = icons[index]
  return (
    <div className="pc" role="group" aria-label="Particle composition">
      <button className="pc-name" data-cursor="Click" onClick={() => onSelect((index + 1) % heroStates.length)} aria-label={`${heroStates[index]}. Show next`}>
        <span className={'pc-icon' + (paused ? ' is-paused' : '')} key={`${index}-${paused}`}>
          <Icon size={14} />
        </span>
        <span className="pc-label" key={index}>{heroStates[index]}</span>
      </button>
      <span className="pc-dots">
        {heroStates.map((s, i) => (
          <button key={s} className={i === index ? 'on' : ''} aria-label={s} aria-pressed={i === index} onClick={() => onSelect(i)} />
        ))}
      </span>
    </div>
  )
}

export default function HeroSection({ ready }: { ready: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const anchor = useRef<HTMLDivElement>(null)
  const engine = useRef<ParticleEngine | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const idle = useRef(0)

  useEffect(() => {
    if (!ready) return
    let dead = false
    // Three.js is loaded on demand so the headline paints first.
    import('../lib/particleEngine')
      .then(({ ParticleEngine }) => {
        if (dead) return
        engine.current = new ParticleEngine(canvas.current!, anchor.current!)
        if (import.meta.env.DEV) Object.assign(window, { __hero: engine.current })
      })
      .catch((err) => {
        console.warn('WebGL unavailable, showing static fallback.', err)
        setFailed(true)
      })
    return () => {
      dead = true
      engine.current?.dispose()
      engine.current = null
    }
  }, [ready])

  useEffect(() => engine.current?.setState(index), [index])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % heroStates.length), AUTO_MS)
    return () => clearTimeout(t)
  }, [index, paused])

  const interact = useCallback(() => {
    setPaused(true)
    clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setPaused(false), IDLE_MS)
  }, [])
  useEffect(() => () => clearTimeout(idle.current), [])

  const select = (i: number) => { interact(); setIndex(i) }

  return (
    <section id="home" className={'hero' + (ready ? ' is-ready' : '')}>
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      <div className="hero-geo" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ '--d': '.05s' } as React.CSSProperties}>Your digital growth partner</p>
          <h1 aria-label="Your next big idea deserves a digital reality.">
            {[['Your', 'next', 'big', 'idea'], ['deserves', 'a'], ['digital', 'reality.']].map((line, l) => (
              <span className={'hl' + (l === 2 ? ' accent' : '')} key={l} aria-hidden="true">
                {line.map((w, i) => (
                  <span className="mask" key={w}>
                    <span style={{ '--d': `${0.12 + l * 0.14 + i * 0.05}s` } as React.CSSProperties}>{w}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-lead hero-in" style={{ '--d': '.55s' } as React.CSSProperties}>
            We design, develop and deliver powerful digital experiences that help ambitious businesses simplify operations,
            connect with customers and grow without limits. From intelligent business systems to beautiful digital platforms,
            we turn complex ideas into solutions that work.
          </p>
          <div className="btn-row hero-in" style={{ '--d': '.68s' } as React.CSSProperties}>
            <button className="btn" data-cursor="Click" onClick={() => openContact()}>
              <span>Start a Project</span><i><ArrowRight size={14} /></i>
            </button>
            <button className="btn btn-ghost" onClick={() => scrollToId('work')}>
              <span>Explore Our Work</span><i><ArrowUpRight size={14} /></i>
            </button>
          </div>
          <ul className="trust hero-in" style={{ '--d': '.8s' } as React.CSSProperties}>
            <li><Compass size={13} /> Strategy to Execution</li>
            <li><Layers size={13} /> Built Around Your Business</li>
          </ul>
        </div>
        <div className="hero-visual" onPointerDown={interact} onPointerMove={interact}>
          <div className="hero-anchor" ref={anchor} data-cursor="Click" onClick={() => select((index + 1) % heroStates.length)}>
            {failed && <div className="hero-fallback">{heroStates[index]}</div>}
          </div>
          <ParticleController index={index} paused={paused} onSelect={select} />
        </div>
      </div>
      <button className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About">
        <span className="mouse"><i /></span> Scroll
      </button>
    </section>
  )
}
