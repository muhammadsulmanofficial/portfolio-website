import { useCallback, useEffect, useState, useRef } from 'react'
import { Toaster } from 'react-hot-toast'
import { useReducedMotion } from 'framer-motion'
import Navigation from './components/Navigation'
import SiteEffects from './components/SiteEffects'
import Footer from './components/Footer'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import ServicesSection from './sections/ServicesSection'
import TestimonialsSection from './sections/TestimonialsSection'
import ContactSection from './sections/ContactSection'
import { NAV_ITEMS } from './data/portfolio'

export default function App() {
  const isNavigatingRef = useRef(false)
  const unlockTimerRef = useRef(null)
  const [dark, setDark] = useState(true)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const reduceMotion = useReducedMotion() //framer motion ka hook

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  useEffect(() => {
    const sections = NAV_ITEMS // is sections variable me hamarye pass is tarah sections store ho rahey hein array me  <section id="home">, <section id="about">, <section id="contact"> 
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean) // yeah array me say har null, false ya undefined value ko hata kar sirf asli elements ko rakhta hai

    const observer = new IntersectionObserver((entries) => { // yeah hum ne callback function banaya hai jo har section ke liye call hoga jab wo viewport me aayega ya viewport se bahar jayega
      if (isNavigatingRef.current) return
      
      const visibleSection = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visibleSection) setActive(visibleSection.target.id)
    }, { rootMargin: '-15% 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5] })

    sections.forEach(section => observer.observe(section)) // yeah browser ko batata hai ke har section ko observe karna hai aur jab wo viewport me aayega to callback function call hoga
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!supportsHover || reduceMotion) return undefined

    const handlePointerMove = event => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('mousemove', handlePointerMove)
  }, [reduceMotion])

  const navigateTo = useCallback((sectionId) => {
    isNavigatingRef.current = true

    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current)

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    setActive(sectionId)
    setMobileOpen(false)

    const unlockAfter = reduceMotion ? 100 : 900
    unlockTimerRef.current = setTimeout(() => {
      isNavigatingRef.current = false
    }, unlockAfter)

  }, [reduceMotion])

  return (
    <div className="site-shell">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'var(--surface-strong)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            fontFamily: 'DM Sans',
          },
        }}
      />

      <SiteEffects cursor={cursor} />
      <Navigation
        active={active} //yeah btata hai ke is waqt konsa section screen par hai(takey us link ko screen par highlight kiya ja sake)
        dark={dark}
        onToggleTheme={() => setDark(current => !current)}
        onNavigate={navigateTo}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen(current => !current)}
      />

      <main className="relative w-full">
        <HeroSection onNavigate={navigateTo} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  )
}
