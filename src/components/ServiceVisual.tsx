/** Code-drawn interface previews for the service list. Decorative only: no real figures. */
export type VisualKind = 'analytics' | 'flow' | 'signal' | 'code' | 'cube'

function Analytics() {
  const wave = 'M0 118 C40 118 52 62 96 70 S150 128 196 96 S262 30 300 52 S350 60 380 26'
  return (
    <>
      <svg viewBox="0 0 380 200" preserveAspectRatio="none">
        <path className="v-fill" d={`${wave} V200 H0 Z`} />
        <path className="v-wave" d={wave} pathLength={1} />
        {[[96, 70], [196, 96], [300, 52]].map(([x, y], i) => <circle key={x} className="v-node" cx={x} cy={y} r={4} style={{ animationDelay: `${i * 0.5}s` }} />)}
      </svg>
      <span className="v-pill p1">Live dashboard</span>
      <span className="v-pill p2">Reports on auto</span>
    </>
  )
}

function Flow() {
  return (
    <>
      <svg viewBox="0 0 380 200">
        <path className="v-link" d="M86 100 C130 100 130 52 172 52 M86 100 C130 100 130 148 172 148 M236 52 C272 52 266 100 300 100 M236 148 C272 148 266 100 300 100" />
        {[[54, 84], [172, 36], [172, 132], [300, 84]].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><rect className="v-box" width={64} height={32} rx={9} /><circle className="v-node" cx={16} cy={16} r={4} /><path className="v-line" d="M28 12h24M28 20h16" /></g>
        ))}
      </svg>
      <span className="v-pill p1">Active</span>
      <span className="v-pill p3">Synced</span>
    </>
  )
}

function Signal() {
  return (
    <div className="v-signal">
      <i className="v-orb" />
      <div className="v-bars">{Array.from({ length: 22 }, (_, i) => <b key={i} style={{ animationDelay: `${-((i * 7) % 11) * 0.13}s` }} />)}</div>
    </div>
  )
}

function Code() {
  return (
    <div className="v-term">
      <header><i /><i /><i /><span>build.ts</span></header>
      <ol>
        <li><em>const</em> site = <b>create</b>({'{'}</li>
        <li>&nbsp;&nbsp;design: <s>'on-brand'</s>,</li>
        <li>&nbsp;&nbsp;layout: <s>'responsive'</s>,</li>
        <li>&nbsp;&nbsp;search: <s>'ready'</s>,</li>
        <li>{'}'})</li>
        <li><em>await</em> site.<b>deploy</b>()<u /></li>
      </ol>
    </div>
  )
}

function Cube() {
  return (
    <div className="v-space">
      <i className="v-ring" />
      <div className="v-cube">{['f', 'k', 'l', 'r', 't', 'u'].map((f) => <i key={f} className={f} />)}</div>
      <span className="v-pill p1">x 24 · y 08</span>
      <span className="v-pill p3">z 16</span>
    </div>
  )
}

const visuals = { analytics: Analytics, flow: Flow, signal: Signal, code: Code, cube: Cube }

export default function ServiceVisual({ kind }: { kind: VisualKind }) {
  const Draw = visuals[kind]
  return <div className="v" aria-hidden="true"><Draw /></div>
}
