import { Link } from 'react-router-dom'
import { ASSOCIATE_BODIES, FOOTER_QUICK_LINKS, SITE_INFO } from '../../utils/siteData'
import Container from './Container'
import './Footer.css'

function Footer() {
  return (
    <footer className="lq-footer-wrap">
      <div className="lq-footer-main">
        <Container>
          <div className="lq-footer-grid">
            {/* Column 1: Logo & NEP 2020 Bio */}
            <div>
              <Link to="/" style={{ display: 'inline-block' }}>
                <img
                  src="/images/learnqoch-logo.png"
                  alt="LearnQoch"
                  className="lq-footer-logo"
                />
              </Link>
              <p className="lq-footer-bio">
                LearnQoch is a leading Ed-Tech company that provides technology
                solutions for KG to PG students as per NEP 2020. We work with
                schools, colleges and universities to make them truly digital.
              </p>
            </div>

            {/* Column 2: Links */}
            <div>
              <h4 className="lq-footer-heading">Links</h4>
              <ul className="lq-footer-links">
                {FOOTER_QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className="lq-footer-heading">Contact Info</h4>
              <div className="lq-footer-contact-list">
                <div>
                  <a href={SITE_INFO.phoneHref}>
                    Call us at {SITE_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
                </div>
                <div>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    24x7 live chat
                  </a>
                </div>
                <div>{SITE_INFO.address}</div>
              </div>
            </div>

            {/* Column 4: Our Associates & App Store Badges */}
            <div>
              <h4 className="lq-footer-heading">Our Associates</h4>
              <div className="lq-footer-associates">
                {ASSOCIATE_BODIES.map((assoc) => (
                  <span key={assoc.name} className="lq-footer-assoc-pill">
                    {assoc.name}
                  </span>
                ))}
              </div>

              <div className="lq-footer-stores">
                <a
                  href={SITE_INFO.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/images/btn-play-store.png"
                    alt="Get it on Google Play"
                  />
                </a>
                <a
                  href={SITE_INFO.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/images/btn-app-store.png"
                    alt="Download on the App Store"
                  />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom #2061C1 Copyright Bar */}
      <div className="lq-footer-bottom-bar">
        <Container className="lq-footer-bottom-inner">
          <p className="lq-footer-copyright">
            Copyright © 2020-2026 LearnQoch | All Rights Reserved.
          </p>

          <div className="lq-footer-socials">
            {SITE_INFO.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lq-footer-social-link"
              >
                {social.label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
