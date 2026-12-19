import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X, ArrowRight, Loader2, Mail, CheckCircle2, AlertCircle } from 'lucide-react'
import { brand } from '../config/brand'
import { allServices, projects } from '../config/content'
import { lockScroll, openContact, openModal, type ModalRequest } from '../lib/ui'
import { ProjectVisual } from './Mockups'

type Fields = { name: string; email: string; phone: string; company: string; service: string; message: string }

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Please enter a valid email address.'
  if (f.phone && !/^[+()\d\s-]{7,20}$/.test(f.phone)) e.phone = 'Use digits, spaces, + or - only.'
  if (!f.service) e.service = 'Choose a service.'
  if (f.message.trim().length < 20) e.message = 'Tell us a little more (at least 20 characters).'
  return e
}

const mailto = (f: Fields) =>
  `mailto:${brand.email}?subject=${encodeURIComponent(`Project enquiry: ${f.service}`)}&body=${encodeURIComponent(
    `Name: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nCompany: ${f.company}\nService: ${f.service}\n\n${f.message}`,
  )}`

function ContactForm({ service = '' }: { service?: string }) {
  const [f, setF] = useState<Fields>({ name: '', email: '', phone: '', company: '', service, message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'email'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(f)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement)?.focus()
    // Integration point: set VITE_CONTACT_ENDPOINT to a URL that accepts JSON.
    if (!brand.contactEndpoint) {
      window.location.href = mailto(f)
      return setStatus('email')
    }
    setStatus('sending')
    try {
      const res = await fetch(brand.contactEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent')
    return <div className="form-done" role="status"><CheckCircle2 size={40} /><h3>Message sent.</h3><p>Thank you, {f.name}. We will reply to {f.email}.</p></div>

  const field = (key: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label>
      <span>{label}</span>
      <input name={key} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} aria-invalid={!!errors[key]} {...props} />
      {errors[key] && <em>{errors[key]}</em>}
    </label>
  )

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field('name', 'Name *', { autoComplete: 'name' })}
      {field('email', 'Email *', { type: 'email', autoComplete: 'email' })}
      {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
      {field('company', 'Company', { autoComplete: 'organization' })}
      <label className="full">
        <span>Service required *</span>
        <select name="service" value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })} aria-invalid={!!errors.service}>
          <option value="">Select a service</option>
          {allServices.map((s) => <option key={s}>{s}</option>)}
        </select>
        {errors.service && <em>{errors.service}</em>}
      </label>
      <label className="full">
        <span>Project description *</span>
        <textarea name="message" rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-invalid={!!errors.message} />
        {errors.message && <em>{errors.message}</em>}
      </label>
      {status === 'error' && <p className="form-note error full" role="alert"><AlertCircle size={16} /> We could not send your message. <a href={mailto(f)}>Email it instead</a> or try again.</p>}
      {status === 'email' && <p className="form-note full" role="status"><Mail size={16} /> Your email app should open with the message filled in. It is not sent until you press send there. Nothing opened? Write to {brand.email}.</p>}
      <button className="btn full" disabled={status === 'sending'}>
        <span>{status === 'sending' ? 'Sending…' : brand.contactEndpoint ? 'Send message' : 'Continue in email'}</span>
        <i>{status === 'sending' ? <Loader2 size={14} className="spin" /> : <ArrowRight size={14} />}</i>
      </button>
    </form>
  )
}

const legal = {
  privacy: {
    title: 'Privacy Policy',
    text: [
      'This is a draft policy. Have it reviewed before publishing the site.',
      'We collect only the details you choose to send through the contact form or by email: your name, contact details, company and project description.',
      'We use them to reply to your enquiry and to prepare proposals. We do not sell your information.',
      `To ask for a copy or deletion of your data, write to ${brand.email}.`,
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    text: [
      'These are draft terms. Have them reviewed before publishing the site.',
      'Content on this website is for general information. Project scope, fees and timelines are agreed separately in writing.',
      'Concept projects and interface mockups illustrate our approach and use sample data.',
      `Questions about these terms can be sent to ${brand.email}.`,
    ],
  },
}

export default function Modals() {
  const [modal, setModal] = useState<ModalRequest | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onOpen = (e: Event) => setModal((e as CustomEvent<ModalRequest>).detail)
    window.addEventListener('wz:modal', onOpen)
    return () => window.removeEventListener('wz:modal', onOpen)
  }, [])

  useEffect(() => {
    const d = dialog.current!
    if (modal && !d.open) d.showModal()
    if (!modal && d.open) d.close()
    lockScroll(!!modal)
    d.scrollTop = 0
  }, [modal])

  const wide = modal?.type === 'projects' || modal?.type === 'project'
  return (
    <dialog ref={dialog} className={'modal' + (wide ? ' wide' : '')} data-lenis-prevent onClose={() => setModal(null)} onClick={(e) => e.target === dialog.current && setModal(null)} aria-label="Dialog">
      {modal && (
        <div className="modal-body">
          <button className="modal-x" onClick={() => setModal(null)} aria-label="Close"><X size={18} /></button>
          {modal.type === 'contact' && (
            <>
              <h2>Let’s talk about your project.</h2>
              <p>Share a few details and we will get back to you.</p>
              <ContactForm key={modal.service ?? ''} service={modal.service} />
            </>
          )}
          {modal.type === 'project' && (() => {
            const p = projects[modal.index]
            return (
              <>
                <p className="eyebrow">{p.category} · Concept project</p>
                <h2>{p.title}</h2>
                <p>{p.text}</p>
                <div className="project-media static"><ProjectVisual kind={p.kind} /></div>
                <h4>Services</h4>
                <ul className="chips">{p.services.map((s) => <li key={s}><span>{s}</span></li>)}</ul>
                <button className="btn" onClick={() => openContact(p.services[0])}><span>Build something like this</span><i><ArrowRight size={14} /></i></button>
              </>
            )
          })()}
          {modal.type === 'projects' && (
            <>
              <h2>All concept projects</h2>
              <div className="all-projects">
                {projects.map((p, i) => (
                  <button key={p.title} onClick={() => openModal({ type: 'project', index: i })}>
                    <div className="project-media static"><ProjectVisual kind={p.kind} /></div>
                    <b>{p.title}</b><small>{p.category}</small>
                  </button>
                ))}
              </div>
            </>
          )}
          {(modal.type === 'privacy' || modal.type === 'terms') && (
            <>
              <h2>{legal[modal.type].title}</h2>
              {legal[modal.type].text.map((t) => <p key={t}>{t}</p>)}
            </>
          )}
        </div>
      )}
    </dialog>
  )
}
