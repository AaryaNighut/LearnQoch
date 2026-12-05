import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HEADER_NAV, SITE_INFO } from '../../utils/siteData'
import Button from './Button'
import Container from './Container'
import './Header.css'

function Header() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)

  const closeMobile = () => {
    setMobileOpen(false)
    setOpenGroup(null)
  }

  return (
    <div className="lq-header-wrap">
      {/* Main White Header Bar */}
      <header className="lq-header-main">
        <Container className="lq-header-inner">
          <Link to="/" className="lq-logo" onClick={closeMobile}>
            <img
              src="/images/learnqoch-logo.png"
              alt="LearnQoch"
              width="160"
              height="44"
            />
          </Link>

          <nav className="lq-nav" aria-label="Main navigation">
            {HEADER_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isActive = pathname === item.to

              return (
                <div className="lq-nav-item" key={item.label}>
                  <Link
                    to={item.to}
                    className={`lq-nav-link ${isActive ? 'is-active' : ''}`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && <span aria-hidden="true">▾</span>}
                  </Link>

                  {hasChildren && (
                    <div className="lq-dropdown" role="menu">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="lq-dropdown-link"
                          role="menuitem"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div className="lq-header-right">
            <button
              type="button"
              className="lq-contact-box"
              onClick={() => setContactOpen(true)}
            >
              <span className="lq-contact-box-label">Contact Us</span>
              <span className="lq-contact-box-phone">+918451901079</span>
            </button>

            <Button href={SITE_INFO.loginUrl} variant="primary" size="sm">
              Log In
            </Button>

            <Button to="/try-for-free/" variant="green" size="sm">
              Try for free
            </Button>
          </div>

          <button
            type="button"
            className="lq-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </Container>

        {mobileOpen && (
          <div className="lq-mobile-drawer">
            {HEADER_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length)
              const isOpen = openGroup === item.label

              if (!hasChildren) {
                return (
                  <div className="lq-mobile-group" key={item.label}>
                    <Link
                      to={item.to}
                      className="lq-mobile-direct"
                      onClick={closeMobile}
                    >
                      {item.label}
                    </Link>
                  </div>
                )
              }

              return (
                <div className="lq-mobile-group" key={item.label}>
                  <button
                    type="button"
                    className="lq-mobile-group-btn"
                    onClick={() => setOpenGroup(isOpen ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="lq-mobile-sublinks">
                      {item.children.map((sub) => (
                        <Link key={sub.label} to={sub.to} onClick={closeMobile}>
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            <div className="lq-mobile-actions">
              <Button href={SITE_INFO.loginUrl} variant="primary">
                Log In
              </Button>
              <Button to="/try-for-free/" variant="green" onClick={closeMobile}>
                Try for free
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Official #01398A Announcement Strip */}
      <div className="lq-announcement">
        <Container>
          <span className="lq-announcement-tag">New Blog :</span>
          <Link to={SITE_INFO.announcement.to}>
            {SITE_INFO.announcement.text}
          </Link>
        </Container>
      </div>

      {/* Contact Us Drawer */}
      {contactOpen && (
        <div
          className="lq-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Us"
          onClick={() => setContactOpen(false)}
        >
          <div className="lq-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lq-drawer-header">
              <h3 style={{ margin: 0, color: '#000000' }}>Contact Us</h3>
              <button
                type="button"
                className="lq-drawer-close"
                aria-label="Close contact drawer"
                onClick={() => setContactOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="lq-drawer-card">
              <h4>Call us</h4>
              <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
            </div>

            <div className="lq-drawer-card">
              <h4>Email</h4>
              <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
            </div>

            <div className="lq-drawer-card">
              <h4>24x7 live chat</h4>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp →
              </a>
            </div>

            <div className="lq-drawer-card">
              <h4>Address</h4>
              <p>{SITE_INFO.address}</p>
            </div>

            <Button
              to="/schedule-a-demo/"
              variant="primary"
              onClick={() => setContactOpen(false)}
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Header
