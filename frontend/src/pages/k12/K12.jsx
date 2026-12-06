import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './K12.css'

const K12_PRODUCTS = [
  {
    title: 'ERP',
    desc: 'Integrated system for streamlined school management',
    image: '/images/k12/icon-erp.png',
    to: '/school-erp-software/',
  },
  {
    title: 'LMS',
    desc: 'Extensive learning management system',
    image: '/images/k12/icon-lms.png',
    to: '/lms/',
  },
  {
    title: 'Coding & Robotics',
    desc: 'Comprehensive coding and robotics curriculum',
    image: '/images/k12/icon-coding.png',
    to: '/coding/',
  },
  {
    title: 'Career Assessment',
    desc: 'Advanced career assessment tool',
    image: '/images/k12/icon-career.png',
    to: '/career-assessment/',
  },
  {
    title: 'Website Management',
    desc: 'Dynamic website management solution',
    image: '/images/k12/icon-website.png',
    to: '/website-management/',
  },
  {
    title: 'Digital Marketing',
    desc: 'Intelligent digital marketing',
    image: '/images/k12/icon-dm.png',
    to: '/digital-marketing/',
  },
]

const ROLE_BENEFITS = [
  {
    heading: 'Benefits as an Admin',
    image: '/images/k12/admin-lq.jpg',
    imageFirst: false,
    points: [
      'Experience an Edtech platform aligned with NEP 2020',
      'Digitally Manage, Monitor & Control all critical process',
      'Online payment collection',
      'Improve school ranking',
      'Student admission & increased ranking',
    ],
  },
  {
    heading: 'Benefits as a Parent',
    image: '/images/k12/parents-lq.jpg',
    imageFirst: true,
    points: [
      "One platform to manage everything related to child's education",
      "An opportunity to be part of child's overall progress",
      'Real time class updates',
      'Insights with personalised reports to take proactive action',
    ],
  },
  {
    heading: 'Benefits as a Teacher',
    image: '/images/k12/lms-teacher.jpg',
    imageFirst: false,
    points: [
      'Digitally manage class attendence, timetable',
      'Effective communication with students, institute & admins',
      'Easily create and grade class assessments',
      'Manage reading/video contents for each subject-chapter-topic',
      'Personalised analytics to understand class progress',
      'Save Time & Efforts',
    ],
  },
  {
    heading: 'Benefits as a Student',
    image: '/images/k12/student-lq.jpg',
    imageFirst: true,
    points: [
      'Personalised learning plan as per individual student understanding of subject-chapter-topic',
      'Detailed insights to track daily progress',
      'Assessment becomes easy',
      'Get desired attention from teachers',
      '24*7 access to virtual subject teacher to understand the concepts',
      'Saves time for extra-curricular activities',
    ],
  },
]

function K12() {
  return (
    <main>
      {/* Hero Section */}
      <section className="k12-hero">
        <Container>
          <div className="k12-top-meta">
            <div className="k12-assoc-row">
              <span className="k12-assoc-label">
                LearnQoch is Proudly Associated with
              </span>
              <img src="/images/assoc-aicte.webp" alt="AICTE" />
              <img src="/images/assoc-nasscom.webp" alt="nasscom" />
              <img src="/images/assoc-muhs.webp" alt="MUHS" />
            </div>

            <div className="k12-trust-box">
              <strong>5.0 ★ ★ ★ ★ ★</strong> Top Rated Service · verified by Trustindex
            </div>
          </div>

          <div className="k12-two-col">
            <div>
              <h1 className="k12-hero-title">
                India&apos;s Leading School Management Software
              </h1>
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

            <div>
              <img
                src="/images/k12/k12-banner.jpg"
                alt="India's Leading School Management Software"
                className="k12-img"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Explore our Best-in-Class K12 | School Products */}
      <section className="k12-section k12-section--gray">
        <Container>
          <div className="k12-section-head">
            <h2>Explore our Best-in-Class K12 | School Products</h2>
            <p>
              Discover our K12/School Software Products designed to elevate your
              institution. Our ERP streamlines management, the LMS boosts learning,
              and Finance ensures budget efficiency. HR simplifies staff
              coordination, Admissions streamline onboarding, Digital Marketing
              enhances your institute’s presence, Website Management keeps your
              site up-to-date, and Career Assessment guides career paths. Coding
              &amp; Robotics prepare students for future success.
            </p>
          </div>

          <div className="k12-products-grid">
            {K12_PRODUCTS.map((item) => (
              <Link key={item.title} to={item.to} className="k12-product-card">
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </Link>
            ))}
          </div>

          <div className="k12-center-cta">
            <Link to="/try-for-free/" className="lq-dual-btn lq-dual-btn--one">
              Try for Free
            </Link>
          </div>
        </Container>
      </section>

      {/* Why Should You Select LearnQoch As Your Tech Partner ? */}
      <section className="k12-section">
        <Container>
          <div className="k12-section-head">
            <h2>
              Why Should You Select LearnQoch
              <br />
              As Your Tech Partner ?
            </h2>
          </div>

          <div className="k12-benefit-list">
            {ROLE_BENEFITS.map((block) => {
              const imageBlock = (
                <div>
                  <img
                    src={block.image}
                    alt={block.heading}
                    className="k12-img"
                  />
                </div>
              )
              const textBlock = (
                <div className="k12-benefit-text">
                  <h3>{block.heading}</h3>
                  <ul>
                    {block.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Link
                    to="/support/"
                    className="lq-dual-btn lq-dual-btn--one"
                  >
                    Talk To Us
                  </Link>
                </div>
              )

              return (
                <article key={block.heading} className="k12-benefit-row">
                  {block.imageFirst ? (
                    <>
                      {imageBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      {textBlock}
                      {imageBlock}
                    </>
                  )}
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      {/* What Our Client Says */}
      <section className="k12-section k12-section--gray">
        <Container>
          <div className="k12-section-head">
            <h2>What Our Client Says</h2>
          </div>

          <div className="k12-client-grid">
            <div className="k12-video-wrap">
              <iframe
                src="https://www.youtube.com/embed/IQQlOK8fUvw"
                title="What Our Client Says"
                allowFullScreen
              />
            </div>

            <div className="k12-client-logo-box">
              <img
                src="/images/k12/wisdom-tree-school.png"
                alt="The Wisdom Tree School"
              />
            </div>
          </div>

          <div className="k12-center-cta">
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
                Try 14 Days Free Trial
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default K12
