import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import ProjectVisual from '../components/ProjectVisual'
import SectionHeading from '../components/SectionHeading'
import { PROJECTS } from '../data/portfolio'

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-wrap section-block projects-section">
      <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've<br /><span>put into the world.</span></>} text="A selection of projects I've built while learning, experimenting and sharpening my frontend skills." />
      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <motion.article key={project.number} className="project-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}>
            <a href={project.url} target="_blank" rel="noreferrer" className="project-image-link" aria-label={`Open ${project.title} live demo`}>
              <ProjectVisual type={project.visual} label={project.label} /><span className="project-open"><ArrowUpRight size={18} /></span>
            </a>
            <div className="project-info">
              <div className="project-meta"><span>{project.number} / 06</span><span>{project.category}</span></div>
              <div className="project-title-row"><h3>{project.title}</h3><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}><ExternalLink size={17} /></a></div>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="projects-note"><span>MORE PROJECTS COMING SOON</span><span className="note-line" /><span>ALWAYS BUILDING · ALWAYS LEARNING</span></div>
    </section>
  )
}
