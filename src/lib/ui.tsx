/** Shared helpers: smooth scrolling, modal events, reveal-on-scroll and masked text. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brand } from '../config/brand'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return
    const l = new Lenis({ lerp: 0.11 })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      l.destroy()
      lenis = null
    }
  }, [])
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.classList.toggle('locked', locked)
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.3 })
  else window.scrollTo({ top: y, behavior: 'auto' })
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const offset = id === 'home' ? 0 : -40
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.3 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset })
}

export type ModalRequest =
  | { type: 'contact'; service?: string }
  | { type: 'project'; index: number }
  | { type: 'privacy' }
  | { type: 'terms' }

export const openModal = (detail: ModalRequest) => window.dispatchEvent(new CustomEvent('wz:modal', { detail }))
export const openContact = (service?: string) => openModal({ type: 'contact', service })

export function openWhatsApp() {
  if (brand.whatsapp) window.open(`https://wa.me/${brand.whatsapp}`, '_blank', 'noopener')
  else openContact()
}

/** Adds `.in` once the element scrolls into view; CSS decides how it animates. */
export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current!
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: `0px 0px -${Math.round(threshold * 50)}% 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return ref
}

export function Reveal({ children, as = 'div', className = '', delay = 0, kind = 'up' }: { children: ReactNode; as?: 'div' | 'p' | 'li' | 'span'; className?: string; delay?: number; kind?: 'up' | 'clip' | 'scale' | 'left' }) {
  const ref = useInView<HTMLDivElement>()
  const Tag = as as 'div'
  return (
    <Tag ref={ref} className={`rv rv-${kind} ${className}`} style={{ '--d': `${delay}s` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Word-by-word masked headline. */
export function SplitHeading({ text, className = '', as = 'h2' }: { text: string; className?: string; as?: 'h2' | 'h3' }) {
  const ref = useInView<HTMLHeadingElement>()
  const Tag = as
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span aria-hidden="true" key={i}>
          <span className="mask"><span style={{ '--d': `${i * 0.055}s` } as CSSProperties}>{w}</span></span>{' '}
        </span>
      ))}
    </Tag>
  )
}

export function SectionHead({ eyebrow, title, text, stacked = false }: { eyebrow: string; title: string; text?: string; stacked?: boolean }) {
  return (
    <header className={'sec-head' + (stacked ? ' stacked' : '')}>
      <div>
        <Reveal as="p" className="eyebrow" kind="left">{eyebrow}</Reveal>
        <SplitHeading text={title} />
      </div>
      {text && <Reveal as="p" className="sec-text" delay={0.2}>{text}</Reveal>}
    </header>
  )
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <img src="/wezon-logo-white.svg" alt={brand.name} width={1012} height={157} draggable={false} />
    </span>
  )
}

/** Sent by a service link so the services list can open that row. */
export const SERVICE_EVENT = 'wezon:service'
