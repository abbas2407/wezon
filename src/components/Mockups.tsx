/** Coded interface mockups (no stock or generated imagery). All names and figures are sample UI data. */
import { Bell, Calendar, Check, Home, Search, ShoppingBag, User, Users } from 'lucide-react'
import type { ProjectKind } from '../config/content'

const Bars = ({ values }: { values: number[] }) => (
  <div className="mk-bars">{values.map((v, i) => <i key={i} style={{ height: `${v}%`, animationDelay: `${i * 0.06}s` }} />)}</div>
)

export function Dashboard({ title = 'Dashboard' }: { title?: string }) {
  return (
    <div className="mk mk-dash">
      <aside><b /><i /><i /><i /><i /></aside>
      <div className="mk-body">
        <header><strong>{title}</strong><em>Sample data</em></header>
        <div className="mk-stats">
          <span><small>Employees</small><b>128</b></span>
          <span><small>Open orders</small><b>64</b></span>
          <span><small>On time</small><b>96%</b></span>
        </div>
        <Bars values={[38, 52, 44, 66, 58, 74, 62, 86, 78, 94]} />
        <ul>
          <li><span>Purchase approval</span><em>Pending</em></li>
          <li><span>Monthly payroll report</span><em className="ok">Ready</em></li>
          <li><span>Stock transfer</span><em className="ok">Done</em></li>
        </ul>
      </div>
    </div>
  )
}

export function PhoneUI({ variant = 0 }: { variant?: 0 | 1 }) {
  return (
    <div className="mk mk-phone">
      <div className="notch" />
      <div className="mk-screen">
        <header><span><small>Good morning</small><b>{variant ? 'My shift' : 'Hi, Ananya'}</b></span><Bell size={14} /></header>
        <div className="mk-hero-card">
          <small>{variant ? 'Clocked in' : 'Leave balance'}</small>
          <b>{variant ? '06:42 h' : '14 days'}</b>
        </div>
        {(variant ? ['Site visit', 'Team stand-up', 'Submit report'] : ['Apply leave', 'View payslip', 'My tasks']).map((t, i) => (
          <div className="mk-row" key={t}><i className={i === 1 ? 'alt' : ''} /><span>{t}<small>Today</small></span><Check size={12} /></div>
        ))}
        <footer><Home size={15} /><Calendar size={15} /><Users size={15} /><User size={15} /></footer>
      </div>
    </div>
  )
}

export function Booking() {
  return (
    <div className="mk mk-browser">
      <div className="mk-bar"><i /><i /><i /><span>book.yourbrand.com</span></div>
      <div className="mk-book">
        <header><strong>Book a session</strong><em>Live</em></header>
        <div className="mk-days">{['Mon 6', 'Tue 7', 'Wed 8', 'Thu 9', 'Fri 10'].map((d, i) => <span key={d} className={i === 3 ? 'on' : ''}>{d}</span>)}</div>
        <div className="mk-slots">{['09:00', '10:00', '11:00', '14:00', '15:30', '17:00'].map((d, i) => <span key={d} className={i === 2 ? 'on' : ''}>{d}</span>)}</div>
        <div className="mk-confirm">Confirm booking</div>
      </div>
    </div>
  )
}

export function Shop() {
  return (
    <div className="mk mk-browser light">
      <div className="mk-bar"><i /><i /><i /><span>store.yourbrand.com</span></div>
      <div className="mk-shop">
        <nav><b>atelier</b><span><Search size={11} /><ShoppingBag size={11} /></span></nav>
        <div className="mk-banner"><strong>The new<br />season edit</strong><em>Shop now</em><i /></div>
        <div className="mk-products">{['Lamp', 'Chair', 'Vase', 'Throw'].map((p, i) => <span key={p}><i className={`p${i}`} /><small>{p}</small></span>)}</div>
      </div>
    </div>
  )
}

const sites = [
  { brandName: 'Northline', head: 'Engineering that holds up.', tone: 't0' },
  { brandName: 'Sage & Stone', head: 'Stay a little longer.', tone: 't1' },
  { brandName: 'Meridian Legal', head: 'Clear counsel, plainly.', tone: 't2' },
  { brandName: 'Fieldcraft', head: 'Grown with care.', tone: 't3' },
  { brandName: 'Pulse Studio', head: 'Six weeks to stronger.', tone: 't4' },
  { brandName: 'Harbour & Co', head: 'Spaces worth keeping.', tone: 't5' },
]
export const siteNames = sites.map((s) => s.brandName)

export function SiteUI({ variant }: { variant: number }) {
  const s = sites[variant % sites.length]
  return (
    <div className={`mk mk-site ${s.tone}`}>
      <div className="mk-bar"><i /><i /><i /></div>
      <div className="mk-page">
        <nav><b>{s.brandName}</b><span><i /><i /><i /></span></nav>
        <div className="art"><i /><i /><i /></div>
        <h5>{s.head}</h5>
        <em>Enquire</em>
        <div className="cols"><i /><i /><i /></div>
      </div>
    </div>
  )
}

export function ProjectVisual({ kind }: { kind: ProjectKind }) {
  return (
    <div className={`pv pv-${kind}`} aria-hidden="true">
      {kind === 'dashboard' && <><Dashboard title="Overview" /><div className="pv-chip">✓ Report generated</div></>}
      {kind === 'erp' && <><Dashboard title="Production" /><div className="pv-side"><PhoneUI variant={1} /></div></>}
      {kind === 'shop' && <><Shop /><div className="pv-side"><PhoneUI /></div></>}
      {kind === 'staff' && <div className="pv-trio"><PhoneUI /><PhoneUI variant={1} /><PhoneUI /></div>}
      {kind === 'booking' && <><Booking /><div className="pv-chip">New booking · Thu 11:00</div></>}
      {kind === 'corporate' && <><SiteUI variant={2} /><div className="pv-side"><SiteUI variant={5} /></div></>}
    </div>
  )
}
