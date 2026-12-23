import { useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { projects } from '../config/content'
import { openModal, reducedMotion, Reveal, SectionHead } from '../lib/ui'
import ProjectVideo from './ProjectVideo'

function ProjectCard({ index }: { index: number }) {
  const p = projects[index]
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const open = () => openModal({ type: 'project', index })
  // the first project leads the grid, side by side with its details
  return (
    <Reveal kind="clip" className={'project' + (index === 0 ? ' featured' : '')} delay={index && ((index - 1) % 2) * 0.12}>
      <button className="project-media" data-cursor="View" onClick={open} aria-label={`View ${p.title}`}>
        <ProjectVideo slug={p.slug} title={p.title} playing={playing} />
      </button>
      <div className="project-info">
        <small className="project-cat">{p.category}</small>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul>{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="project-actions">
          <button className="link" onClick={open}>View Project <ArrowUpRight size={14} /></button>
          <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={14} /></a>
          <button className="project-toggle" onClick={() => setPlaying(!playing)} aria-label={`${playing ? 'Pause' : 'Play'} ${p.title} video`}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>
      </div>
    </Reveal>
  )
}

export default function ProjectsSection() {
  return (
    <section id="work" className="pad">
      <div className="wrap">
        <SectionHead eyebrow="Selected work" title="Digital solutions. Real-world impact." text="Explore a selection of digital experiences, platforms and systems designed to solve meaningful business challenges." />
        <div className="projects">
          {projects.map((p, i) => <ProjectCard key={p.slug} index={i} />)}
        </div>
      </div>
    </section>
  )
}
