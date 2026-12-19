/**
 * Update 2: the "neural web" from hero_2b_neural_web.html, site-wide.
 * Same constants, colours and motion as the original. One simulation in viewport
 * coordinates, drawn behind the page and again inside sections with solid backgrounds.
 */
import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/ui'

const CONNECT_DIST = 110
const MOUSE_DIST = 130
const AREA_PER_POINT = 6100 // 55 points on the original 700x480 demo
const SOLID_SECTIONS = '.process, .footer'

type Pt = { x: number; y: number; vx: number; vy: number }

export default function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const main = ref.current!
    const dpr = Math.min(window.devicePixelRatio, 2)
    const still = reducedMotion()
    const mouse = { x: -999, y: -999 }
    let W = 0, H = 0, raf = 0, last = 0
    let pts: Pt[] = []

    const mirrors = [...document.querySelectorAll<HTMLElement>(SOLID_SECTIONS)].map((host) => {
      const canvas = document.createElement('canvas')
      canvas.className = 'web-mirror'
      canvas.setAttribute('aria-hidden', 'true')
      host.append(canvas)
      return { host, canvas }
    })

    const fit = (c: HTMLCanvasElement, w: number, h: number) => {
      if (c.width !== Math.round(w * dpr)) c.width = Math.round(w * dpr)
      if (c.height !== Math.round(h * dpr)) c.height = Math.round(h * dpr)
    }

    const resize = () => {
      const w = window.innerWidth
      const reseed = w !== W // mobile toolbars change only the height
      W = w
      H = window.innerHeight
      fit(main, W, H)
      if (reseed) {
        const count = Math.max(45, Math.min(220, Math.round((W * H) / AREA_PER_POINT)))
        pts = Array.from({ length: count }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
        }))
      }
    }

    const step = (k: number) => {
      for (const p of pts) {
        p.x += p.vx * k
        p.y += p.vy * k
        if (p.x < 0) p.vx = Math.abs(p.vx)
        else if (p.x > W) p.vx = -Math.abs(p.vx)
        if (p.y < 0) p.vy = Math.abs(p.vy)
        else if (p.y > H) p.vy = -Math.abs(p.vy)
        const dx = mouse.x - p.x, dy = mouse.y - p.y
        const d = Math.hypot(dx, dy)
        if (d < MOUSE_DIST && d > 0) {
          p.x -= (dx / d) * 0.8 * k
          p.y -= (dy / d) * 0.8 * k
        }
      }
    }

    const line = (ctx: CanvasRenderingContext2D, ax: number, ay: number, bx: number, by: number, a: number) => {
      ctx.beginPath()
      ctx.moveTo(ax, ay)
      ctx.lineTo(bx, by)
      ctx.strokeStyle = `rgba(240,240,240,${a})`
      ctx.stroke()
    }

    const paint = (ctx: CanvasRenderingContext2D) => {
      ctx.lineWidth = 0.5
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]
          const dx = p.x - q.x, dy = p.y - q.y
          if (Math.abs(dx) >= CONNECT_DIST || Math.abs(dy) >= CONNECT_DIST) continue
          const d = Math.hypot(dx, dy)
          if (d < CONNECT_DIST) line(ctx, p.x, p.y, q.x, q.y, (1 - d / CONNECT_DIST) * 0.18)
        }
        const md = Math.hypot(mouse.x - p.x, mouse.y - p.y)
        if (md < MOUSE_DIST) line(ctx, p.x, p.y, mouse.x, mouse.y, (1 - md / MOUSE_DIST) * 0.5)
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240,240,240,${md < MOUSE_DIST ? 0.7 : 0.2})`
        ctx.fill()
      }
    }

    const layer = (canvas: HTMLCanvasElement, left: number, top: number) => {
      const ctx = canvas.getContext('2d')!
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr)
      paint(ctx)
    }

    const render = () => {
      layer(main, 0, 0)
      for (const { host, canvas } of mirrors) {
        const r = host.getBoundingClientRect()
        if (r.bottom < 0 || r.top > H) continue
        fit(canvas, host.offsetWidth, host.offsetHeight)
        const c = canvas.getBoundingClientRect()
        layer(canvas, c.left, c.top)
      }
    }

    const frame = (ts: number) => {
      // speeds are per frame at 60 Hz, as in the original
      step(last ? Math.min((ts - last) / 16.67, 3) : 1)
      last = ts
      render()
      raf = requestAnimationFrame(frame)
    }

    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const clear = () => { mouse.x = -999; mouse.y = -999 }
    const release = (e: PointerEvent) => e.pointerType === 'touch' && clear()
    const onResize = () => { resize(); if (still) render() }

    resize()
    window.addEventListener('resize', onResize)
    if (still) {
      render()
      window.addEventListener('scroll', render, { passive: true })
    } else {
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerup', release)
      window.addEventListener('pointercancel', clear)
      document.documentElement.addEventListener('pointerleave', clear)
      raf = requestAnimationFrame(frame)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', render)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', clear)
      document.documentElement.removeEventListener('pointerleave', clear)
      mirrors.forEach((m) => m.canvas.remove())
    }
  }, [])

  return <canvas ref={ref} className="web-bg" aria-hidden="true" />
}
