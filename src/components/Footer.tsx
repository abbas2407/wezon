import { brand } from '../config/brand'
import { nav, showcases } from '../config/content'
import { openContact, openModal, Reveal, scrollToId, useInView, Wordmark } from '../lib/ui'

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
          <h4>Pages</h4>
          <ul>{nav.slice(0, 5).map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)}>{n.label}</button></li>)}</ul>
        </Reveal>
        <Reveal delay={0.16}>
          <h4>Services</h4>
          <ul>{showcases.map((s) => <li key={s.id}><button onClick={() => openContact(s.service)}>{s.tab}</button></li>)}</ul>
        </Reveal>
        <Reveal delay={0.24}>
          <h4>Contact</h4>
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
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. {brand.tagline}.</span>
        <Social />
      </div>
      <div className="footer-giant rv rv-up" ref={giant}><Wordmark /></div>
    </footer>
  )
}
