import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Container from './Container'
import Button from './Button'
import { ChurchIcon, MenuIcon } from './icons/Icons'

const NAV = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Ministries', path: '/ministries' },
  { label: 'Events', path: '/activities' },
  { label: 'Contact us', path: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <header className="site-header">
      <Container>
        <div className="nav-row">
          <Link to="/" className="brand">
            <div className="brand-mark">
              <ChurchIcon stroke="#F6F2E7" />
            </div>
            <div>
              <div className="brand-name">AIC Embakasi Village</div>
              <div className="brand-sub">AFRICAN INLAND CHURCH</div>
            </div>
          </Link>

          <button className="menu-toggle" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <MenuIcon />
          </button>

          <nav className="nav-links">
            {NAV.filter(item => item.label !== 'Contact us').map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`nav-link ${pathname === item.path ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <Button to="/contact" variant="primary" className="header-cta">Contact us</Button>
        </div>

        {open && (
          <nav className="mobile-nav">
            {NAV.map(item => (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setOpen(false) }}
                className={`nav-link ${pathname === item.path ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <Button to="/contact" variant="primary" className="btn--mt">Contact us</Button>
          </nav>
        )}
      </Container>
    </header>
  )
}