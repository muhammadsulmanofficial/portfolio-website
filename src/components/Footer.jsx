import { ArrowUpRight } from 'lucide-react'

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer section-wrap">
      <button className="footer-brand" onClick={() => onNavigate('home')}>
        <span className="brand-mark">MS<span>.</span></span>
        <span>Crafted by Muhammad Sulman</span>
      </button>

      <span className="footer-copy">
        © {new Date().getFullYear()} Muhammad Sulman. All rights reserved.
      </span>

      <button className="back-top" onClick={() => onNavigate('home')}>
        Back to top <ArrowUpRight size={15} />
      </button>
    </footer>
  )
}