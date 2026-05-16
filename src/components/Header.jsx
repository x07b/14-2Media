import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { config } from '../config/env'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
  ]

  return (
    <header className="fixed w-full bg-white z-50 border-b border-gray-100">
      <div className="container-wide">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F1c1b24277d434648893df62697204a40%2Feacbfffebf6043b096d16e3b2fef2aa6?format=webp&width=800&height=1200"
              alt="14-2 Media"
              className="h-10 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-12">
            <Link to="/" className="text-sm font-medium hover:text-gray-600 transition-colors">
              Home
            </Link>
            <Link to="/works" className="text-sm font-medium hover:text-gray-600 transition-colors">
              Work
            </Link>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-gray-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Link to="/about" className="text-sm font-medium hover:text-gray-600 transition-colors">
              About
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/contact" className="btn-secondary text-sm">
              Contact Us
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 py-4"
          >
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-sm font-medium hover:text-gray-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/works" className="text-sm font-medium hover:text-gray-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Work
              </Link>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium hover:text-gray-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Link to="/about" className="text-sm font-medium hover:text-gray-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link to="/contact" className="btn-secondary text-sm w-full text-center" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
