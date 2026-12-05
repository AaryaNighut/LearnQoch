import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { SITE_INFO } from '../../utils/siteData'
import './VisionMission.css'

function VisionMission() {
  return (
    <main>
      {/* Section 1: Official Vision & Mission Banner */}
      <section className="vm-banner-section" aria-label="Vision and Mission Banner">
        <Container>
          <div className="vm-banner-overlay-box" />
        </Container>
      </section>

      {/* Section 2: LearnQoch Overview */}
      <section className="vm-overview-section">
        <Container>
          <div className="vm-overview-grid">
            <div className="vm-overview-left">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LearnQoch"
                className="vm-overview-icon"
              />
              <h1 className="vm-overview-title">LearnQoch Overview</h1>
            </div>

            <div className="vm-overview-right">
              <div className="vm-overview-text">
                <p>
                  LearnQoch is an integrated EdTech software to transform
                  learning and teaching.
                </p>
                <p>
                  Our founding team members, with 20+ years of academic &amp;
                  technology experience, are committed to transforming the
                  current education system to help every student and teacher tap
                  and discover their personal best. LearnQoch empowers every
                  Vice Chancellor, Director, Principal, Vice-Principal,
                  Coordinator, Teacher, Student, and Parent to improve school,
                  college, and university productivity and create interest among
                  teachers and students for teaching and learning.
                </p>
                <p>
                  Educators are powerful people doing important, life-changing
                  things. LearnQoch is making those important, life-changing
                  things easier to do and easier to spread around.
                </p>
                <p>
                  Join the LearnQoch EdTech revolution to bring a smile to the
                  face of every teacher and student.
                </p>
              </div>

              <div className="vm-overview-links">
                <Link to="/k-12/" className="vm-overview-link">
                  Explore K12 Solutions
                </Link>
                <Link
                  to="/higher-educational-institutions-hei/"
                  className="vm-overview-link"
                >
                  Explore HEI Solutions
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Contact Map Band, Dual Buttons & 4 Contact Cards */}
      <section className="vm-contact-band">
        <Container>
          <div className="vm-cta-row">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn lq-dual-btn--one"
              style={{ backgroundColor: '#2061c1' }}
            >
              Schedule a Demo
            </Link>
            <Link
              to="/try-for-free/"
              className="lq-dual-btn lq-dual-btn--two"
            >
              Try for Free
            </Link>
          </div>

          <div className="vm-contact-grid">
            <Link to="/" className="vm-contact-card">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LearnQoch"
              />
              <span>www.LearnQoch.com</span>
            </Link>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vm-contact-card"
            >
              <img src="/images/icon-whatsapp.png" alt="whatsapp" />
              <span>8451901079</span>
            </a>

            <a href={SITE_INFO.emailHref} className="vm-contact-card">
              <img src="/images/icon-email.png" alt="mail icon" />
              <span>sales@learnqoch.com</span>
            </a>

            <a href={SITE_INFO.phoneHref} className="vm-contact-card">
              <img src="/images/icon-phone.png" alt="telephone" />
              <span>+91 84519 01079</span>
            </a>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default VisionMission
