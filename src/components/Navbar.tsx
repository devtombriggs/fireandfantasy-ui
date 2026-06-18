import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Recipes', to: '/recipes' },
  { label: 'Worlds', to: '/worlds' },
  { label: 'Foraging', to: '/foraging' },
  { label: 'Videos', to: '/videos' },
  { label: 'About', to: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-ember/20">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="font-heading text-xl font-bold tracking-widest text-ember" onClick={() => setIsOpen(false)}>
          Fire <span className="text-cream">&</span> Fantasy
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <Link
                to={to}
                className={`font-ui text-sm tracking-wider uppercase transition-colors duration-200 ${
                  pathname === to ? 'text-ember' : 'text-cream/70 hover:text-ember'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-cream/70 hover:text-ember transition-colors p-1"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-ember/20">
          <ul className="list-none m-0 p-0 py-2">
            {navLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-3.5 font-ui text-sm tracking-widest uppercase transition-colors duration-200 border-b border-cream/5 ${
                    pathname === to ? 'text-ember' : 'text-cream/70 hover:text-ember hover:bg-cream/5'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
