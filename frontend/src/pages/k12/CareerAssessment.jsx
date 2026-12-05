import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { SITE_INFO } from '../../utils/siteData'
import './CareerAssessment.css'

function CareerAssessment() {
  return (
    <main>
      {/* Sections 1 & 2: Discover Your Ideal Career + Hero */}
      <section className="ca-hero-section">
        <Container>
          <div className="ca-top-meta">
            <div className="ca-assoc-row">
              <span className="ca-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <span className="ca-assoc-pill">AICTE</span>
              <span className="ca-assoc-pill">nasscom</span>
              <span className="ca-assoc-pill">MUHS</span>
            </div>

            <div className="ca-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <p className="ca-banner-heading">Discover Your Ideal Career</p>

          <div className="ca-two-col">
            <div>
              <img
                src="/images/ca-hero.png"
                alt="LQ CA"
                className="ca-img"
              />
            </div>

            <div>
              <h1 className="ca-hero-title">Career Assessment</h1>
              <p className="ca-hero-copy">
                LearnQoch’s Career Assessment helps students to figure out their
                actual interests based on their strengths and thus land them in
                the right career options.
              </p>
              <Link
                to="/schedule-a-demo/"
                className="lq-dual-btn lq-dual-btn--one"
              >
                Enroll Your Child Today
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 3, 4 & 5: Have our Expert Counselors be your Guide */}
      <section className="ca-section">
        <Container>
          <h2 className="ca-section-title">
            Have our Expert Counselors be your Guide
          </h2>

          <div className="ca-two-col">
            <div>
              <img
                src="/images/ca-counselor.png"
                alt="LQ-PA-02"
                className="ca-img"
              />
            </div>

            <div className="ca-traits-grid">
              <div className="ca-trait-box">Visualizer: Creating</div>
              <div className="ca-trait-box">Dominion: Achieving</div>
              <div className="ca-trait-box">Binder: Connecting</div>
              <div className="ca-trait-box">Charmar: Influencing</div>
              <div className="ca-trait-box">Angel: Serving</div>
              <div className="ca-trait-box">Mentor: Guiding</div>
              <div className="ca-trait-box">Guardian: Standardizing</div>
              <div className="ca-trait-box">Principal: Excelling</div>
              <div className="ca-trait-box">Harmoniser: Harmonizing</div>
            </div>
          </div>

          <div className="ca-center-cta">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Sections 6, 7 & 8: Two-Step Career Counseling Process */}
      <section className="ca-section ca-section--gray">
        <Container>
          <div className="ca-two-col">
            <div>
              <p className="ca-process-intro">
                We guide you in finding the ideal career path by thoroughly
                evaluating your skills, preferences, and interests. Career
                counseling involves a two-step process.
              </p>

              <div className="ca-step-cards">
                <article className="ca-step-card">
                  <h3>Career Assessment</h3>
                  <p>
                    Assessment to evaluate your behavior, preferences, and
                    interests
                  </p>
                </article>

                <article className="ca-step-card">
                  <h3>Personalized Consultation</h3>
                  <p>
                    Consultation sessions with our expert behavioral scientist
                    to identify the most suitable career for you.
                  </p>
                </article>
              </div>
            </div>

            <div>
              <img
                src="/images/ca-process.png"
                alt="LQ-PA-03"
                className="ca-img"
              />
            </div>
          </div>

          <div className="ca-center-cta">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Sections 9, 10 & 11: Reasons to Take a Career Evaluation */}
      <section className="ca-section">
        <Container>
          <h2 className="ca-section-title">
            Reasons to Take a Career Evaluation
          </h2>

          <div className="ca-reasons-grid">
            <article className="ca-reason-card">
              <h3>Opportunity for Self-Reflection:</h3>
              <p>
                A Career Evaluation enables you to thoroughly analyze your
                strengths and weaknesses.
              </p>
            </article>

            <article className="ca-reason-card">
              <h3>Discover the Correct Path:</h3>
              <p>
                Find the ideal career that aligns with your interests and
                skillset.
              </p>
            </article>

            <article className="ca-reason-card">
              <h3>Recognize Your Areas for Improvement:</h3>
              <p>
                Taking a Career Evaluation helps you identify areas for
                improvement.
              </p>
            </article>
          </div>

          <div className="ca-center-cta">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Sections 12 & 13: Why choose LearnQoch for Career Assessment? */}
      <section className="ca-section ca-section--gray">
        <Container>
          <h2 className="ca-section-title">
            Why choose LearnQoch for Career Assessment?
          </h2>

          <div className="ca-two-col">
            <div className="ca-why-list">
              <div className="ca-why-item">Transformative Career Support</div>
              <div className="ca-why-item">High Satisfaction Rates</div>
              <div className="ca-why-item">
                Platform for Higher Education and Career Advancement
              </div>
              <div className="ca-why-item">
                Guidance Available Throughout Your Journey
              </div>
            </div>

            <div>
              <img
                src="/images/ca-why.png"
                alt="LQ-PA-04"
                className="ca-img"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Section 14: 4 Contact Cards + Schedule a Demo */}
      <section className="ca-contact-section">
        <Container>
          <div className="ca-contact-grid">
            <Link to="/" className="ca-contact-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <span>www.LearnQoch.com</span>
            </Link>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ca-contact-card"
            >
              <img src="/images/icon-whatsapp.png" alt="whatsapp" />
              <span>8451901079</span>
            </a>

            <a href="mailto:info@learnqoch.com" className="ca-contact-card">
              <img src="/images/icon-email.png" alt="mail icon" />
              <span>info@learnqoch.com</span>
            </a>

            <a href={SITE_INFO.phoneHref} className="ca-contact-card">
              <img src="/images/icon-phone.png" alt="telephone" />
              <span>+91 84519 01079</span>
            </a>
          </div>

          <div className="ca-center-cta" style={{ marginTop: 0 }}>
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
              style={{ backgroundColor: '#2061c1' }}
            >
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default CareerAssessment
