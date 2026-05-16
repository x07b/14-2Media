import { Link } from 'react-router-dom'
import { config } from '../config/env'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
  ]

  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="container-wide py-12 lg:py-16">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8 pb-8 border-b border-gray-800">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-4 inline-block hover:opacity-80 transition-opacity">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F1c1b24277d434648893df62697204a40%2F2471e095efc142248ecba89390a033fe?format=webp&width=800&height=1200"
                alt="14-2 Media"
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-xs text-gray-500">Creative production for brands that move.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="text-xs text-gray-400 hover:text-white transition-colors break-all"
                >
                  {config.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${config.phone}`}
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  {config.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Follow</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={config.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Behance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center">
          <p className="text-xs text-gray-600">
            © {currentYear} {config.siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
