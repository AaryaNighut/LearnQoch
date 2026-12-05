import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import Container from '../../components/common/Container'
import './LMS.css'

function LMS() {
  return (
    <main>
      {/* Section 1: Top Hero (Left = Image, Right = Title & Buttons) */}
      <section className="lms-hero-section">
        <Container>
          <div className="lms-top-meta">
            <div className="lms-assoc-row">
              <span className="lms-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <span className="lms-assoc-pill">AICTE</span>
              <span className="lms-assoc-pill">nasscom</span>
              <span className="lms-assoc-pill">MUHS</span>
            </div>

            <div className="lms-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="lms-hero-grid">
            {/* Left Part: Official LMS Diagram Image */}
            <div>
              <img
                src="/images/lms-hero.png"
                alt="LMS page"
                className="lms-hero-image"
              />
            </div>

            {/* Right Part: Heading, Subtitle & CTA Buttons */}
            <div>
              <h1 className="lms-hero-title">
                Supporting Learners from KG to PG to become Life’s Goal Achiever
              </h1>
              <p className="lms-hero-subtitle">based on the Vision of NEP 2020</p>

              <div className="lq-dual-buttons" style={{ justifyContent: 'flex-start' }}>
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

      {/* Section 2 & 3: 3 Core LMS Feature Pills + Try for Free */}
      <section className="lms-pillars-section">
        <Container>
          <div className="lms-pillars-grid">
            <div className="lms-pillar-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>Manage/Upload your personalized reading &amp; video content</p>
            </div>

            <div className="lms-pillar-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>Topic-wise objective &amp; subjective assessments with proctoring</p>
            </div>

            <div className="lms-pillar-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>Personalized Learning &amp; Teaching Plan with Digital Time-Table</p>
            </div>
          </div>
        </Container>
      </section>

      <div className="lms-center-cta">
        <Container>
          <Link to="/try-for-free/" className="lq-pill-btn">
            Try for Free
          </Link>
        </Container>
      </div>

      {/* Sections 4 & 5: Benefits As a Student / Learner */}
      <section className="lms-benefits-section lms-benefits-section--gray">
        <Container>
          <h2 className="lms-benefits-main-title">
            Benefits of Implementing LearnQoch LMS
          </h2>

          <h3 className="lms-role-title">Benefits As a Student / Learner</h3>
          <div className="lms-role-grid">
            <div>
              <img
                src="/images/lms-student.jpg"
                alt="student-lq"
                className="lms-role-image"
              />
            </div>

            <div>
              <div className="lms-benefit-list">
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>24*7 access to course materials in reading and video formats</p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>Engage with teachers &amp; classmates for clarifications</p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Monitor, Measure, and analyze your daily, weekly, and
                    monthly performance
                  </p>
                </div>
              </div>
              <Button to="/support/" variant="primary">
                Talk To Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 6 & 7: Benefits As a Teacher / Educator */}
      <section className="lms-benefits-section">
        <Container>
          <h3 className="lms-role-title">Benefits As a Teacher / Educator</h3>
          <div className="lms-role-grid">
            <div>
              <div className="lms-benefit-list">
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Real Time assessment of your class through your OWN
                    questions
                  </p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Improve student engagement by sharing your personalized
                    feedback and analysis
                  </p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Monitor, Measure, &amp; analyze your daily, weekly, &amp;
                    monthly class performance as per NEP 2020
                  </p>
                </div>
              </div>
              <Button to="/support/" variant="primary">
                Talk To Us
              </Button>
            </div>

            <div>
              <img
                src="/images/lms-teacher.jpg"
                alt="LMS teacher"
                className="lms-role-image"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 8 & 9: Benefits As an Admin */}
      <section className="lms-benefits-section lms-benefits-section--gray">
        <Container>
          <h3 className="lms-role-title">Benefits As an Admin</h3>
          <div className="lms-role-grid">
            <div>
              <img
                src="/images/lms-admin.jpg"
                alt="Admin-LQ"
                className="lms-role-image"
              />
            </div>

            <div>
              <div className="lms-benefit-list">
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Ability to handle a large number of users and courses
                    efficiently
                  </p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    Time-Saving automation of administrative tasks to have
                    better engagement with students, teachers, &amp; parents
                  </p>
                </div>
                <div className="lms-benefit-item">
                  <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                  <p>
                    AI Powered Digital dashboard to monitor, measure, &amp;
                    analyze student &amp; teacher performance on a real-time
                    basis
                  </p>
                </div>
              </div>
              <Button to="/support/" variant="primary">
                Talk To Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 10: Final Dual CTA */}
      <section className="lms-customers-section">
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
              Try 30 Days FREE Trial
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default LMS
