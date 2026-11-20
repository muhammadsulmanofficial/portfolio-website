import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolio'

export default function Navigation({ active, dark, onToggleTheme, onNavigate, mobileOpen, onToggleMobile }) {
  return (
    <header className="header-wrap">
      <nav className="floating-nav" aria-label="Main navigation">
        <button className="brand" onClick={() => onNavigate('home')} aria-label="Go to home">
          <span className="brand-mark">MS<span>.</span></span>
        </button>

        <div className="desktop-links">
          {NAV_ITEMS.map(([label, id]) => (
            <button key={id} className={`nav-link ${active === id ? 'active' : ''}`} onClick={() => onNavigate(id)}>
              {label}
              {active === id && (
                <motion.span layoutId="nav-indicator" className="nav-indicator" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="mobile-menu-button" onClick={onToggleMobile} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {NAV_ITEMS.map(([label, id]) => (
              <button key={id} onClick={() => onNavigate(id)}>{label}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
