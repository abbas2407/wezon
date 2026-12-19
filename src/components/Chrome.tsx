/** Page-level extras: preloader, scroll progress, floating contact, back-to-top and cursor. */
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { brand } from '../config/brand'
import { openWhatsApp, reducedMotion, scrollToId, Wordmark } from '../lib/ui'

/** Dots gather into the sparkle from the wordmark while a counter runs. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (reducedMotion()) {
      setGone(true)
      onDone()
      return
    }
    const c = canvas.current!
    const g = c.getContext('2d')!
    const dots: { x: number; y: number; sx: number; sy: number }[] = []
    // dots fill the star from the logo (path taken from wezon-logo-white.svg)
    const star = new Path2D('M490.191 110.401C490.192 110.397 490.19 110.392 490.185 110.389L469.743 100.148C469.698 100.125 469.656 100.095 469.62 100.059C469.585 100.023 469.555 99.9818 469.532 99.9363L459.299 79.4297C458.07 76.9664 454.057 76.9664 452.828 79.4297L442.595 99.9363C442.573 99.9818 442.543 100.023 442.507 100.059C442.471 100.095 442.429 100.125 442.384 100.148L421.919 110.401C420.689 111.017 419.93 112.285 419.93 113.625C419.93 114.966 420.689 116.233 421.919 116.849L442.384 127.102C442.429 127.125 442.471 127.155 442.507 127.191C442.543 127.227 442.573 127.269 442.595 127.314L452.828 147.821C453.443 149.052 454.708 149.813 456.046 149.813C457.383 149.813 458.649 149.052 459.263 147.821L469.496 127.314C469.519 127.269 469.548 127.227 469.584 127.191C469.62 127.155 469.662 127.125 469.707 127.102L490.173 116.849C491.402 116.233 492.161 114.966 492.161 113.625C492.161 112.294 491.412 111.033 490.196 110.413C490.192 110.411 490.19 110.406 490.191 110.401Z')
    const scale = 300 / 72.23
    for (let y = -150; y <= 150; y += 7)
      for (let x = -150; x <= 150; x += 7) {
        if (g.isPointInPath(star, 456.05 + x / scale, 113.6 + y / scale)) {
          const a = Math.random() * Math.PI * 2
          dots.push({ x, y, sx: Math.cos(a) * 200, sy: Math.sin(a) * 200 })
        }
      }
    let fontsReady = false
    document.fonts.ready.then(() => (fontsReady = true))
    const start = performance.now()
    let raf = 0
    let timer = 0
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / 1300)
      const shown = fontsReady ? t : Math.min(t, 0.9)
      setPct(Math.round(shown * 100))
      const e = 1 - Math.pow(1 - shown, 3)
      g.clearRect(0, 0, 320, 320)
      g.fillStyle = '#FFFFFF'
      for (const d of dots) {
        g.beginPath()
        g.arc(160 + d.sx + (d.x - d.sx) * e, 160 + d.sy + (d.y - d.sy) * e, 2.7, 0, Math.PI * 2)
        g.fill()
      }
      if (shown < 1 && now - start < 4000) raf = requestAnimationFrame(frame)
      else {
        setLeaving(true)
        onDone()
        timer = window.setTimeout(() => setGone(true), 800)
      }
    }
    raf = requestAnimationFrame(frame)
    // Background tabs pause animation frames; never leave the page covered.
    const safety = window.setTimeout(() => { onDone(); setGone(true) }, 5000)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      clearTimeout(safety)
    }
  }, [])

  if (gone) return null
  return (
    <div className={'preloader' + (leaving ? ' leave' : '')} aria-label="Loading" role="status">
      <header><Wordmark /><span>{brand.tagline}</span><span>{brand.location}</span></header>
      <canvas ref={canvas} width={320} height={320} />
      <footer><b>{String(pct).padStart(3, '0')}<sup>%</sup></b><i style={{ transform: `scaleX(${pct / 100})` }} /></footer>
    </div>
  )
}

export function ScrollExtras() {
  const bar = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      bar.current!.style.transform = `scaleX(${p})`
      ring.current!.style.strokeDashoffset = String(1 - p)
      setShow(window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="floaters">
        <button className={'to-top' + (show ? ' show' : '')} onClick={() => scrollToId('home')} aria-label="Back to top" tabIndex={show ? 0 : -1}>
          <svg viewBox="0 0 44 44" aria-hidden="true"><circle ref={ring} cx="22" cy="22" r="20" pathLength={1} /></svg>
          <ArrowUp size={16} />
        </button>
        <button className="wa" onClick={openWhatsApp} aria-label={brand.whatsapp ? 'Chat on WhatsApp' : 'Contact us'}>
          <MessageCircle size={22} />
        </button>
      </div>
    </>
  )
}

export function Cursor() {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || reducedMotion()) return
    const node = el.current!
    const move = (e: PointerEvent) => {
      node.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      const label = (e.target as Element).closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? ''
      node.firstElementChild!.textContent = label
      node.classList.toggle('on', !!label)
    }
    const leave = () => node.classList.remove('on')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div className="cursor" ref={el} aria-hidden="true"><span /></div>
}
