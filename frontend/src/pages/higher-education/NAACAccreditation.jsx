import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './NAACAccreditation.css'

const CUSTOMER_LOGOS = [
  { src: '/images/customers/muhs.webp', alt: 'MUHS' },
  {
    src: '/images/customers/anand-niketan.webp',
    alt: 'Anand Niketan College of Arts, Science, and Commerce, Anandwan, Warora',
  },
  { src: '/images/customers/lbs-harda.webp', alt: 'LBS-College-Harda' },
  { src: '/images/customers/gondwana.webp', alt: 'GONDWANA-UNIVERSITY logo' },
  {
    src: '/images/customers/datta-meghe.webp',
    alt: 'Datta Meghe College of Engineering',
  },
  { src: '/images/customers/dmtims.webp', alt: 'DMTIMS' },
  {
    src: '/images/customers/iibm.webp',
    alt: 'IIBM - Indira Institute of Management',
  },
  { src: '/images/customers/rajiv-gandhi.webp', alt: 'Rajiv Gandhi College logo' },
  {
    src: '/images/customers/ict-mumbai.webp',
    alt: 'Institute of Chemical Technology (ICT) Mumbai',
  },
  {
    src: '/images/customers/govt-science.webp',
    alt: 'Government Science College Logo',
  },
  { src: '/images/customers/vikhe-patil.webp', alt: 'Dr. Vithalrao Vikhe Patil' },
  {
    src: '/images/customers/believers-church.webp',
    alt: 'Believers Church Medical College Hospital',
  },
  { src: '/images/customers/vikhe-physio.webp', alt: 'Vikhe Patil Foundation' },
  {
    src: '/images/customers/vikhe-nursing.webp',
    alt: 'Dr. Vithalrao Vikhe Patil Foundations Nursing',
  },
  {
    src: '/images/customers/vikhe-medical.webp',
    alt: 'Dr. Vithalrao Vikhe Patil Foundations Medical',
  },
  {
    src: '/images/customers/western-college.webp',
    alt: 'Western College of Business Management',
  },
  { src: '/images/customers/ts-rahaman.webp', alt: 'T S Rahaman' },
]

function NAACAccreditation() {
  const [slideIndex, setSlideIndex] = useState(0)
  const total = CUSTOMER_LOGOS.length

  const visibleLogos = [
    CUSTOMER_LOGOS[slideIndex % total],
    CUSTOMER_LOGOS[(slideIndex + 1) % total],
    CUSTOMER_LOGOS[(slideIndex + 2) % total],
    CUSTOMER_LOGOS[(slideIndex + 3) % total],
    CUSTOMER_LOGOS[(slideIndex + 4) % total],
  ]

  return (
    <main>
      {/* Section 1: Hero */}
      <section className="naac-hero-section">
        <Container>
          <div className="naac-top-meta">
            <div className="naac-assoc-row">
              <span className="naac-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <img
                src="/images/assoc-aicte.webp"
                alt="AICTE"
                className="naac-assoc-logo"
              />
              <img
                src="/images/assoc-nasscom.webp"
                alt="nasscom"
                className="naac-assoc-logo"
              />
              <img
                src="/images/assoc-muhs.webp"
                alt="MUHS"
                className="naac-assoc-logo"
              />
            </div>

            <div className="naac-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="naac-hero-grid">
            <div>
              <img
                src="/images/naac-banner.png"
                alt="NAAC NBA NIRF Banner"
                className="naac-hero-img"
              />
            </div>

            <div>
              <h1 className="naac-hero-title">
                #1 Higher Education Accreditation Software
              </h1>
              <p className="naac-hero-sub">
                Experience the Smooth &amp; Hassle-Free Accreditation Process
              </p>
              <p className="naac-hero-frameworks">For NAAC, NBA &amp; NIRF</p>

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

      {/* Sections 2 & 3: 3 Key Highlights + Try for Free */}
      <section className="naac-section">
        <Container>
          <div className="naac-three-grid">
            <div className="naac-pill-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>Criteria-wise report, ready for upload, saves time and effort</p>
            </div>

            <div className="naac-pill-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>
                Simplifies calculation and reporting of CO, PO, and PSO
                attainment
              </p>
            </div>

            <div className="naac-pill-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <p>
                Generates IIQA, SSR, AQAR, and SAR reports automatically with
                one click
              </p>
            </div>
          </div>

          <div className="naac-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 4: 6 Key Focus Pillars */}
      <section className="naac-section naac-section--gray">
        <Container>
          <div className="naac-focus-grid">
            <div className="naac-focus-box">Academics</div>
            <div className="naac-focus-box">Facilities</div>
            <div className="naac-focus-box">Faculty Contribution</div>
            <div className="naac-focus-box">Student Support</div>
            <div className="naac-focus-box">Governance</div>
            <div className="naac-focus-box">Continuous II Practise</div>
          </div>
        </Container>
      </section>

      {/* Sections 5 & 6: NAAC */}
      <section className="naac-section">
        <Container>
          <h2 className="naac-framework-heading">NAAC</h2>

          <div className="naac-criteria-grid">
            <div className="naac-criteria-card">1. Curricular Aspects (150)</div>
            <div className="naac-criteria-card">
              2. Teaching- Learning and Evaluation (200)
            </div>
            <div className="naac-criteria-card">
              3. Research, Innovations and Extension (250)
            </div>
            <div className="naac-criteria-card">
              4. Infrastructure and Learning Resources (100)
            </div>
            <div className="naac-criteria-card">
              5. Student Support and Progression (100)
            </div>
            <div className="naac-criteria-card">
              6. Governance, Leadership and Management (100)
            </div>
            <div className="naac-criteria-card">
              7. Institutional Values and Best Practices (100)
            </div>
          </div>

          <Link to="/try-for-free/" className="naac-try-link">
            Try for Free &gt;
          </Link>
        </Container>
      </section>

      {/* Sections 7 & 8: NBA */}
      <section className="naac-section naac-section--gray">
        <Container>
          <h2 className="naac-framework-heading">NBA</h2>

          <div className="naac-criteria-grid">
            <div className="naac-criteria-card">
              1. Vision, Mission and Program Educational Objectives (50)
            </div>
            <div className="naac-criteria-card">
              2. Program Curriculum and Teaching –Learning Processes (100)
            </div>
            <div className="naac-criteria-card">
              3. Course Outcomes and Program Outcomes (175)
            </div>
            <div className="naac-criteria-card">
              4. Students’ Performance (100)
            </div>
            <div className="naac-criteria-card">
              5. Faculty Information and Contributions (200)
            </div>
            <div className="naac-criteria-card">
              6. Facilities and Technical Support (80)
            </div>
            <div className="naac-criteria-card">
              7. Continuous Improvement (75)
            </div>
            <div className="naac-criteria-card">8. First Year Academics (50)</div>
            <div className="naac-criteria-card">
              9. Student Support Systems (50)
            </div>
            <div className="naac-criteria-card">
              10. Governance, Institutional Support and Financial Resources (120)
            </div>
          </div>

          <Link to="/try-for-free/" className="naac-try-link">
            Try for Free&gt;
          </Link>
        </Container>
      </section>

      {/* Sections 9 & 10: NIRF */}
      <section className="naac-section">
        <Container>
          <h2 className="naac-framework-heading">NIRF</h2>

          <div className="naac-criteria-grid">
            <div className="naac-criteria-card">
              1: Teaching, Learning &amp; Resources (KI1,2,3)
            </div>
            <div className="naac-criteria-card">
              1: Teaching, Learning &amp; Resources (KI-4)
            </div>
            <div className="naac-criteria-card">
              2. Research and Professional Practice
            </div>
            <div className="naac-criteria-card">
              3: Graduation Outcomes (200)
            </div>
            <div className="naac-criteria-card">
              4: Outreach and Inclusivity (KI1,2,3)
            </div>
            <div className="naac-criteria-card">
              4: Outreach &amp; Inclusivity (KI4)
            </div>
            <div className="naac-criteria-card">5: Perception</div>
          </div>

          <Link to="/try-for-free/" className="naac-try-link">
            Try for Free &gt;
          </Link>
        </Container>
      </section>

      {/* Sections 11, 12 & 13: Benefits */}
      <section className="naac-section naac-section--gray">
        <Container>
          <h2 className="naac-benefits-title">
            Benefits of Implementing LearnQoch’s Higher Education Accreditation
            Software:
          </h2>

          <div className="naac-three-grid">
            <article className="naac-benefit-card">
              <h3>Easy Task Allocation</h3>
              <p>
                Allocate tasks online to gather historical and current data in
                accreditation format
              </p>
            </article>

            <article className="naac-benefit-card">
              <h3>Real-Time Data Review</h3>
              <p>
                Real-time data review by coordinators and HODs with immediate
                feedback for accuracy
              </p>
            </article>

            <article className="naac-benefit-card">
              <h3>Auto Report Generation</h3>
              <p>
                No tedious admin tasks; automatically generates SSR, AQAR, SAR
                reports in various formats
              </p>
            </article>

            <article className="naac-benefit-card">
              <h3>Quick Data Access</h3>
              <p>Get 100% centralised data storage and security</p>
            </article>

            <article className="naac-benefit-card">
              <h3>Training &amp; Support</h3>
              <p>
                LearnQoch Subject Matter Expert to handhold respective team
                members
              </p>
            </article>

            <article className="naac-benefit-card">
              <h3>Accreditation Simplified</h3>
              <p>
                LearnQoch software makes the accreditation process smooth and
                hassle-free for NAAC, NBA, and NIRF
              </p>
            </article>
          </div>

          <div className="naac-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 14: Our Happy Customers Carousel + Final Dual CTA */}
      <section className="naac-final-cta">
        <Container>
          <h2 className="naac-customers-title">Our Happy Customers</h2>

          <div className="naac-carousel-wrap">
            <button
              type="button"
              className="naac-carousel-arrow"
              aria-label="Previous customers"
              onClick={() => setSlideIndex((prev) => (prev + total - 1) % total)}
            >
              ‹
            </button>

            <div className="naac-carousel-grid">
              {visibleLogos.map((logo) => (
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  className="naac-customer-logo"
                />
              ))}
            </div>

            <button
              type="button"
              className="naac-carousel-arrow"
              aria-label="Next customers"
              onClick={() => setSlideIndex((prev) => (prev + 1) % total)}
            >
              ›
            </button>
          </div>

          <div className="naac-carousel-dots">
            {CUSTOMER_LOGOS.map((logo, idx) => (
              <button
                key={logo.alt}
                type="button"
                className={`naac-carousel-dot ${slideIndex === idx ? 'is-active' : ''}`}
                aria-label={`Customer slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
              />
            ))}
          </div>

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
              Try a 14 Days Free Trial
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default NAACAccreditation
