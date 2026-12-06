import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './ExamManagement.css'

function ExamManagement() {
  return (
    <main>
      {/* Section 1: Banner */}
      <section className="exam-banner-section">
        <Container>
          <img
            src="/images/exam/banner.png"
            alt="Exam Management Software banner"
            className="exam-banner-img"
          />
        </Container>
      </section>

      {/* Section 2: 100% Digitization Of Exam Management */}
      <section className="exam-section exam-section--gray">
        <Container>
          <h1 className="exam-heading">100% Digitization Of Exam Management</h1>
          <p className="exam-subtext">
            A comprehensive digital solution that transforms traditional
            examination processes into streamlined, efficient, and error-free
            systems. From scheduling to results, manage every aspect of
            examinations with complete digitization and automation.
          </p>

          <div className="exam-three-grid">
            <article className="exam-feature-card">
              <img src="/images/exam/calendar.png" alt="calendar6" />
              <h3>Smart Exam Scheduling</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/classroom.png" alt="classroom" />
              <h3>Student &amp; Teacher Management</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/monitor.png" alt="monitor" />
              <h3>Digital Papers</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/checklist.png" alt="checklist" />
              <h3>Internal &amp; External Q’s Preparation</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/immigration.png" alt="immigration" />
              <h3>Marks &amp; Attendance Managements</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/results.png" alt="Exam Management" />
              <h3>Result Declaration Re-evaluation &amp; ATKT</h3>
            </article>
          </div>

          <div className="exam-center-cta">
            <Link to="/try-for-free/" className="lq-pill-btn">
              To Understand Exam Management Click Here!
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 3: How It Works */}
      <section className="exam-section">
        <Container>
          <h2 className="exam-heading">How It Works</h2>
          <p className="exam-subtext">
            Our comprehensive exam management system covers every phase of the
            examination process, ensuring seamless operations from preparation
            to results.
          </p>

          <img
            src="/images/exam/circle.png"
            alt="Pre-Exam, Post-Exam, During exam"
            className="exam-circle-img"
          />

          <div className="exam-center-cta" style={{ marginTop: 0 }}>
            <Link to="/try-for-free/" className="lq-pill-btn">
              Try Us For 14 Days!
            </Link>
          </div>

          <div className="exam-phases-grid">
            <article className="exam-phase-card">
              <div className="exam-phase-head">
                <img src="/images/exam/pre-exam.webp" alt="pre-exam" />
                <h3>Pre Exam</h3>
              </div>
              <ul>
                <li>Schedule internal &amp; external exams</li>
                <li>
                  Manage Classroom, Examiner, Seat Allocation, fees, Teacher
                  Regular
                </li>
                <li>Create question papers.</li>
                <li>Get Student for Exam Application</li>
                <li>1. Regular</li>
                <li>2. ATKT</li>
                <li>3. Re-evaluation</li>
                <li>Create comprehensive question banks</li>
              </ul>
            </article>

            <article className="exam-phase-card">
              <div className="exam-phase-head">
                <img src="/images/exam/during-exam.webp" alt="during exam" />
                <h3>During Exam</h3>
              </div>
              <ul>
                <li>Take exam student attendance</li>
                <li>Prints of Question Papers</li>
                <li>Exam Management by assigned Teacher</li>
              </ul>
            </article>

            <article className="exam-phase-card">
              <div className="exam-phase-head">
                <img src="/images/exam/post-exam.webp" alt="post exam" />
                <h3>Post Exam</h3>
              </div>
              <ul>
                <li>Marks entry with Student Attendance</li>
                <li>Result Declaration</li>
                <li>(ATKT ) -Failed Student Management</li>
                <li>Revaluation Student Management</li>
                <li>Report for All Examination</li>
              </ul>
            </article>
          </div>
        </Container>
      </section>

      {/* Section 4: Key Features */}
      <section className="exam-section exam-section--gray">
        <Container>
          <h2 className="exam-heading" style={{ marginBottom: '26px' }}>
            Key Features
          </h2>

          <img
            src="/images/exam/key-features.png"
            alt="LQ-Product-Design-for-web"
            className="exam-key-features-img"
          />

          <div className="exam-center-cta">
            <Link to="/schedule-a-demo/" className="lq-pill-btn">
              Let’s schedule a quick demo this week
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 5: Ready to Transform Your Exam Management? & See It In Action */}
      <section className="exam-section">
        <Container>
          <h2 className="exam-heading">
            Ready to Transform Your Exam Management?
          </h2>
          <p className="exam-subtext">
            Join thousands of educational institutions already using our
            platform to streamline their examination processes. Experience the
            future of exam management today.
          </p>

          <div className="exam-three-grid">
            <article className="exam-feature-card">
              <img src="/images/exam/save-time.webp" alt="save time" />
              <h3>Save 70% Time &amp; Efforts of Exam Departments &amp; Teachers</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/outcome.webp" alt="books" />
              <h3>
                Utilize save time to better learning &amp; teaching outcomes
              </h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/obe.webp" alt="obe" />
              <h3>
                Integrate Exam management with Outcomes Based Education (OBE)
              </h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/human-error.webp" alt="human error" />
              <h3>Eliminate human errors through automation</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/arrow.webp" alt="Arrow" />
              <h3>Improve institute perception value</h3>
            </article>

            <article className="exam-feature-card">
              <img src="/images/exam/marketing.webp" alt="marketing" />
              <h3>
                An Integrate Software to Manage ERP,LMS, NAAC,NBA,HRIF &amp;
                Digital Marketing
              </h3>
            </article>
          </div>

          <h2 className="exam-action-title">See It In Action</h2>
          <div className="exam-dashboards-grid">
            <img src="/images/exam/paper-dashboard.webp" alt="Paper dashboard" />
            <img src="/images/exam/exam-dashboard.webp" alt="Exam dashboard" />
            <img
              src="/images/exam/result-dashboard.webp"
              alt="Result dashboard"
            />
          </div>
        </Container>
      </section>
    </main>
  )
}

export default ExamManagement
