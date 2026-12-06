import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import '../k12/K12.css'

const HEI_PRODUCTS = [
  {
    title: 'ERP',
    desc: 'Integrated system for streamlined Institute management',
    image: '/images/k12/icon-erp.png',
    to: '/higher-education-erp-software/',
  },
  {
    title: 'LMS',
    desc: 'Extensive learning management system',
    image: '/images/k12/icon-lms.png',
    to: '/lms/',
  },
  {
    title: 'SKILL DEVELOPMENT',
    desc: 'FutureSkills for Industrial Revolution 4.0 Relevance',
    image: '/images/hei/icon-skill.png',
    to: '/skill-development/',
  },
  {
    title: 'Career Assessment',
    desc: 'Advanced career assessment tool',
    image: '/images/k12/icon-career.png',
    to: '/career-assessment/',
  },
  {
    title: 'NAAC, NBA & NIRF Accreditation Software',
    desc: 'Experience the Smooth & Hassle-Free Process',
    image: '/images/hei/icon-compliant.png',
    to: '/naac-accreditation-software/',
  },
  {
    title: 'Website Management & Digital Marketing',
    desc: 'Dynamic website management with Digital Marketing solution',
    image: '/images/k12/icon-website.png',
    to: '/digital-marketing/',
  },
]

const HEI_BENEFITS = [
  {
    heading: 'Benefits as an Admin',
    image: '/images/k12/admin-lq.jpg',
    imageFirst: false,
    points: [
      'Experience an Edtech platform aligned with NEP 2020',
      'Digitally Manage, Monitor & Control all critical process',
      'Online payment collection',
      'Improve Institute ranking',
      'Student admission & increased ranking',
    ],
  },
  {
    heading: 'Benefits as a Teacher',
    image: '/images/k12/lms-teacher.jpg',
    imageFirst: true,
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
    image: '/images/hei/student-hei-lq.jpg',
    imageFirst: false,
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

function HigherEducation() {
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
              <img
                src="/images/hei/hei-banner.jpg"
                alt="Higher Educational Institutions"
                className="k12-img"
              />
            </div>

            <div>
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

      {/* Explore our Best-in-Class HEI Products */}
      <section className="k12-section k12-section--gray">
        <Container>
          <div className="k12-section-head">
            <h2>Explore our Best-in-Class HEI Products</h2>
            <p>
              Discover our Higher Education Software Solutions to elevate your
              institution. Our ERP, LMS, Finance, HR, Admissions, Digital
              Marketing, Website Management, Career Assessment, and Skill
              Development streamline operations. Our NAAC, NBA, and NIRF
              Accreditation Software simplifies accreditation processes.
              Experience the power of “One Institute, One Data.
            </p>
          </div>

          <div className="k12-products-grid">
            {HEI_PRODUCTS.map((item) => (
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
            {HEI_BENEFITS.map((block) => {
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

      {/* Our Happy Clients */}
      <section className="k12-section k12-section--gray">
        <Container>
          <div className="k12-section-head">
            <h2>Our Happy Clients</h2>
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

export default HigherEducation
