import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './OutcomeBasedEducation.css'

const ACTION_SCREENS = [
  { src: '/images/obe/screen-dashboard.webp', alt: 'OBE Dashboard 26' },
  { src: '/images/obe/screen-mapping.webp', alt: 'OBE Mapping 26' },
  { src: '/images/obe/screen-marks.webp', alt: 'OBE Marks Entry 26' },
  { src: '/images/obe/screen-attainment.webp', alt: 'OBE PO/PSO Attainment' },
]

function OutcomeBasedEducation() {
  const [slideIndex, setSlideIndex] = useState(0)

  const visibleScreens = [
    ACTION_SCREENS[slideIndex % 4],
    ACTION_SCREENS[(slideIndex + 1) % 4],
    ACTION_SCREENS[(slideIndex + 2) % 4],
  ]

  return (
    <main>
      {/* Section 1: Hero */}
      <section className="obe-hero-section">
        <Container>
          <img
            src="/images/obe/hero.png"
            alt="OBE ORCHESTRA FINAL"
            className="obe-hero-img"
          />

          <p className="obe-eyebrow">Empowering Learning through Outcomes</p>
          <h1 className="obe-hero-title">
            OUTCOME-BASED EDUCATION (OBE) for Quality &amp; Excellence
          </h1>
          <p className="obe-hero-sub">
            Transform education with measurable outcomes and continuous
            improvement
          </p>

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
        </Container>
      </section>

      {/* Section 2: What is OBE? */}
      <section className="obe-section obe-section--gray">
        <Container>
          <h2 className="obe-heading">What is OBE?</h2>
          <p className="obe-subtext">
            &ldquo;Outcome-Based Education (OBE) focuses on what students are
            expected to achieve at the end of their learning process.&rdquo;
          </p>

          <div className="obe-flow-row">
            <div className="obe-flow-card">
              <img src="/images/obe/input.webp" alt="input" />
              <h3>Input</h3>
              <p>Students, Resources, Curriculum</p>
            </div>

            <img
              src="/images/obe/down-right.png"
              alt="down right"
              className="obe-flow-arrow"
            />

            <div className="obe-flow-card">
              <img src="/images/obe/process.webp" alt="Setting" />
              <h3>Process</h3>
              <p>Teaching &amp; Learning Activities</p>
            </div>

            <img
              src="/images/obe/down-right.png"
              alt="down right"
              className="obe-flow-arrow"
            />

            <div className="obe-flow-card">
              <img src="/images/obe/outcome.webp" alt="Target OBE 2" />
              <h3>Outcome</h3>
              <p>Measurable Student Achievements</p>
            </div>
          </div>

          <p className="obe-subtext" style={{ marginBottom: 0 }}>
            OBE shifts the focus from traditional teaching methods to
            student-centered learning, ensuring that educational objectives are
            clearly defined, measurable, and aligned with industry requirements
            and societal needs.
          </p>

          <div className="obe-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Let’s schedule a quick demo this week
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 3: Benefits of OBE */}
      <section className="obe-section">
        <Container>
          <h2 className="obe-heading">Benefits of OBE</h2>
          <p className="obe-subtext">
            Transform your institution with measurable improvements in education
            quality and student success
          </p>

          <div className="obe-two-col">
            <div>
              <img
                src="/images/obe/benefits.png"
                alt="OBE Benifits"
                className="obe-benefits-img"
              />
            </div>

            <div className="obe-benefits-list">
              <div className="obe-benefit-item">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                <div>
                  <h3>Improves Graduate Employability</h3>
                  <p>
                    Students develop industry-relevant skills and competencies
                    that employers value
                  </p>
                </div>
              </div>

              <div className="obe-benefit-item">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                <div>
                  <h3>Enhances Teaching &amp; Learning Quality</h3>
                  <p>
                    Evidence-based teaching methods improve educational
                    effectiveness
                  </p>
                </div>
              </div>

              <div className="obe-benefit-item">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                <div>
                  <h3>Global Academic Recognition NACC, NBA, NIRF</h3>
                  <p>
                    NBA/NAAC/NIRF accreditation and international standard
                    compliance
                  </p>
                </div>
              </div>

              <div className="obe-benefit-item">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
                <div>
                  <h3>Focus on Skills &amp; Competencies</h3>
                  <p>
                    Develops critical thinking, problem-solving, and
                    professional skills
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="obe-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try Us For 14 Days!
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 4: Key Pillars of OBE */}
      <section className="obe-section obe-section--gray">
        <Container>
          <h2 className="obe-heading">Key Pillars of OBE</h2>
          <p className="obe-subtext">
            Four fundamental principles that drive successful outcome-based
            education
          </p>

          <div className="obe-pillars-grid">
            <article className="obe-pillar-card">
              <img src="/images/obe/pillar-student.webp" alt="Education" />
              <h3>Student-Centered Learning</h3>
              <p>
                Focus on student success with personalized learning approaches
              </p>
            </article>

            <article className="obe-pillar-card">
              <img src="/images/obe/pillar-assessment.webp" alt="Book" />
              <h3>Assessment Aligned with Outcomes</h3>
              <p>Evaluation methods that directly measure outcome achievement</p>
            </article>

            <article className="obe-pillar-card">
              <img src="/images/obe/pillar-outcomes.webp" alt="Target OBE" />
              <h3>Clearly Defined Outcomes</h3>
              <p>
                Specific, measurable learning objectives that students must
                achieve
              </p>
            </article>

            <article className="obe-pillar-card">
              <img src="/images/obe/pillar-cqi.webp" alt="Setting" />
              <h3>Continuous Improvement</h3>
              <p>Regular review and enhancement of educational processes</p>
            </article>
          </div>

          <div className="obe-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              To Understand Outcome Based Education Click Here!
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 5: OBE Implementation Process */}
      <section className="obe-section">
        <Container>
          <h2 className="obe-heading">OBE Implementation Process</h2>
          <p className="obe-subtext">
            A systematic approach to implementing outcome-based education in
            your institution
          </p>

          <img
            src="/images/obe/obe-process.png"
            alt="OBE Process"
            className="obe-process-img"
          />

          <div className="obe-steps-grid">
            <article className="obe-step-card">
              <h3>Define Program Educational Objectives (PEOs)</h3>
              <p>
                Establish broad educational goals that describe career
                achievements of graduates
              </p>
            </article>

            <article className="obe-step-card">
              <h3>Define Course Outcomes (COs)</h3>
              <p>
                Create measurable statements of what students will achieve in
                each course
              </p>
            </article>

            <article className="obe-step-card">
              <h3>Assess &amp; Evaluate</h3>
              <p>
                Implement continuous assessment methods to measure outcome
                achievement
              </p>
            </article>

            <article className="obe-step-card">
              <h3>Define Program Outcomes (POs)</h3>
              <p>Set specific abilities students acquire by graduation time</p>
            </article>

            <article className="obe-step-card">
              <h3>Map POs → PEOs →COs</h3>
              <p>
                Establish clear alignment between course, program, and
                educational objectives
              </p>
            </article>

            <article className="obe-step-card">
              <h3>Continuous Quality Improvement (CQI)</h3>
              <p>
                Use assessment data to continuously enhance educational
                processes
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* Section 6: See It In Action */}
      <section className="obe-section obe-section--gray">
        <Container>
          <h2 className="obe-heading" style={{ marginBottom: '26px', color: '#01398a' }}>
            See It In Action
          </h2>

          <div className="obe-carousel-wrap">
            <button
              type="button"
              className="obe-carousel-arrow"
              aria-label="Previous slide"
              onClick={() => setSlideIndex((prev) => (prev + 3) % 4)}
            >
              ‹
            </button>

            <div className="obe-screens-grid">
              {visibleScreens.map((screen) => (
                <img key={screen.alt} src={screen.src} alt={screen.alt} />
              ))}
            </div>

            <button
              type="button"
              className="obe-carousel-arrow"
              aria-label="Next slide"
              onClick={() => setSlideIndex((prev) => (prev + 1) % 4)}
            >
              ›
            </button>
          </div>

          <div className="obe-carousel-dots">
            {ACTION_SCREENS.map((screen, idx) => (
              <button
                key={screen.alt}
                type="button"
                className={`obe-carousel-dot ${slideIndex === idx ? 'is-active' : ''}`}
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
              />
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}

export default OutcomeBasedEducation
