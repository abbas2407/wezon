import { useEffect, useMemo, useState } from 'react'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { brand, coverage } from '../config/brand'
import { engagement } from '../config/content'
import { Reveal, SplitHeading, useInView } from '../lib/ui'

const W = 1000
const H = 440
const projection = geoEquirectangular().scale(W / (2 * Math.PI)).center([0, 12]).translate([W / 2, H / 2])
const project = (p: { lat: number; lng: number }) => projection([p.lng, p.lat])!

/** Rasterise real Natural Earth coastlines, then sample them into dots. */
async function landDots() {
  const topo = (await import('world-atlas/land-110m.json')).default as never as Parameters<typeof feature>[0]
  const land = feature(topo, (topo as never as { objects: { land: never } }).objects.land)
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.beginPath()
  geoPath(projection, g)(land as never)
  g.fill()
  const data = g.getImageData(0, 0, W, H).data
  let d = ''
  for (let y = 4; y < H; y += 7.4)
    for (let x = 4; x < W; x += 7.4) if (data[(Math.round(y) * W + Math.round(x)) * 4 + 3] > 120) d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`
  return d
}

export default function LocationSection() {
  const ref = useInView<HTMLDivElement>(0.3)
  const [dots, setDots] = useState('')
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => { landDots().then(setDots) }, [])

  const hq = project(coverage.hq)
  const routes = useMemo(
    () =>
      coverage.regions.map((r) => {
        const [x, y] = project(r)
        const lift = Math.hypot(x - hq[0], y - hq[1]) * 0.35
        return { ...r, x, y, d: `M${hq[0]} ${hq[1]} Q${(hq[0] + x) / 2} ${Math.min(hq[1], y) - lift} ${x} ${y}` }
      }),
    [],
  )

  return (
    <section className="pad">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <Reveal as="p" className="eyebrow" kind="left">Where we work</Reveal>
            <SplitHeading text="Local understanding. Global possibilities." />
          </div>
          <Reveal className="sec-text" delay={0.2}>
            <p>Wherever your business operates, we bring the right digital expertise to help you move forward. Our base is {brand.location}.</p>
            <ul className="chips">
              {coverage.regions.map((r) => (
                <li key={r.name}>
                  <button aria-pressed={active === r.name} onClick={() => setActive(active === r.name ? null : r.name)} onPointerEnter={() => setActive(r.name)} onPointerLeave={() => setActive(null)}>{r.name}</button>
                </li>
              ))}
            </ul>
          </Reveal>
        </header>
        <div className="map rv rv-scale" ref={ref}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dotted world map with routes from ${coverage.hq.name} to ${coverage.regions.map((r) => r.name).join(', ')}`}>
            <path className="land" d={dots} />
            {routes.map((r, i) => (
              <g key={r.name} className={'route' + (active === r.name ? ' on' : '')}>
                <path d={r.d} pathLength={1} style={{ transitionDelay: `${0.3 + i * 0.18}s` }} />
                <circle className="runner" r="3.5">
                  <animateMotion dur={`${3 + i * 0.4}s`} repeatCount="indefinite" path={r.d} />
                </circle>
                <circle className="ring" cx={r.x} cy={r.y} r="5" />
                <circle className="dot" cx={r.x} cy={r.y} r="4.5" />
                <text x={r.x + (r.name === 'Bengaluru' ? -9 : 9)} y={r.y + (r.name === 'Bengaluru' ? 16 : -7)} textAnchor={r.name === 'Bengaluru' ? 'end' : 'start'}>{r.name}</text>
              </g>
            ))}
            <circle className="ring hq" cx={hq[0]} cy={hq[1]} r="7" />
            <circle className="hq-dot" cx={hq[0]} cy={hq[1]} r="7" />
            <text className="hq-label" x={hq[0] + 12} y={hq[1] + 5}>{coverage.hq.name}</text>
          </svg>
        </div>
        <ol className="engage">
          {engagement.map((e, i) => (
            <Reveal as="li" key={e.title} delay={i * 0.12}><small>0{i + 1}</small><b>{e.title}</b><p>{e.text}</p></Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
