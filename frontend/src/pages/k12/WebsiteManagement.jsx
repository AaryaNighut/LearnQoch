import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './WebsiteManagement.css'

function WebsiteManagement() {
  return (
    <main>
      {/* Section 1: Hero */}
      <section className="wm-hero-section">
        <Container>
          <div className="wm-hero-header">
            <h1 className="wm-hero-title">
              Transform Your Institute&apos;s Website <span>into a Gateway</span>
            </h1>
            <p className="wm-hero-subtitle">
              for <span>Generating Leads</span> and{' '}
              <span>Boosting Admissions</span> with Expert Website Management
            </p>
          </div>

          <div className="wm-two-col">
            <div className="wm-points-list">
              <div className="wm-point-card">
                <h3>Attractive and Professional Design</h3>
                <p>Create a positive first impression for prospective leads</p>
              </div>

              <div className="wm-point-card">
                <h3>Easy Navigation</h3>
                <p>
                  Ensure visitors can easily find important information about
                  admissions, programs, and events
                </p>
              </div>

              <div className="wm-point-card">
                <h3>Security and Compliance</h3>
                <p>
                  Secure, Compliant Websites Build Trust and Meet Educational
                  Standards
                </p>
              </div>
            </div>

            <div>
              <img
                src="/images/wm-banner.jpg"
                alt="website management banner"
                className="wm-hero-img"
              />
            </div>
          </div>

          <div className="wm-center-cta">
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
                Get a Free Quote Now
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: Website Management Modules For Your Institute */}
      <section className="wm-section wm-section--gray">
        <Container>
          <h2 className="wm-section-title">
            Website Management Modules <span>For Your Institute</span>
          </h2>

          <div className="wm-modules-grid">
            <article className="wm-module-card">
              <h3>Website Design</h3>
              <ul>
                <li>Visual Layout</li>
                <li>Theme Customization</li>
                <li>Easy Navigation</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Content Updates</h3>
              <ul>
                <li>Text Updates</li>
                <li>Image Updates</li>
                <li>News and Events</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>User Management</h3>
              <ul>
                <li>User Registerations</li>
                <li>Access Levels</li>
                <li>Secure Environment</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Security</h3>
              <ul>
                <li>Security Measures</li>
                <li>Security Updates</li>
                <li>Security Audits</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Backup and Recovery</h3>
              <ul>
                <li>Regular Backups</li>
                <li>Quick Recovery</li>
                <li>Data Integrity</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Hosting Management</h3>
              <ul>
                <li>Server Resources</li>
                <li>Reliable Hosting</li>
                <li>Domain Management</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Mobile Optimization</h3>
              <ul>
                <li>Responsive Design</li>
                <li>Mobile Content</li>
                <li>Load Times</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Performance Monitoring</h3>
              <ul>
                <li>Visual Layout</li>
                <li>Issue Fixing</li>
                <li>User Experience</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Compilance Management</h3>
              <ul>
                <li>Regulatory Compilance</li>
                <li>Privacy Policies</li>
                <li>Accessibility Standards</li>
              </ul>
            </article>

            <article className="wm-module-card">
              <h3>Technical Support</h3>
              <ul>
                <li>Ongoing Assistance</li>
                <li>Troubleshooting</li>
                <li>Minimal Downtime</li>
              </ul>
            </article>
          </div>

          <div className="wm-center-cta">
            <div className="lq-dual-buttons">
              <Link
                to="/try-for-free/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Get a Free Quote Now
              </Link>
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Schedule a meet
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Benefits of Implementing LearnQoch's Website Management Solution */}
      <section className="wm-section">
        <Container>
          <h2 className="wm-section-title">
            Benefits of Implementing{' '}
            <span>LearnQoch’s Website Management Solution</span>
          </h2>

          <div className="wm-benefits-grid">
            <article className="wm-benefit-card">
              <h3>Builds Trust and Credibility</h3>
              <p>
                A well-maintained website builds trust with parents and the
                community through reliable image.
              </p>
            </article>

            <article className="wm-benefit-card">
              <h3>Attract More Students</h3>
              <p>
                Make the Institute look good online to bring in more students.
              </p>
            </article>

            <article className="wm-benefit-card">
              <h3>Keep Information Current</h3>
              <p>
                Ensure all the details on the website are always up-to-date.
              </p>
            </article>
          </div>

          <div className="wm-center-cta">
            <div className="lq-dual-buttons">
              <Link
                to="/try-for-free/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Get a Free Quote Now
              </Link>
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Schedule a meet
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 5: Get a Free Quote Now Strip */}
      <section className="wm-section wm-section--gray" style={{ paddingBlock: '28px', textAlign: 'center' }}>
        <Container>
          <Link to="/try-for-free/" className="lq-pill-btn">
            Get a Free Quote Now
          </Link>
        </Container>
      </section>

      {/* Section 6: Get the Process Right! */}
      <section className="wm-final-cta">
        <Container>
          <h2>Get the Process Right!</h2>
          <p>
            Choose <span>LearnQoch</span> As your Digital Partner
          </p>

          <img
            src="/images/lq-mobile-login.png"
            alt="LQ mobile login"
            className="wm-final-banner-img"
          />

          <div className="lq-dual-buttons">
            <Link
              to="/try-for-free/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Get a Free Quote Now
            </Link>
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--two"
            >
              Schedule a Meet
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default WebsiteManagement
