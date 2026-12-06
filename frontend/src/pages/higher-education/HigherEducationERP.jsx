git push origin main
import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import '../k12/SchoolERP.css'

function HigherEducationERP() {
  return (
    <main>
      {/* Section 1: Top Hero */}
      <section className="serp-hero-section">
        <Container>
          <div className="serp-hero-header">
            <p className="serp-tag">
              # 1 Ed-Tech Software for Higher Educational Institutes
            </p>
            <h1 className="serp-hero-title">
              Make Your Eduational Institute <span>Truly Digital</span>
            </h1>
          </div>

          <div className="serp-hero-grid">
            <div className="serp-hero-points">
              <div className="serp-hero-point" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '32px', height: '32px', flexShrink: 0 }} />
                <div>
                  <h3>Experience the streamlined administrative tasks</h3>
                  <p>Save Your Precious Time &amp; Effort</p>
                </div>
              </div>
              <div className="serp-hero-point" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '32px', height: '32px', flexShrink: 0 }} />
                <div>
                  <h3>Easy-to-use software for everyone</h3>
                  <p>Students, Teachers, Parents &amp; Admins</p>
                </div>
              </div>
              <div className="serp-hero-point" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '32px', height: '32px', flexShrink: 0 }} />
                <div>
                  <h3>Real-Time Monitor, Measure &amp; Analyze</h3>
                  <p>Your daily, monthly &amp; yearly performance reports</p>
                </div>
              </div>
            </div>

            <div className="serp-hero-visual">
              <img
                src="/images/school-erp-banner.jpg"
                alt="Banner-ERP-K12"
                className="serp-hero-img"
              />
              <p className="serp-hero-caption">
                LearnQoch’s <span>Best-in-Class Integrated ERP Software</span>
              </p>
            </div>
          </div>

          <div className="serp-center-buttons">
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

      {/* Section 2: Integrated ERP Modules for Your Institute */}
      <section className="serp-modules-section">
        <Container>
          <h2 className="serp-section-heading">
            LearnQoch’s <span>Integrated ERP Modules for Your Institute</span>
          </h2>

          <div className="serp-modules-grid">
            <article className="serp-module-card">
              <h3>Administrative Modules</h3>
              <details className="serp-module-toggle" open>
                <summary>Read More</summary>
                <ul>
                  <li>Transport</li>
                  <li>Committee</li>
                  <li>Document</li>
                  <li>Inventory</li>
                  <li>Vendor</li>
                </ul>
              </details>
            </article>

            <article className="serp-module-card">
              <h3>Finance Modules</h3>
              <details className="serp-module-toggle" open>
                <summary>Read More</summary>
                <ul>
                  <li>Admisssion Fees</li>
                  <li>Excess Fees</li>
                </ul>
              </details>
            </article>

            <article className="serp-module-card">
              <h3>Examination Modules</h3>
              <details className="serp-module-toggle" open>
                <summary>Read More</summary>
                <ul>
                  <li>Assessments</li>
                  <li>Result Declaration</li>
                </ul>
              </details>
            </article>

            <article className="serp-module-card">
              <h3>HRM Modules</h3>
              <details className="serp-module-toggle" open>
                <summary>Read More</summary>
                <ul>
                  <li>Engagement with Students, Teachers and Parents</li>
                  <li>Task Management</li>
                  <li>Appraisal System</li>
                </ul>
              </details>
            </article>
          </div>

          <div className="serp-reporting-box">
            <h3>Customized Reporting</h3>
            <p>
              Real-Time monitor, measure &amp; analyze all the activities done
              by the admins, teachers, students &amp; parents with AI powered
              LearnQoch Software.
            </p>
          </div>

          <div className="serp-center-buttons">
            <Link
              to="/try-for-free/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Try for Free
            </Link>
            <Link
              to="/download-brochure/"
              className="lq-dual-btn lq-dual-btn--two"
            >
              Download Brochure
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 3: Benefits Of Implementing Integrated ERP Software */}
      <section className="serp-benefits-section">
        <Container>
          <h2 className="serp-section-heading">
            Benefits Of Implementing Integrated <span>ERP Software</span>
          </h2>

          <div className="serp-benefits-grid">
            <div className="serp-benefits-list">
              <div className="serp-benefit-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                <span>
                  Saves time and effort by simplifying daily tasks for staff and
                  teachers
                </span>
              </div>
              <div className="serp-benefit-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                <span>
                  Real-time monitoring, measuring, and analyzing of daily,
                  weekly, and monthly performance tracks from all departments
                </span>
              </div>
              <div className="serp-benefit-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                <span>
                  Better communication and staying connected with everyone, from
                  teachers and students to parents
                </span>
              </div>
              <div className="serp-benefit-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                <span>
                  Automates tasks, handling routine jobs like attendance and
                  grading automatically
                </span>
              </div>
              <div className="serp-benefit-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/images/learnqoch-favicon.png" alt="LearnQoch" style={{ width: '28px', height: '28px', flexShrink: 0 }} />
                <span>
                  Supports the institute in scaling to meet the evolving needs
                  of NEP 2020 guidelines
                </span>
              </div>
            </div>

            <div>
              <img
                src="/images/school-erp-benefits.gif"
                alt="Benefits Of Implementing Integrated ERP Software"
                className="serp-benefits-img"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Section 4: Try for Free */}
      <section className="serp-trial-strip">
        <Container>
          <Link to="/try-for-free/" className="lq-pill-btn">
            Try for Free
          </Link>
        </Container>
      </section>

      {/* Section 5: Get the Process Right! */}
      <section className="serp-final-cta">
        <Container>
          <h2>Get the Process Right!</h2>
          <p>
            Choose the all-in-one <span>AI Powered LearnQoch Software</span>
          </p>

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

          <div className="serp-center-buttons">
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
              30 Days FREE Trial
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default HigherEducationERP
