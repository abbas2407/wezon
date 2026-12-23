import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/ui'

type Props = {
  slug: string
  title: string
  /** Show the browser's player controls (popup). Cards play silently without them. */
  controls?: boolean
  /** Card playback: plays only while on screen. */
  playing?: boolean
}

export default function ProjectVideo({ slug, title, controls = false, playing = !reducedMotion() }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (controls) return
    const v = ref.current!
    if (!playing) return v.pause()
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [controls, playing])

  return (
    <video
      ref={ref}
      className="project-film"
      src={`/work/${slug}.mp4`}
      poster={`/work/${slug}.webp`}
      controls={controls}
      autoPlay={controls && playing}
      muted
      loop
      playsInline
      preload={controls ? 'metadata' : 'none'}
      aria-label={`${title} showcase video`}
    />
  )
}
