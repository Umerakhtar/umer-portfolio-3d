import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import socialLinks from '../socialLinks'

const links = [
  ['About', '#about'],
  ['What I do', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Education', '#certifications'],
  ['Contact', '#contact'],
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav aria-label="Main navigation">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-mark">UA</span>
            <span>UMER AKHTAR<small>IT SUPPORT SPECIALIST</small></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <div
            className={`nav-content${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
          >
            <div className="nav-links">
              {links.map(([label, href]) => (
                <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
            </div>

            <div className="nav-socials">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  href={href}
                  key={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
