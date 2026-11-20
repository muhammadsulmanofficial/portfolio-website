import { motion } from 'framer-motion'
import { Braces, Database, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { REVEAL } from '../data/portfolio'

export default function AboutSection() {
  return (
    <section id="about" className="section-wrap section-block">
      <SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>More than code.<br /><span>Built with curiosity.</span></>} text="A little about the person behind the pixels." />
      <div className="about-layout">
        <motion.div variants={REVEAL} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="about-main glass-panel">
          <span className="panel-index">01 / ABOUT ME</span>
          <h3>Turning ideas into <em>useful digital experiences.</em></h3>
          <p>I'm Muhammad Sulman, a Frontend Developer who enjoys transforming ideas and designs into clean, responsive web interfaces. I care about the details — from the way a layout adapts on mobile to the small interactions that make a website feel intuitive.</p>
          <p>I'm continuously expanding my skills and currently exploring backend development with Python, SQL, PostgreSQL and Django, so I can better understand how complete web applications work.</p>
          <div className="about-tags"><span>Curious by nature</span><span>Always learning</span><span>Detail-oriented</span></div>
        </motion.div>
        <motion.div variants={REVEAL} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="about-side">
          <div className="stat-card"><span className="stat-icon"><Braces size={19} /></span><b>Frontend</b><p>My current professional focus</p></div>
          <div className="stat-card"><span className="stat-icon"><Database size={19} /></span><b>Backend journey</b><p>Learning Python, SQL & Django</p></div>
          <div className="mini-note"><Sparkles size={16} /><span>Good work comes from curiosity, consistency and attention to detail.</span></div>
        </motion.div>
      </div>
      <div className="about-bottom"><span>BASED IN PAKISTAN</span><span className="about-bottom-line" /><span>BSIT · CURRENTLY STUDYING</span></div>
    </section>
  )
}
