import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './Coding.css'

function Coding() {
  return (
    <main>
      {/* Section 1: Hero (Left = Image, Right = Heading & CTA) */}
      <section className="coding-hero-section">
        <Container>
          <div className="coding-top-meta">
            <div className="coding-assoc-row">
              <span className="coding-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <span className="coding-assoc-pill">AICTE</span>
              <span className="coding-assoc-pill">nasscom</span>
              <span className="coding-assoc-pill">MUHS</span>
            </div>

            <div className="coding-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="coding-hero-grid">
            <div>
              <img
                src="/images/coding-banner.png"
                alt="coding banner kids"
                className="coding-hero-img"
              />
            </div>

            <div>
              <h1 className="coding-hero-title">Learn Coding and Robotics</h1>
              <p className="coding-hero-subtitle">Be Future Ready</p>
              <p className="coding-hero-desc">
                Comprehensive Curriculum As per NEP 2020
              </p>

              <div
                className="lq-dual-buttons"
                style={{ justifyContent: 'flex-start' }}
              >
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
          </div>
        </Container>
      </section>

      {/* Sections 2 & 3: 3 Highlights + Try for Free */}
      <section className="coding-pillars-section">
        <Container>
          <div className="coding-three-grid">
            <div className="coding-pillar-card">
              <h3>Recognised Certifications</h3>
              <p>From STEM.org and NASSCOM</p>
            </div>
            <div className="coding-pillar-card">
              <h3>Best-in-Class LMS</h3>
              <p>24 x 7 x 365 Access to Learning &amp; Practising</p>
            </div>
            <div className="coding-pillar-card">
              <h3>Training &amp; Guidance</h3>
              <p>From the best industry trainers across the country</p>
            </div>
          </div>

          <div className="coding-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Sections 4, 5 & 6: Benefits of Implementing Coding and Robotics */}
      <section className="coding-benefits-section">
        <Container>
          <h2 className="coding-section-title">
            Benefits of Implementing Coding and Robotics:
          </h2>

          <div className="coding-three-grid">
            <article className="coding-benefit-card">
              <h3>Leading Future-Ready Education</h3>
              <p>
                Positions the school as a leader in preparing students for the
                future
              </p>
            </article>

            <article className="coding-benefit-card">
              <h3>Inclusive Creative Learning</h3>
              <p>
                Opportunities to enhance logical thinking, problem-solving, and
                creativity for all students
              </p>
            </article>

            <article className="coding-benefit-card">
              <h3>Gain Parents&apos; Trust</h3>
              <p>
                Build competitive advantages to get the attention of the parents
                to build their trust
              </p>
            </article>

            <article className="coding-benefit-card">
              <h3>NEP-Aligned Education</h3>
              <p>
                Education as per NEP 2020 and National Curriculum Framework
              </p>
            </article>

            <article className="coding-benefit-card">
              <h3>Boost Ranking &amp; Profitability</h3>
              <p>Improve ranking and profitability of the school</p>
            </article>

            <article className="coding-benefit-card">
              <h3>From Basics to AI</h3>
              <p>
                Students gain a comprehensive understanding from basic software
                to AI
              </p>
            </article>
          </div>

          <div className="coding-center-cta" style={{ paddingBottom: '12px' }}>
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 7: Students Learning Progression */}
      <section className="coding-progression-section">
        <Container>
          <h2 className="coding-section-title">Students Learning Progression</h2>

          <div className="coding-progression-grid">
            <img
              src="/images/coding-learning-graph.gif"
              alt="Learning-Graph"
            />
            <img src="/images/coding-learning.png" alt="learning" />
          </div>
        </Container>
      </section>

      {/* Sections 8 & 9: Why Should You Select LearnQoch As Your Tech Partner ? */}
      <section className="coding-partner-section">
        <Container>
          <h2 className="coding-section-title">
            Why Should You Select LearnQoch As Your Tech Partner ?
          </h2>

          <div className="coding-three-grid">
            <div className="coding-partner-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>
                LearnQoch provides an industry aligned Coding and Robotics
                curriculum from KG to PG
              </p>
            </div>

            <div className="coding-partner-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>
                Offers Best-in-Class LMS for easy access to current reading,
                video content, and assessments
              </p>
            </div>

            <div className="coding-partner-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>Professional industry trainers delivers the courses</p>
            </div>
          </div>

          <div className="coding-highlight-strip">
            Monitor, Measure, and analyze the daily, weekly, and monthly
            performance as a Student, Teacher, Parent &amp; Administrator
          </div>

          <div className="coding-center-cta" style={{ paddingBottom: 0 }}>
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 10: Final Dual CTA */}
      <section className="coding-final-cta">
        <Container>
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
              Try 30 Days Free Trial
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default Coding
