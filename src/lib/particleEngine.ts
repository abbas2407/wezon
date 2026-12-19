/** Three.js hero particle system: GPU morphing between formations. */
import * as THREE from 'three'
import { builders, type Shape } from './shapes'
import { palette } from '../config/brand'

const SPREAD = 0.35 // share of the transition used to stagger particles
const DURATION = 1.9 // seconds

const vertex = /* glsl */ `
attribute vec3 aFrom, aTo, aColFrom, aColTo;
attribute vec2 aMotFrom, aMotTo;
attribute vec4 aRand;
uniform float uProgress, uTime, uSize, uScale, uMotion;
uniform vec2 uRes, uMouse;
uniform vec3 uOffset;
varying vec3 vColor;
varying float vAlpha, vStretch, vLen;
varying vec2 vDir;

float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }

vec3 live(vec3 p, vec2 m){
  float t = uTime;
  if (m.x < .5) p.z += sin(t*.9 + aRand.x*6.28) * .025;
  else if (m.x < 1.5) { // orbit its own cluster
    float a = t*.6 + m.y; p.x += cos(a + aRand.y*6.28)*.07; p.y += sin(a*1.3 + aRand.y*6.28)*.07;
  } else if (m.x < 2.5) p *= 1. + sin(t*2.2 - m.y*.9) * .012;
  else if (m.x < 3.5) { p.z += sin(t*.8 + m.y*2.1) * .16; p.y += sin(t*.6 + m.y*1.7) * .045; }
  else { p.y += sin(t*1.4 - m.y) * .09; p.x += sin(t*.7 + m.y*.5) * .04; p *= 1. + sin(t*.5)*.02; }
  return p;
}

vec3 at(float progress){
  float k = clamp((progress - aRand.x*${SPREAD}) / ${1 - SPREAD}, 0., 1.);
  float e = ease(k);
  vec3 p = mix(live(aFrom, aMotFrom), live(aTo, aMotTo), e);
  float bulge = sin(e * 3.14159);
  // disperse on an arc instead of flying in a straight line
  float a = bulge * (.9 + aRand.y*.6);
  p.xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xy;
  p += (aRand.yzw - .5) * bulge * 1.3;
  return p;
}

vec4 project(vec3 p){
  vec3 w = p * uScale;
  vec4 mw = modelMatrix * vec4(w, 1.);
  mw.xyz += uOffset;
  vec2 d = mw.xy - uMouse;
  float push = smoothstep(.75, 0., length(d));
  mw.xy += normalize(d + 1e-4) * push * .22;
  mw.z += push * .2;
  return projectionMatrix * viewMatrix * mw;
}

void main(){
  vec4 now = project(at(uProgress));
  vec4 before = project(at(uProgress - .045 * uMotion));
  vec2 vel = (now.xy/now.w - before.xy/before.w) * uRes * .5;
  float speed = min(length(vel), 30.);
  float base = uSize * (.75 + aRand.z*.55) * (7. / now.w);
  float len = base + speed * 1.1;
  gl_Position = now;
  gl_PointSize = len;
  vDir = speed > .5 ? normalize(vel) : vec2(1., 0.);
  vStretch = base / len;
  vLen = len;
  float k = ease(clamp((uProgress - aRand.x*${SPREAD}) / ${1 - SPREAD}, 0., 1.));
  vColor = mix(aColFrom, aColTo, k);
  vAlpha = (.62 + aRand.w*.38) * clamp(1.35 - (now.w - 6.)*.25, .35, 1.);
}
`

const fragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha, vStretch, vLen;
varying vec2 vDir;
void main(){
  vec2 p = gl_PointCoord - .5; p.y = -p.y;
  vec2 q = vec2(dot(p, vDir), dot(p, vec2(-vDir.y, vDir.x)));
  float r = vStretch * .5;
  q.x -= clamp(q.x, -(.5 - r), .5 - r);
  float d = length(q);
  float aa = 1.2 / vLen;
  float a = smoothstep(r, r - aa, d);
  if (a < .02) discard;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`

export class ParticleEngine {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
  private group = new THREE.Group()
  private geo = new THREE.BufferGeometry()
  private mat: THREE.ShaderMaterial
  private lineMat = new THREE.LineBasicMaterial({ color: palette.accent, transparent: true, opacity: 0 })
  private lines = new THREE.LineSegments(new THREE.BufferGeometry(), this.lineMat)
  private travellers: THREE.Points
  private dust: THREE.Points
  private count: number
  private cache = new Map<string, Shape>()
  private shape!: Shape
  private index = 0
  private variant = 0
  private progress = 0
  private sinceChange = 0
  private time = 0
  private raf = 0
  private last = 0
  private visible = true
  private pointer = new THREE.Vector2(0, 0)
  private mouseWorld = new THREE.Vector2(99, 99)
  private observer: IntersectionObserver
  private resizer: ResizeObserver
  private reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  constructor(private canvas: HTMLCanvasElement, private anchor: HTMLElement) {
    const w = window.innerWidth
    this.count = w < 700 ? 1900 : w < 1100 ? 3000 : 4600
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    this.camera.position.z = 7

    this.mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: 6 },
        uScale: { value: 1 },
        uMotion: { value: this.reduced ? 0 : 1 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: this.mouseWorld },
        uOffset: { value: new THREE.Vector3() },
      },
    })

    const n = this.count
    const attr = (size: number) => new THREE.BufferAttribute(new Float32Array(n * size), size)
    ;(['position', 'aFrom', 'aTo', 'aColFrom', 'aColTo'] as const).forEach((k) => this.geo.setAttribute(k, attr(3)))
    this.geo.setAttribute('aMotFrom', attr(2))
    this.geo.setAttribute('aMotTo', attr(2))
    const rand = attr(4)
    for (let i = 0; i < n * 4; i++) (rand.array as Float32Array)[i] = Math.random()
    this.geo.setAttribute('aRand', rand)

    // Opening state: particles scattered on a wide swirl.
    const from = this.array('aFrom')
    const colFrom = this.array('aColFrom')
    for (let i = 0; i < n; i++) {
      const t = Math.random() * Math.PI * 2
      const r = 1.6 + Math.random() * 2.2
      from.set([Math.cos(t) * r, Math.sin(t) * r, (Math.random() - 0.5) * 3], i * 3)
      colFrom.set([0.3, 0.49, 1], i * 3)
    }

    const points = new THREE.Points(this.geo, this.mat)
    points.frustumCulled = false

    const soft = dotTexture()
    const tGeo = new THREE.BufferGeometry()
    tGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3))
    this.travellers = new THREE.Points(tGeo, new THREE.PointsMaterial({ color: palette.coral, size: 0.11, map: soft, transparent: true, depthWrite: false, opacity: 0 }))
    this.travellers.frustumCulled = false

    const dGeo = new THREE.BufferGeometry()
    const dPos = new Float32Array(160 * 3)
    for (let i = 0; i < 160; i++) dPos.set([(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 3 - 1], i * 3)
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))
    this.dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: palette.accentSoft, size: 0.045, map: soft, transparent: true, opacity: 0.45, depthWrite: false }))

    this.group.add(points, this.lines, this.travellers)
    this.scene.add(this.dust, this.group)
    this.setTarget(this.get(0, 0))

    this.resizer = new ResizeObserver(() => this.resize())
    this.resizer.observe(canvas.parentElement!)
    this.resizer.observe(anchor)
    this.observer = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible) this.start()
    })
    this.observer.observe(canvas)
    window.addEventListener('pointermove', this.onPointer, { passive: true })
    document.addEventListener('visibilitychange', this.onVisibility)
    this.resize()
    this.start()
  }

  private array(name: string) {
    return (this.geo.getAttribute(name) as THREE.BufferAttribute).array as Float32Array
  }

  private get(index: number, variant: number) {
    const key = `${index}:${variant % 2}`
    let s = this.cache.get(key)
    if (!s) this.cache.set(key, (s = builders[index](this.count, variant)))
    return s
  }

  private setTarget(shape: Shape) {
    this.shape = shape
    this.array('aTo').set(shape.pos)
    this.array('aColTo').set(shape.col)
    this.array('aMotTo').set(shape.motion)
    ;['aFrom', 'aTo', 'aColFrom', 'aColTo', 'aMotFrom', 'aMotTo'].forEach((k) => (this.geo.getAttribute(k).needsUpdate = true))
    this.lines.geometry.dispose()
    this.lines.geometry = new THREE.BufferGeometry()
    this.lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(shape.lines, 3))
    this.lineMat.opacity = 0
    this.progress = this.reduced ? 1 : 0
    this.sinceChange = 0
  }

  /** Freeze the current in-between positions as the new start, so nothing resets. */
  private capture() {
    const from = this.array('aFrom'), to = this.array('aTo')
    const cf = this.array('aColFrom'), ct = this.array('aColTo')
    const mf = this.array('aMotFrom'), mt = this.array('aMotTo')
    const rand = this.array('aRand')
    for (let i = 0; i < this.count; i++) {
      const rx = rand[i * 4], ry = rand[i * 4 + 1]
      const k = Math.min(1, Math.max(0, (this.progress - rx * SPREAD) / (1 - SPREAD)))
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
      const bulge = Math.sin(e * Math.PI)
      const j = i * 3
      let x = from[j] + (to[j] - from[j]) * e
      let y = from[j + 1] + (to[j + 1] - from[j + 1]) * e
      let z = from[j + 2] + (to[j + 2] - from[j + 2]) * e
      const a = bulge * (0.9 + ry * 0.6)
      ;[x, y] = [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y]
      x += (ry - 0.5) * bulge * 1.3
      y += (rand[i * 4 + 2] - 0.5) * bulge * 1.3
      z += (rand[i * 4 + 3] - 0.5) * bulge * 1.3
      from[j] = x; from[j + 1] = y; from[j + 2] = z
      for (let c = 0; c < 3; c++) cf[j + c] += (ct[j + c] - cf[j + c]) * e
      if (e > 0.5) { mf[i * 2] = mt[i * 2]; mf[i * 2 + 1] = mt[i * 2 + 1] }
    }
  }

  setState(index: number) {
    if (index === this.index) return
    this.capture()
    this.index = index
    this.variant = 0
    this.setTarget(this.get(index, 0))
    this.start()
  }

  private onPointer = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect()
    this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1))
  }

  private onVisibility = () => { if (!document.hidden) this.start() }

  private resize() {
    const host = this.canvas.parentElement!
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    // Map the DOM placeholder to world space so layout stays in CSS.
    const worldH = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z
    const unit = worldH / h
    const c = host.getBoundingClientRect(), a = this.anchor.getBoundingClientRect()
    const ox = (a.left + a.width / 2 - (c.left + w / 2)) * unit
    const oy = -(a.top + a.height / 2 - (c.top + h / 2)) * unit
    const scale = (Math.min(a.width, a.height) * unit) / 4.3
    this.mat.uniforms.uOffset.value.set(ox, oy, 0)
    this.mat.uniforms.uScale.value = scale
    this.lines.scale.setScalar(scale)
    this.travellers.scale.setScalar(scale)
    ;(this.travellers.material as THREE.PointsMaterial).size = 0.11 * scale
    this.lines.position.set(ox, oy, 0)
    this.travellers.position.set(ox, oy, 0)
    const dpr = this.renderer.getPixelRatio()
    this.mat.uniforms.uRes.value.set(w * dpr, h * dpr)
    this.mat.uniforms.uSize.value = Math.max(2.6, Math.min(a.width, a.height) / 108) * dpr
    this.render()
  }

  private start() {
    if (this.raf || !this.visible || document.hidden) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.tick)
  }

  private tick = (now: number) => {
    this.raf = 0
    const dt = Math.min(0.1, (now - this.last) / 1000)
    this.last = now
    if (!this.reduced) this.time += dt
    this.progress = Math.min(1, this.progress + dt / DURATION)
    this.sinceChange += dt
    // Mobile interface rearranges; the design waves settle into a layout.
    if (!this.reduced && (this.index === 2 || this.index === 3) && this.sinceChange > 3.6) {
      this.capture()
      this.setTarget(this.get(this.index, ++this.variant))
    }
    this.render()
    if (this.visible && !document.hidden && !(this.reduced && this.progress >= 1)) this.raf = requestAnimationFrame(this.tick)
  }

  private render() {
    const t = this.time
    this.mat.uniforms.uProgress.value = this.progress
    this.mat.uniforms.uTime.value = t
    const px = this.reduced ? 0 : this.pointer.x, py = this.reduced ? 0 : this.pointer.y
    const worldH = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z
    this.mouseWorld.set((this.pointer.x * worldH * this.camera.aspect) / 2, (this.pointer.y * worldH) / 2)

    const yaw = Math.sin(t * (this.index === 0 ? 0.28 : 0.45)) * (this.index === 0 ? 0.55 : 0.24) + px * 0.2
    const pitch = Math.sin(t * 0.33) * 0.07 - py * 0.12
    // Particles rotate about the composition centre: model rotation first, then offset in the shader.
    this.group.children[0].rotation.set(pitch, yaw, 0)
    this.lines.rotation.set(pitch, yaw, 0)
    this.travellers.rotation.set(pitch, yaw, 0)
    this.dust.position.set(px * -0.12, py * -0.1, 0)
    this.dust.rotation.z = Math.sin(t * 0.05) * 0.08

    const settled = Math.max(0, (this.progress - 0.6) / 0.4)
    this.lineMat.opacity = settled * 0.32
    const paths = this.shape.paths
    ;(this.travellers.material as THREE.PointsMaterial).opacity = paths.length ? settled : 0
    if (paths.length) {
      const attr = this.travellers.geometry.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < 24; i++) {
        const [a, b] = paths[i % paths.length]
        const k = (t * 0.28 + i * 0.137) % 1
        attr.setXYZ(i, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k)
      }
      attr.needsUpdate = true
    }
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.observer.disconnect()
    this.resizer.disconnect()
    window.removeEventListener('pointermove', this.onPointer)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.geo.dispose()
    this.mat.dispose()
    this.renderer.dispose()
  }
}

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(32, 32, 30, 0, Math.PI * 2)
  g.fill()
  return new THREE.CanvasTexture(c)
}
