/** Update 2: the uploaded star follows the mouse in place of the system cursor. */
import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/ui'

export default function StarCursor() {
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = ref.current!
    const root = document.documentElement
    const instant = reducedMotion()
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false

    // The top layer keeps the star above <dialog>; re-showing moves it back on top.
    const raise = () => {
      if (!el.showPopover) return el.removeAttribute('popover')
      if (el.matches(':popover-open')) el.hidePopover()
      el.showPopover()
    }
    const draw = () => (el.style.transform = `translate3d(${x}px, ${y}px, 0)`)
    const tick = () => {
      x += (tx - x) * 0.4
      y += (ty - y) * 0.4
      const settled = Math.abs(tx - x) + Math.abs(ty - y) < 0.2
      if (settled) { x = tx; y = ty }
      draw()
      raf = settled ? 0 : requestAnimationFrame(tick)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !el.naturalWidth) return
      tx = e.clientX
      ty = e.clientY
      if (!shown) {
        shown = true
        x = tx
        y = ty
        raise()
        root.classList.add('star-cursor') // hide the system cursor only once ours works
      }
      el.classList.add('on')
      if (instant) { x = tx; y = ty; draw() }
      else if (!raf) raf = requestAnimationFrame(tick)
    }
    const leave = () => el.classList.remove('on')
    const onModal = () => window.setTimeout(() => shown && raise(), 60)

    window.addEventListener('pointermove', move, { passive: true })
    root.addEventListener('pointerleave', leave)
    window.addEventListener('wz:modal', onModal)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', leave)
      window.removeEventListener('wz:modal', onModal)
      root.classList.remove('star-cursor')
    }
  }, [])

  return <img ref={ref} className="star" src="/cursor-star.png" alt="" aria-hidden="true" popover="manual" draggable={false} />
}
