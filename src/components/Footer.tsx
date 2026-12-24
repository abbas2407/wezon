import { brand } from '../config/brand'
import { allServices, nav, serviceCards } from '../config/content'
import { openContact, openModal, Reveal, scrollToId, SERVICE_EVENT, useInView, Wordmark } from '../lib/ui'

// a real link for search engines and new tabs; a plain click scrolls there and opens the row
function openService(e: React.MouseEvent, id: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  window.history.replaceState(null, '', `#service-${id}`)
  const from = e.detail > 0 ? { x: e.clientX, y: e.clientY } : undefined
  window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: { id, from } }))
}

export default function Footer() {
  const giant = useInView<HTMLDivElement>(0.05)
  const social = brand.social.filter((s) => s.href)
  const Social = () => (
    <ul className="social">
      {social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
      <li><a href={`mailto:${brand.email}`}>Email</a></li>
    </ul>
  )
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <Reveal className="footer-about">
          <Wordmark />
          <p>{brand.description}</p>
          <Social />
        </Reveal>
        <Reveal delay={0.08}>
          <h2>Pages</h2>
          <ul>{nav.slice(0, 5).map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)}>{n.label}</button></li>)}</ul>
        </Reveal>
        <Reveal delay={0.16}>
          <h2>Contact</h2>
          <ul>
            <li><button onClick={() => openContact()}>Contact us</button></li>
            <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            {brand.phone && <li><a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></li>}
            <li>{brand.location}</li>
            <li><button onClick={() => openModal({ type: 'privacy' })}>Privacy Policy</button></li>
            <li><button onClick={() => openModal({ type: 'terms' })}>Terms &amp; Conditions</button></li>
          </ul>
        </Reveal>
      </div>
      <Reveal className="wrap all-services">
        <h2>Our services</h2>
        <nav aria-label="Our services">
          {allServices.map((name) => {
            const id = serviceCards.find((c) => c.service === name)!.id
            return <a key={name} href={`#service-${id}`} onClick={(e) => openService(e, id)}>{name}</a>
          })}
        </nav>
      </Reveal>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. {brand.tagline}.</span>
        <Social />
      </div>
      <div className="footer-giant rv rv-up" ref={giant}><Wordmark /></div>
    </footer>
  )
}
