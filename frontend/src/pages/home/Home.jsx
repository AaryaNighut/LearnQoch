import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import Testimonials from '../../components/sections/Testimonials'
import { ASSOCIATE_BODIES } from '../../utils/siteData'
import './Home.css'

const TOP_SOLUTIONS = [
  {
    iconSrc: '/images/icon-erp.png',
    iconAlt: 'community-manager',
    title: 'ERP',
    description: 'Integrated system for streamlined Institute management',
  },
  {
    iconSrc: '/images/icon-lms.png',
    iconAlt: 'video-learning',
    title: 'LMS',
    description: 'Extensive learning management system',
  },
  {
    iconSrc: '/images/icon-accreditation.png',
    iconAlt: 'compliant',
    title: 'NAAC, NBA & NIRF Accreditation Software',
    description: 'Experience the Smooth & Hassle-Free Process',
  },
  {
    iconSrc: '/images/icon-skill.png',
    iconAlt: 'Higher Educational Institutions (HEI)',
    title: 'SKILL DEVELOPMENT Coding & Robotics',
    description: 'FutureSkills for Industrial Revolution 4.0 Relevance',
  },
  {
    iconSrc: '/images/icon-career.png',
    iconAlt: 'team-evaluation',
    title: 'Career Assessment',
    description: 'Advanced career assessment tool',
  },
  {
    iconSrc: '/images/icon-web-dm.png',
    iconAlt: 'content-management',
    title: 'Website Management & Digital Marketing',
    description: 'Dynamic website management with Digital Marketing solution',
  },
]

function Home() {
  return (
    <main>
      {/* Section 1 & 2: Official Light Banner Section */}
      <section className="home-banner-band">
        <Container>
          {/* Row 1: Associations & Trustindex 5.0 Badge */}
          <div className="home-top-assoc-row">
            <div className="home-assoc-left">
              <h2 className="home-assoc-heading">
                LearnQoch is Proudly Associated with
              </h2>
              <div className="home-assoc-pills">
                {ASSOCIATE_BODIES.map((assoc) => (
                  <span key={assoc.name} className="home-assoc-pill">
                    {assoc.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="home-trustindex-badge">
              <span className="home-trustindex-score">5.0</span>
              <div>
                <div className="home-trustindex-stars" aria-label="5 stars">
                  ★★★★★
                </div>
                <div className="home-trustindex-caption">
                  <strong>Top Rated Service</strong> · verified by Trustindex
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Featured Banner Graphic */}
          <div className="home-featured-banner-wrap">
            <Link to="/blogs/">
              <img
                src="/images/featured-blog-admissions.png"
                alt="Connecting Marketing, Enquiries and Admissions"
              />
            </Link>
          </div>

          {/* Dual CTA: Explore K12 Solutions Or Explore HEI Solutions */}
          <div className="home-cta-center">
            <div className="lq-dual-buttons">
              <Link to="/k-12/" className="lq-dual-btn lq-dual-btn--one">
                Explore K12 Solutions
              </Link>
              <span className="lq-dual-middle">Or</span>
              <Link
                to="/higher-educational-institutions-hei/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Explore HEI Solutions
              </Link>
            </div>
          </div>

          {/* Row 3: 3 White Rounded Feature Cards */}
          <div className="home-feature-pills-grid">
            <div className="home-feature-pill-card">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LQ site icon"
              />
              <h1 className="home-feature-pill-title">
                Empowering Teachers &amp; Students with New-Age Technology
              </h1>
            </div>

            <div className="home-feature-pill-card">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LearnQoch Favicon"
              />
              <p className="home-feature-pill-text">
                Enhancing Learning &amp; Teaching Outcomes
              </p>
            </div>

            <div className="home-feature-pill-card">
              <img
                src="/images/learnqoch-favicon.png"
                alt="LearnQoch Favicon"
              />
              <p className="home-feature-pill-text">
                Seamless Integration with Existing Systems
              </p>
            </div>
          </div>

          {/* Dual CTA: Schedule a Demo | Try for Free */}
          <div className="home-cta-center" style={{ paddingBottom: 0 }}>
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
                Try for Free
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Light Gray Intro Band (#F3F3F3) */}
      <section className="home-intro-band">
        <Container>
          <h2 className="home-intro-heading">
            Providing Digitized Solutions to Schools, Colleges, and Universities
          </h2>
          <p className="home-intro-copy">
            LearnQoch provides digitized solutions for schools, colleges, and
            universities with the concept of “One Institute, One Integrated
            Software,” ensuring seamless integration and management across all
            platforms.
          </p>
        </Container>
      </section>

      {/* Sections 4 & 5: Explore our Top Solutions */}
      <section className="home-solutions-band">
        <Container>
          <h2 className="home-solutions-heading">Explore our Top Solutions</h2>

          <div className="home-solutions-grid">
            {TOP_SOLUTIONS.map((item) => (
              <article className="home-solution-card" key={item.title}>
                <img src={item.iconSrc} alt={item.iconAlt} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="home-solutions-actions">
            <div className="lq-dual-buttons">
              <Link to="/k-12/" className="lq-dual-btn lq-dual-btn--one">
                Explore K12 Solutions
              </Link>
              <span className="lq-dual-middle">&amp;</span>
              <Link
                to="/higher-educational-institutions-hei/"
                className="lq-dual-btn lq-dual-btn--two"
              >
                Explore HEI Solutions
              </Link>
            </div>

            <Link to="/try-for-free/" className="lq-pill-btn">
              Try for free
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 6A: What our clients say */}
      <Testimonials />

      {/* Section 6B: An Integrated Edtech Software (Video + Copy) */}
      <section className="home-integrated-band">
        <Container>
          <div className="home-integrated-grid">
            <div className="home-video-box">
              <iframe
                src="https://www.youtube.com/embed/GHN5PN4ivyE?start=37"
                title="LearnQoch Integrated EdTech Software"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="home-integrated-content">
              <h3>An Integrated Edtech Software</h3>
              <p>
                Experience better learning, effective teaching, and institutional
                success with LearnQoch’s software solutions for ERP, LMS, Coding,
                Psychometric Assessment, and more.
              </p>

              <div className="lq-dual-buttons" style={{ justifyContent: 'flex-start' }}>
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
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default Home
