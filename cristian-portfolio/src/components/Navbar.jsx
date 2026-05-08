import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tech', href: '#tech' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Jornada', href: '#jornada' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-5 flex items-center justify-between border-b transition-all duration-300 ${
        scrolled
          ? 'bg-bg/90 border-border/70 glass'
          : 'bg-bg/60 border-border/30 glass'
      }`}
    >
      {/* Logo */}
      <a href="#home" className="font-syne font-black text-lg tracking-tight text-gradient">
        C·
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-muted hover:text-white text-xs uppercase tracking-widest font-normal transition-colors duration-200"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contato"
        className="hidden md:inline-block bg-accent hover:bg-accent2 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
      >
        Contato →
      </a>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-muted hover:text-white transition-colors"
        aria-label="Menu"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-bg2 border-b border-border p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-muted hover:text-white text-sm uppercase tracking-widest transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-lg text-center mt-2"
          >
            Contato →
          </a>
        </motion.div>
      )}
    </motion.nav>
  )
}
