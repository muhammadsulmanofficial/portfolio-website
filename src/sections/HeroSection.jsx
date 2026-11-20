import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Linkedin, Mail } from 'lucide-react'
import { EMAIL, REVEAL } from '../data/portfolio'
import profilePhoto from '../images/profile-photo.jpg'

export default function HeroSection({ onNavigate }) {
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
          <motion.div variants={REVEAL} className="availability"><span className="availability-dot" /> Available for opportunities <span className="availability-line" /></motion.div>
          <motion.p variants={REVEAL} className="hero-kicker">HELLO, I'M</motion.p>
          <motion.h1 variants={REVEAL}>Muhammad<br /><span>Sulman<span className="blue-period">.</span></span></motion.h1>
          <motion.div variants={REVEAL} className="role-line"><span className="role-rule" /> Frontend Developer <span className="role-muted">& UI Enthusiast</span></motion.div>
          <motion.p variants={REVEAL} className="hero-description">I craft modern, responsive and user-friendly web experiences with a strong focus on thoughtful design and clean code.</motion.p>
          <motion.div variants={REVEAL} className="hero-actions">
            <button className="button-primary" onClick={() => onNavigate('projects')}>Explore my work <ArrowUpRight size={17} /></button>
            <button className="button-secondary" onClick={() => onNavigate('contact')}>Let's talk <ArrowRight size={16} /></button>
            <a className="cv-link" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Request for CV')}`}><span>Request CV</span><ArrowUpRight size={14} /></a>
          </motion.div>
          <motion.div variants={REVEAL} className="hero-socials">
            <a href="https://github.com/muhammadsulmanofficial" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-sulman-9b27983b2" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={`mailto:${EMAIL}`}><Mail size={17} /> Email</a>
          </motion.div>
        </motion.div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92, y: 25 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero-art-ring ring-one" /><div className="hero-art-ring ring-two" />
          <div className="photo-frame">
            <div className="photo-placeholder">
                <img
                  src={profilePhoto}
                  alt="Muhammad Sulman - Frontend Developer"
                  className="profile-photo"
                />
            </div>
          </div>
          <div className="floating-chip chip-code"><Code2 size={15} /><span>Clean code</span></div>
          <div className="floating-chip chip-react"><span className="react-symbol">⚛</span><span>React.js</span></div>
          <div className="art-caption"><span>01 / 03</span><i /> CREATIVE DEVELOPER</div>
        </motion.div>
      </div>
      <button className="scroll-cue" onClick={() => onNavigate('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></button>
      <div className="hero-index">01 — 07</div>
    </section>
  )
}
