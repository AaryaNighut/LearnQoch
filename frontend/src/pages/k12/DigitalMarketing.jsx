import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './DigitalMarketing.css'

function DigitalMarketing() {
  return (
    <main>
      {/* Section 1: Hero */}
      <section className="dm-hero-section">
        <Container>
          <div className="dm-hero-header">
            <p className="dm-tag">
              Top-Class Cost-Effective Marketing Strategies for Your Institute
            </p>
            <h1 className="dm-hero-title">
              Transform Your Institute&apos;s Digital Presence
            </h1>
            <div className="dm-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="dm-two-col">
            <div className="dm-hero-points">
              <div className="dm-hero-point">
                <h3>Boost Admission with Online Displays</h3>
                <p>
                  Attract more students by showcasing the school&apos;s strength,
                  programs, and achievements online
                </p>
              </div>

              <div className="dm-hero-point">
                <h3>Strengthen Parent and Student Communication</h3>
                <p>Through regular updates and information sharing</p>
              </div>

              <div className="dm-hero-point">
                <h3>Stay Ahead of Competing Institutes</h3>
                <p>By highlighting unique offerings and success stories</p>
              </div>
            </div>

            <div>
              <img
                src="/images/dm-banner.png"
                alt="Digital marketing banner"
                className="dm-img"
              />
            </div>
          </div>

          <div className="dm-center-cta">
            <div className="lq-dual-buttons">
              <Link
                to="/try-for-free/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Try for Free
              </Link>
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Schedule a Demo
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 2, 3 & 4: LearnQoch Digital Marketing Model */}
      <section className="dm-section dm-section--gray">
        <Container>
          <h2 className="dm-section-title">
            LearnQoch <span>Digital Marketing Model</span>
          </h2>

          <div className="dm-two-col">
            <div>
              <Link to="/schedule-a-demo/">
                <img
                  src="/images/dm-model.png"
                  alt="dm-asset-2"
                  className="dm-img"
                />
              </Link>
            </div>

            <div className="dm-steps-list">
              <div className="dm-step-item">
                <span className="dm-step-num">1</span>
                <p className="dm-step-label">Search Engine Optimization</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">2</span>
                <p className="dm-step-label">Local Search Engine Optimization</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">3</span>
                <p className="dm-step-label">Content Marketing</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">4</span>
                <p className="dm-step-label">Email Marketing</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">5</span>
                <p className="dm-step-label">Pay-Per-Click Advertising</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">6</span>
                <p className="dm-step-label">Online Reputation Management</p>
              </div>

              <div className="dm-step-item">
                <span className="dm-step-num">7</span>
                <p className="dm-step-label">Analytics and Reporting</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 5, 6 & 7: Benefits of Implementing LearnQoch's Digital Marketing Strategies */}
      <section className="dm-section">
        <Container>
          <h2 className="dm-section-title">
            Benefits of Implementing{' '}
            <span>LearnQoch’s Digital Marketing Strategies</span>
          </h2>

          <div className="dm-benefits-grid">
            <article className="dm-benefit-card">
              <h3>Build a Strong Brand</h3>
              <p>
                Create a positive and recognizable image for your Institute
              </p>
            </article>

            <article className="dm-benefit-card">
              <h3>Attract More Students</h3>
              <p>Showcase the Institute&apos;s strengths to increase admission</p>
            </article>

            <article className="dm-benefit-card">
              <h3>Improve Communication</h3>
              <p>
                Share updates and information easily with parents and students
              </p>
            </article>

            <article className="dm-benefit-card">
              <h3>Save Money</h3>
              <p>
                Use cost-effective online marketing instead of expensive
                traditional ads
              </p>
            </article>
          </div>

          <div className="dm-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 8: Strategy Graphic */}
      <section className="dm-section dm-section--gray">
        <Container>
          <Link to="/schedule-a-demo/">
            <img
              src="/images/dm-strategy.jpg"
              alt="3rd-page"
              className="dm-strategy-img"
            />
          </Link>
        </Container>
      </section>

      {/* Section 9: Final CTA */}
      <section className="dm-final-cta">
        <Container>
          <h2>Get the Process Right!</h2>
          <p>
            Choose <span>LearnQoch</span> As your Digital Partner
          </p>

          <Link to="/schedule-a-demo/">
            <img
              src="/images/lq-mobile-login.png"
              alt="LQ mobile login"
              style={{
                width: '100%',
                maxWidth: '960px',
                height: 'auto',
                margin: '0 auto 28px',
                display: 'block',
              }}
            />
          </Link>

          <div className="lq-dual-buttons">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Cost Effective Marketing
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

export default DigitalMarketing
