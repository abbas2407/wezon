/**
 * Target formations for the hero particle system.
 * Every shape returns exactly `n` particles so identity is kept between states.
 * World units: the composition fits roughly inside [-2.2, 2.2].
 */
import { palette } from '../config/brand'

export type Motion = 0 | 1 | 2 | 3 | 4 // breathe, orbit, pulse, layer drift, wave

export interface Shape {
  pos: Float32Array
  col: Float32Array
  motion: Float32Array // [type, param] per particle
  lines: number[] // xyz pairs
  paths: [number[], number[]][] // travelling dots
}

type P = { x: number; y: number; z: number; c: string; m?: Motion; a?: number }

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

/** Deterministic random so formations are stable between visits. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

/** Halftone (hex grid) fill of a rounded rectangle, or just its border when `border` > 0. */
function rect(out: P[], cx: number, cy: number, w: number, h: number, z: number, c: string, step: number, opts: { r?: number; border?: number; m?: Motion; a?: number } = {}) {
  const { r = 0.04, border = 0, m = 0, a = 0 } = opts
  const sdf = (x: number, y: number) => {
    const qx = Math.abs(x) - w / 2 + r
    const qy = Math.abs(y) - h / 2 + r
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
  }
  let row = 0
  for (let y = -h / 2; y <= h / 2 + 1e-6; y += step * 0.87, row++) {
    for (let x = -w / 2 + (row % 2) * step * 0.5; x <= w / 2 + 1e-6; x += step) {
      const d = sdf(x, y)
      if (d > 0.005 || (border && d < -border)) continue
      out.push({ x: cx + x, y: cy + y, z, c, m, a })
    }
  }
}

function sphere(out: P[], cx: number, cy: number, cz: number, r: number, count: number, c: string, m: Motion, a: number) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count
    const ring = Math.sqrt(1 - y * y)
    const t = golden * i
    out.push({ x: cx + Math.cos(t) * ring * r, y: cy + y * r, z: cz + Math.sin(t) * ring * r, c, m, a })
  }
}

/** Fit a point list to exactly n particles: trim evenly, or add loose "dust" around it. */
function finish(points: P[], n: number, lines: number[] = [], paths: Shape['paths'] = []): Shape {
  const rand = rng(7)
  const dust = Math.floor(n * 0.05)
  const solid = n - dust
  let pts = points
  if (pts.length > solid) {
    const stride = pts.length / solid
    pts = Array.from({ length: solid }, (_, i) => points[Math.floor(i * stride)])
  } else {
    const base = pts.length
    for (let i = 0; pts.length < solid; i++) {
      // second, slightly offset layer gives the surfaces depth
      const p = points[(i * 7) % base]
      pts.push({ ...p, x: p.x + (rand() - 0.5) * 0.025, y: p.y + (rand() - 0.5) * 0.025, z: p.z - 0.07 - rand() * 0.05 })
    }
  }
  for (let i = 0; i < dust; i++) {
    const t = rand() * Math.PI * 2
    const r = 1.9 + rand() * 0.9
    pts.push({ x: Math.cos(t) * r, y: Math.sin(t) * r * 0.85, z: (rand() - 0.5) * 1.6, c: [palette.accent, palette.accentSoft, palette.coral][i % 3], m: 0, a: rand() * 6 })
  }

  const shape: Shape = { pos: new Float32Array(n * 3), col: new Float32Array(n * 3), motion: new Float32Array(n * 2), lines, paths }
  // Shuffle so neighbouring particle ids do not move as a block.
  const order = Array.from({ length: n }, (_, i) => i)
  const shuffle = rng(99)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(shuffle() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  pts.forEach((p, i) => {
    const k = order[i]
    shape.pos.set([p.x, p.y, p.z], k * 3)
    shape.col.set(rgb(p.c), k * 3)
    shape.motion.set([p.m ?? 0, p.a ?? 0], k * 2)
  })
  return shape
}

const { accent, accentSoft, accentDeep, white, coral } = palette

/** 01 — interconnected business network */
export function network(n: number): Shape {
  const pts: P[] = []
  const lines: number[] = []
  const paths: Shape['paths'] = []
  sphere(pts, 0, 0, 0, 0.62, Math.floor(n * 0.24), accent, 2, 0)
  sphere(pts, 0, 0, 0, 0.3, Math.floor(n * 0.07), white, 2, 1.5)
  const nodes: [number, number, number, string][] = [
    [-1.55, 0.95, 0.2, accentSoft],
    [1.45, 1.15, -0.3, coral],
    [1.8, -0.2, 0.35, accent],
    [0.95, -1.4, -0.2, white],
    [-1.15, -1.25, 0.4, accentDeep],
    [-1.85, -0.15, -0.35, accent],
    [0.05, 1.75, 0.1, white],
  ]
  nodes.forEach(([x, y, z, c], i) => {
    sphere(pts, x, y, z, 0.25, Math.floor(n * 0.055), c, 2, i)
    sphere(pts, x, y, z, 0.42, Math.floor(n * 0.012), accentSoft, 1, i)
    lines.push(0, 0, 0, x, y, z)
    paths.push([[0, 0, 0], [x, y, z]])
    const next = nodes[(i + 1) % nodes.length]
    lines.push(x, y, z, next[0], next[1], next[2])
  })
  return finish(pts, n, lines, paths)
}

/** 02 — layered browser surfaces */
export function platforms(n: number): Shape {
  const pts: P[] = []
  const s = 0.062
  const windowAt = (cx: number, cy: number, w: number, h: number, z: number, c: string, layer: number) => {
    rect(pts, cx, cy, w, h, z, c, s, { border: 0.075, r: 0.12, m: 3, a: layer })
    rect(pts, cx, cy + h / 2 - 0.14, w - 0.08, 0.2, z, c, s, { m: 3, a: layer })
    ;[0, 1, 2].forEach((i) => rect(pts, cx - w / 2 + 0.17 + i * 0.13, cy + h / 2 - 0.14, 0.09, 0.09, z + 0.03, i === 0 ? coral : white, 0.035, { r: 0.045, m: 3, a: layer }))
  }
  windowAt(-0.45, 0.55, 2.6, 1.8, -0.75, accentDeep, 0)
  windowAt(0.05, 0.05, 2.7, 1.9, 0, accent, 1)
  rect(pts, -0.55, 0.3, 1.15, 0.6, 0.06, accentSoft, s, { m: 3, a: 1 })
  ;[0.45, 0.25].forEach((y, i) => rect(pts, 0.75, y, 0.8 - i * 0.2, 0.09, 0.06, white, s, { m: 3, a: 1 }))
  ;[-0.75, 0.05, 0.85].forEach((x, i) => rect(pts, x, -0.48, 0.68, 0.55, 0.06, i === 1 ? coral : accentSoft, s, { m: 3, a: 1 }))
  rect(pts, 1.2, -0.85, 1.25, 0.95, 0.75, white, s, { border: 0.07, r: 0.12, m: 3, a: 2 })
  ;[0.22, 0.5, 0.36, 0.62].forEach((h, i) => rect(pts, 0.82 + i * 0.25, -1.2 + h / 2, 0.14, h, 0.75, i === 3 ? coral : accent, s * 0.8, { m: 3, a: 2 }))
  const paths: Shape['paths'] = [
    [[-1.5, 1.1, -0.75], [-0.55, 0.3, 0.06]],
    [[0.75, 0.45, 0.06], [1.2, -0.85, 0.75]],
    [[0.05, -0.48, 0.06], [-0.45, 1.3, -0.75]],
    [[0.85, -0.48, 0.06], [1.6, -0.6, 0.75]],
  ]
  return finish(pts, n, [], paths)
}

/** 03 — smartphone silhouette; `variant` rearranges the interface inside. */
export function phone(n: number, variant = 0): Shape {
  const pts: P[] = []
  const s = 0.062
  rect(pts, 0, 0, 1.85, 3.75, 0, accent, 0.052, { border: 0.11, r: 0.34, m: 2 })
  rect(pts, 0, 0, 1.85, 3.75, -0.2, accentDeep, 0.07, { border: 0.05, r: 0.34, m: 2 })
  rect(pts, 0, 1.66, 0.55, 0.13, 0.05, white, s * 0.8, { r: 0.06 })
  if (variant % 2 === 0) {
    rect(pts, 0, 1.08, 1.4, 0.68, 0.14, accentSoft, s, { r: 0.1, m: 2, a: 1 })
    ;[0.32, -0.22, -0.76].forEach((y, i) => {
      rect(pts, -0.52, y, 0.34, 0.34, 0.14, i === 1 ? coral : accent, s, { r: 0.1, m: 2, a: i + 2 })
      rect(pts, 0.22, y + 0.08, 0.9, 0.09, 0.14, white, s)
      rect(pts, 0.07, y - 0.09, 0.6, 0.07, 0.14, accentDeep, s)
    })
  } else {
    ;[-0.37, 0.37].forEach((x, i) => {
      rect(pts, x, 1.03, 0.64, 0.72, 0.14, i ? coral : accent, s, { r: 0.1, m: 2, a: i })
      rect(pts, x, 0.21, 0.64, 0.72, 0.14, i ? accentSoft : white, s, { r: 0.1, m: 2, a: i + 2 })
    })
    ;[0.3, 0.62, 0.45, 0.82, 0.55].forEach((h, i) => rect(pts, -0.56 + i * 0.28, -1.07 + h / 2, 0.18, h, 0.14, accentSoft, s * 0.85, { m: 2, a: i }))
  }
  rect(pts, 0, -1.42, 1.4, 0.24, 0.14, accent, s, { r: 0.12, m: 2, a: 4 })
  // floating notifications around the device
  rect(pts, -1.45, 0.75, 0.75, 0.34, 0.5, white, s, { r: 0.12, m: 3, a: 0 })
  rect(pts, 1.5, 0.05, 0.62, 0.62, 0.35, coral, s, { r: 0.18, m: 3, a: 2 })
  sphere(pts, -1.35, -0.9, 0.3, 0.26, 90, accentSoft, 1, 2)
  sphere(pts, 1.35, 1.35, -0.2, 0.18, 60, accent, 1, 4)
  return finish(pts, n)
}

/** 04 — flowing waves and browser surfaces; variant 1 resolves into a tidy layout. */
export function design(n: number, variant = 0): Shape {
  const pts: P[] = []
  if (variant % 2 === 0) {
    const bands = [accentDeep, accent, accentSoft, white, coral]
    const cols = Math.ceil(Math.sqrt((n * 0.95) / 5) * 1.9)
    const rows = Math.ceil((n * 0.95) / 5 / cols)
    bands.forEach((c, b) => {
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const u = i / (cols - 1)
          const v = j / (rows - 1)
          const x = (u - 0.5) * 4
          const y = (b - 2) * 0.55 + Math.sin(u * 5 + b * 0.8) * 0.34 + (v - 0.5) * 0.3
          pts.push({ x, y, z: Math.cos(u * 4 + b) * 0.35 + (v - 0.5) * 0.8, c, m: 4, a: u * 6 + b })
        }
      }
    })
  } else {
    const s = 0.062
    rect(pts, 0, 0, 3.3, 2.5, -0.2, accent, s, { border: 0.09, r: 0.14 })
    rect(pts, 0, 1.03, 3.15, 0.22, -0.2, accentDeep, s)
    ;[0.52, 0.28].forEach((y, i) => rect(pts, -0.7 + i * -0.15, y, 1.4 - i * 0.3, 0.15, 0.1, white, s, { m: 4, a: i }))
    rect(pts, -1.1, -0.02, 0.6, 0.18, 0.2, coral, s, { r: 0.09, m: 4, a: 2 })
    rect(pts, 0.85, 0.32, 1.25, 0.85, 0.25, accentSoft, s, { r: 0.12, m: 4, a: 3 })
    ;[-1.02, 0, 1.02].forEach((x, i) => rect(pts, x, -0.68, 0.9, 0.7, 0.05, i === 1 ? accentDeep : accent, s, { r: 0.1, m: 4, a: i + 3 }))
    rect(pts, 1.75, -0.95, 0.72, 1.3, 0.65, white, s, { border: 0.08, r: 0.14, m: 4, a: 5 })
    rect(pts, 1.75, -0.75, 0.46, 0.4, 0.65, coral, s, { m: 4, a: 5 })
  }
  return finish(pts, n)
}

export const builders = [network, platforms, phone, design]
