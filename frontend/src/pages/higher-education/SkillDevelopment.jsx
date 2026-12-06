import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import Container from '../../components/common/Container'
import './SkillDevelopment.css'

function SkillDevelopment() {
  return (
    <main>
      {/* Section 1: Hero */}
      <section className="skd-hero-section">
        <Container>
          <div className="skd-top-meta">
            <div className="skd-assoc-row">
              <span className="skd-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <img
                src="/images/assoc-aicte.webp"
                alt="AICTE"
                className="skd-assoc-logo"
              />
              <img
                src="/images/assoc-nasscom.webp"
                alt="nasscom"
                className="skd-assoc-logo"
              />
              <img
                src="/images/assoc-muhs.webp"
                alt="MUHS"
                className="skd-assoc-logo"
              />
            </div>

            <div className="skd-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="skd-two-col">
            <div>
              <img
                src="/images/skill/banner.jpg"
                alt="SKD-banner"
                className="skd-img"
              />
            </div>

            <div>
              <h1 className="skd-hero-title">
                Full Stack Web Development Course
              </h1>
              <p className="skd-hero-stack">
                React.js + HTML/CSS/JS || JAVA, MySQL
              </p>
              <p className="skd-hero-desc">
                Learn frontend and backend development by building hands-on
                projects, which is the backbone for the most popular and
                in-demand tech stacks in the industry
              </p>
              <p className="skd-hero-future">Be Future Ready</p>

              <div
                className="lq-dual-buttons"
                style={{ justifyContent: 'flex-start' }}
              >
                <Link
                  to="/try-for-free/"
                  className="lq-dual-btn lq-dual-btn--one"
                >
                  Try For Free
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

      {/* Section 2: 3 Highlights */}
      <section className="skd-section">
        <Container>
          <div className="skd-three-grid">
            <div className="skd-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
              <div>
                <h3>Course Approved by Government of India</h3>
                <p>NASSCOM Certification</p>
              </div>
            </div>

            <div className="skd-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
              <div>
                <h3>Best-in-Class LMS</h3>
                <p>24 x 7 x 365 Access to Learning &amp; Practising</p>
              </div>
            </div>

            <div className="skd-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
              <div>
                <h3>Training &amp; Guidance</h3>
                <p>From the best industry trainers across the country</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Recruiter Logos */}
      <section className="skd-section skd-section--gray" style={{ textAlign: 'center' }}>
        <Container>
          <div className="skd-recruiters-row">
            <img src="/images/skill/cgi.webp" alt="CGI-FS" />
            <img src="/images/skill/cyient.webp" alt="Cyient-FS" />
            <img src="/images/skill/exl.webp" alt="EXL-FS" />
            <img src="/images/skill/genpact.webp" alt="Genpact-FS" />
            <img src="/images/skill/tech-mahindra.webp" alt="Tech-Mahindra-FS" />
            <img src="/images/skill/wipro.webp" alt="Wipro-FS" />
            <img src="/images/skill/wns.webp" alt="WNS-FS" />
          </div>

          <Link to="/schedule-a-demo/" className="lq-pill-btn">
            Schedule a Demo
          </Link>
        </Container>
      </section>

      {/* Section 4: Career Partner, Mentors, Opportunities, Features & Certificates */}
      <section className="skd-section" style={{ textAlign: 'center' }}>
        <Container>
          <h2 className="skd-heading">
            LearnQoch will be your Career partner when you commence a stunning
            journey!
          </h2>

          <div className="skd-subpill">Most Affordable program in the industry</div>

          <div className="skd-two-col" style={{ textAlign: 'left', marginBottom: '40px' }}>
            <div>
              <img
                src="/images/skill/fswd-1.png"
                alt="fswd-1"
                className="skd-img"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Core knowledge within your budget</h3>
                  <p>Excel in your career with in-depth knowledge</p>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Lifetime access to our LMS platform</h3>
                  <p>Learn anytime at your convenience</p>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Get doubts resolved within minutes</h3>
                  <p>1:1 sessions over voice &amp; video call with our experts</p>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Earn INR 8000 Govt. of India incentives</h3>
                  <p>
                    You will be eligible to earn incentives after clearing the
                    mandatory NASSCOM course Assessment
                  </p>
                </div>
              </div>

              <div>
                <Button to="/support/" variant="primary">
                  Talk To Us
                </Button>
              </div>
            </div>
          </div>

          <div className="skd-subpill">
            Industry Expert Mentors to assist you excel
          </div>

          <div className="skd-two-col" style={{ textAlign: 'left', marginBottom: '44px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Mentors will assist you in developing</h3>
                  <p>Your Communication Skills</p>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Professional Resume making</h3>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>1:1 Mock interviews will be conducted</h3>
                  <p>to increase your chances of getting Job</p>
                </div>
              </div>

              <div className="skd-card">
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch Logo" />
                <div>
                  <h3>Dedicated placement cell for Job-Placement</h3>
                  <p>
                    100% Assisstance till you get a Job &amp; also in switching
                    Job with better salary hike
                  </p>
                </div>
              </div>

              <div>
                <Button to="/support/" variant="primary">
                  Talk To Us
                </Button>
              </div>
            </div>

            <div>
              <img
                src="/images/skill/fswd-2.png"
                alt="fswd-2"
                className="skd-img"
              />
            </div>
          </div>

          {/* Career Opportunities */}
          <div className="skd-subpill">The Outcome - Career Opportunities</div>
          <div className="skd-four-grid" style={{ textAlign: 'left', marginBottom: '40px' }}>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Applications developer</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Game developer</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Multimedia programmer</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>UX designer</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>UX researcher</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Web content manager</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Web designer</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/target.png" alt="Trarget" />
              <span>Web developer</span>
            </div>
          </div>

          {/* Course Features */}
          <div className="skd-subpill">Course Features</div>
          <div className="skd-three-grid" style={{ textAlign: 'left', marginBottom: '44px' }}>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>1:1 Sessions with mentors from industry</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>Workshops for building your resume, LinkedIn &amp; GitHub</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>Dedicated placement cell</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>Lifetime access to LMS by LearnQoch</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>Doubt clearance within minutes</span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/checked.png" alt="checked" />
              <span>NASSCOM certification</span>
            </div>
          </div>

          {/* About this Professional Certificate (Left Text, Right 2 Certificates) */}
          <div className="skd-cert-section">
            <div>
              <h2>About this Professional Certificate</h2>
              <p>
                Earn a Joint Co-Branded Participation Certificate by
                FutureSkills Prime and LearnQoch to become part of industrial
                revolution 4.0. Use it to distinguish yourself in the job
                market, get recognised at the workplace and boost your career
                growth. The Professional Full Stack Web Development certificate
                is your passport to an accelerated career path.
              </p>
            </div>

            <div className="skd-certs-grid">
              <img src="/images/skill/cert-1.png" alt="new-certificate" />
              <img src="/images/skill/cert-2.jpg" alt="Certificate-new" />
            </div>
          </div>

          <div className="skd-center-cta" style={{ marginBottom: '40px' }}>
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Schedule a Demo
            </Link>
          </div>

          {/* Detailed Course Features */}
          <div className="skd-subpill">Course Features</div>
          <div className="skd-two-grid" style={{ textAlign: 'left' }}>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                Be a professional full stack web developer to be part of
                industrial revolution 4.0
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                The curriculum is developed keeping in mind the trending tools
                and techniques that will make the student stand out in the
                hiring process
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                The course is divided into different modules and each module
                gives students a thorough insight into all the important
                techniques that will make the learning process seamless and
                effective
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                Learners will get access to multiple resources like NASSCOM
                Career Fair, NASSCOM industry events, Bootcamps, Career guidance
                sessions, etc
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                The Certified Web Development Program is in association with
                FutureSkills Prime accredited by NASSCOM, approved by the
                Government of India
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                The learner will be able to earn a Joint Co-Branded Certificate
                of Participation by LearnQoch and FutureSkills Prime
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                Learners will be able to earn Government of India Incentives
                after clearing the mandatory NASSCOM course Assessment.
                https://futureskillsprime.in/
              </span>
            </div>
            <div className="skd-white-card">
              <img src="/images/skill/star.png" alt="star" />
              <span>
                Learners will be eligible to apply for jobs and get job
                placement assistance through the Talent Connect Portal of
                FutureSkills Prime and LearnQoch job placement team
              </span>
            </div>
          </div>

          <div className="skd-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 5: Learner's Journey */}
      <section className="skd-section skd-section--gray" style={{ textAlign: 'center' }}>
        <Container>
          <div className="skd-subpill">Learner’s Journey</div>
          <img
            src="/images/skill/learners-journey.png"
            alt="learners-journey"
            className="skd-journey-img"
          />

          <div className="skd-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Sections 6, 7 & 8: Frequently Asked Questions */}
      <section className="skd-section">
        <Container>
          <h2 className="skd-heading">Frequently Asked Questions</h2>

          <div className="skd-faq-list">
            <details className="skd-faq-item" open>
              <summary>
                Will I get an opportunity to be part of live industry project
                &amp; internship?
              </summary>
              <p>Yes</p>
            </details>

            <details className="skd-faq-item">
              <summary>
                Is course curriculum developed with reference to industry
                demand?
              </summary>
              <p>Yes</p>
            </details>

            <details className="skd-faq-item">
              <summary>Will there be faculty from the industry?</summary>
              <p>Yes</p>
            </details>

            <details className="skd-faq-item">
              <summary>
                Will there be learning management system (LMS) to access the
                curriculum?
              </summary>
              <p>
                Yes, You’ll have lifetime access of curriculum after enrolling
                for the course.
              </p>
            </details>

            <details className="skd-faq-item">
              <summary>Will it be online or offline classes?</summary>
              <p>Both</p>
            </details>

            <details className="skd-faq-item">
              <summary>
                Will I get an opportunity to get the job with good package?
              </summary>
              <p>Yes</p>
            </details>

            <details className="skd-faq-item">
              <summary>
                Is it ok to join LearnQoch coding courses even though I don’t
                have coding background?
              </summary>
              <p>
                Yes, Our course is designed from grade 1 to undergrad hence no
                worries we’ll make you comfortable with coding.
              </p>
            </details>

            <details className="skd-faq-item">
              <summary>
                Will I get the assignments after I complete the classroom
                sessions?
              </summary>
              <p>Yes on LearnQoch LMS platform</p>
            </details>

            <details className="skd-faq-item">
              <summary>What is total duration of the course?</summary>
              <p>
                400+ hrs are inclusive of theory, practicals, and assignments.
                On a demand basis, we also provide 3 months internships.
              </p>
            </details>

            <details className="skd-faq-item">
              <summary>What is the total course fee?</summary>
              <p>
                The total course fee for this Full Stack Web Developer Program
                is Rs 19,999 (Incl. taxes) till 31st March, 2025.
              </p>
            </details>

            <details className="skd-faq-item">
              <summary>
                What job assistance do you provide to fresh college graduates?
              </summary>
              <p>
                There are plenty of jobs available for web developers. Once you
                complete the training, assignments, and live projects, we will
                send your resume to the organisations with whom we have formal
                agreements on job placements.
              </p>
            </details>
          </div>

          <div className="skd-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Schedule a Demo
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 9: Our Happy Customers + Final Dual CTA */}
      <section className="skd-section" style={{ backgroundColor: '#ffffff', textAlign: 'center' }}>
        <Container>
          <h2 className="skd-heading" style={{ marginBottom: '20px' }}>
            Our Happy Customers
          </h2>

          <div className="lq-dual-buttons">
            <Link
              to="/schedule-a-demo/"
              className="lq-dual-btn skd-happy-white-btn"
            >
              Schedule a Demo
            </Link>
            <Link
              to="/download-brochure/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Download the Brochure
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default SkillDevelopment
