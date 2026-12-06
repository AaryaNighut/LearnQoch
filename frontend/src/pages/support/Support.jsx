import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { SITE_INFO } from '../../utils/siteData'
import './Support.css'

function Support() {
  return (
    <main>
      {/* Hero Section */}
      <section className="sup-hero-section">
        <Container>
          <div className="sup-hero-grid">
            <div className="sup-hero-logo-wrap">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LearnQoch"
                className="sup-hero-logo"
              />
            </div>

            <div>
              <h1 className="sup-hero-heading">
                <span>AI Powered.</span>
                <span>Cloud Based.</span>
                <span>Integrated Software.</span>
              </h1>
              <p className="sup-hero-copy">
                Join us for a quick 30 minutes call to discover the best practices
                in education industry.
              </p>
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Virtual Meeting & Relationship Manager Cards */}
      <section className="sup-cards-section">
        <Container>
          <div className="sup-two-cards">
            <article className="sup-card">
              <div>
                <img
                  src="/images/support-demo.png"
                  alt="Host a Virtual Metting"
                  className="sup-card-img"
                />
                <h3>Host a Virtual Metting</h3>
              </div>

              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Schedule a FREE Demo
              </Link>
            </article>

            <article className="sup-card">
              <div>
                <h5>AI</h5>
                <p className="sup-ai-powered">Powered</p>
                <img
                  src="/images/support-integrated-software.jpg"
                  alt="Your Relationship Manager is your main contact for all your needs"
                  className="sup-card-img"
                />
              </div>

              <h4>
                Your Relationship Manager is your main contact for all your needs
              </h4>
            </article>
          </div>
        </Container>
      </section>

      {/* Contact Info Cards + Dual Buttons */}
      <section className="sup-contact-section">
        <Container>
          <div className="sup-contact-grid">
            <Link to="/" className="sup-contact-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <span>www.LearnQoch.com</span>
            </Link>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sup-contact-card"
            >
              <img src="/images/icon-whatsapp.png" alt="WhatsApp" />
              <span>8451901079</span>
            </a>

            <a
              href={SITE_INFO.emailHref}
              className="sup-contact-card"
            >
              <img src="/images/icon-email.png" alt="Email" />
              <span>sales@learnqoch.com</span>
            </a>

            <a href={SITE_INFO.phoneHref} className="sup-contact-card">
              <img src="/images/icon-phone.png" alt="Phone" />
              <span>+91 84519 01079</span>
            </a>
          </div>

          <div className="sup-dual-cta">
            <div className="lq-dual-buttons">
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Schedule a Demo
              </Link>
              <Link
                to="/try-for-free/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Get Started
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default Support
