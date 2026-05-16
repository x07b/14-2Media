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
        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16 pb-16 border-b border-gray-800">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.siteName}
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Creative production and visual storytelling for brands that want to stand out.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {/* Links Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Navigation</h4>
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

            {/* Contact Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="text-gray-400 text-sm hover:text-white transition-colors break-all"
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

            {/* Social Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Follow</h4>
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
        </div>

        {/* Bottom Section */}
        <div className="pt-8">
          <p className="text-gray-500 text-sm text-center">
            © {currentYear} {config.siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
