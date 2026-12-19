import { ArrowUpRight } from 'lucide-react'
import { projects } from '../config/content'
import { openModal, Reveal, SectionHead } from '../lib/ui'
import { ProjectVisual } from './Mockups'

export default function ProjectsSection() {
  return (
    <section id="work" className="pad">
      <div className="wrap">
        <SectionHead eyebrow="Selected work" title="Digital solutions. Real-world impact." text="Explore a selection of digital experiences, platforms and systems designed to solve meaningful business challenges." />
        <p className="concept-note">Concept projects shown to illustrate our approach. They are not client case studies.</p>
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.title} kind="clip" className="project" delay={(i % 2) * 0.12}>
              <button className="project-media" data-cursor="View" onClick={() => openModal({ type: 'project', index: i })} aria-label={`View ${p.title}`}>
                <span className="tag">{p.category} · Concept</span>
                <ProjectVisual kind={p.kind} />
              </button>
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul>{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
                <button className="link" onClick={() => openModal({ type: 'project', index: i })}>View Project <ArrowUpRight size={14} /></button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
