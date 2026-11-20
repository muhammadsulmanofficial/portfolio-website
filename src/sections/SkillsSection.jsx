import { motion } from 'framer-motion'
import { Code2, Palette, Server } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { SKILLS } from '../data/portfolio'

export default function SkillsSection() {
  return (
    <section id="skills" className="section-wrap section-block">
      <SectionHeading eyebrow="MY TOOLKIT" title={<>Skills that bring<br /><span>ideas to life.</span></>} text="Technologies I use and the tools I'm exploring to keep growing." />

      <div className="skills-layout">
        <div className="skills-intro">
          <span className="eyebrow small-eyebrow"><span /> TECHNOLOGIES</span>
          <h3>My creative<br />toolbox<span>.</span></h3>
          <p>My strongest focus is frontend development. I'm also building a solid foundation in backend technologies and databases.</p>
          <div className="learning-label">
            <span className="learning-pulse" /> CURRENTLY LEARNING
            <b>Python · PostgreSQL · Django</b>
          </div>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill, index) => {
            const Icon = skill.icon   // 👈 icon component nikaalo
            return (
              <motion.div
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.035, duration: 0.4 }}
                whileHover={{ y: -5 }}
              >
                <span className="skill-mark" style={{ '--skill-color': skill.color }}>
                  <Icon size={18} />   {/* 👈 asli logo render */}
                </span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-type">{skill.type}</span>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="skills-footnote">
        <span><Palette size={15} /> UI focused</span>
        <span><Code2 size={15} /> Component driven</span>
        <span><Server size={15} /> Growing backend skills</span>
      </div>
    </section>
  )
}