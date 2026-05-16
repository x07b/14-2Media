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
      <div className="container-wide section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6">
              {config.siteName}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creative production and visual storytelling for brands that want to stand out.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  {config.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${config.phone}`}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  {config.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">Follow</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={config.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  Behance
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-sm text-center">
            © {currentYear} {config.siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
