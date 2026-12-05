import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { SITE_INFO } from '../../utils/siteData'
import './WhyLearnQoch.css'

const PLATFORM_PILLARS = [
  {
    title: 'ERP',
    text: '#1 Ed-Tech Software for K-12 & Higher Educational Institutes — Make your educational institute truly digital with LearnQoch’s best-in-class integrated ERP software.',
  },
  {
    title: 'LMS',
    text: 'Creating Learning Interest — Supporting Learners from KG to PG to become Life’s Goal Achiever Through our smart LMS solution based on the Vision of NEP 2020.',
  },
  {
    title: 'Digital Marketing',
    text: 'Transform your Institute’s digital presence with top-class cost-effective marketing strategies for K-12 & Higher Educational Institutes.',
  },
  {
    title: 'NAAC, NIRF & NBA',
    text: '#1 Higher Education Accreditation Software, experience the smooth & hassle-free accreditation process for NAAC, NBA & NIRF.',
  },
  {
    title: 'Skill Development',
    text: 'In 21st Century, students are expected to learn FutureSkills to be relevant to Industrial Revolution 4.0, courses delivered by industry professionals, with a dedicated placement cell for job assistance.',
  },
  {
    title: 'Website Development',
    text: 'Transform Your Institute’s Website into a Gateway for Generating Leads and Boosting Admissions with Expert Website Management.',
  },
  {
    title: 'Career Assessment',
    text: 'LearnQoch’s Career Assessment helps students to figure out their actual interests based on their strengths and thus land them in the right career options.',
  },
  {
    title: 'K12 Coding',
    text: 'Learn Coding and Robotics, be future ready with a comprehensive curriculum as per NEP 2020.',
  },
]

const KEY_HIGHLIGHTS = [
  'Empowering Teachers & Students with New-Age Technology',
  'Enhancing Learning & Teaching Outcomes',
  'Seamless Integration with Existing Systems',
  'Save Time and Effort for What Truly Matters',
]

const FEATURE_CARDS = [
  {
    icon: '/images/why-smart.png',
    alt: 'smart',
    title: 'Comprehensive Institution Management',
    description:
      'Our platform streamlines every department, ensuring smooth and efficient operations throughout your institution',
  },
  {
    icon: '/images/why-ux.png',
    alt: 'user-experience',
    title: 'User-Friendly Experience',
    description:
      'Our platform is built for everyone in education, making it easy for anyone to start using it right away',
  },
  {
    icon: '/images/why-security.png',
    alt: 'security',
    title: 'Top-Notch Data Security',
    description:
      'We prioritize your data’s safety with multi-layered protections designed for a multi-user environment',
  },
  {
    icon: '/images/why-cloud.png',
    alt: 'team',
    title: 'Cloud-Based Accessibility',
    description:
      'With LearnQoch, you can access your institution’s operations from anywhere, anytime. Enjoy greater efficiency and flexibility with our easy-to-reach software from Web and Mobile',
  },
  {
    icon: '/images/why-dashboard.png',
    alt: 'dashboard',
    title: 'Real-Time Dashboards & Reports',
    description:
      'Make smart decisions with instant insights and up-to-date customized reports',
  },
  {
    icon: '/images/why-value.png',
    alt: 'personalise the learning experience',
    title: 'Value for Money',
    description:
      'LearnQoch provides competitive and flexible pricing options to fit any budget',
  },
]

function WhyLearnQoch() {
  return (
    <main>
      {/* Section 1: Hero & Integrated Offerings */}
      <section className="why-hero-section">
        <Container>
          <div className="why-hero-grid">
            <div>
              <h1 className="why-hero-title">Why LearnQoch</h1>
              <h2 className="why-hero-tagline">ONE PLATFORM. INFINITE POTENTIAL.</h2>
              <p className="why-hero-subtitle">
                An Integrated Software With AI Technology &amp; Skill Development
              </p>
            </div>

            <div className="why-modules-box">
              {PLATFORM_PILLARS.map((item) => (
                <div className="why-module-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: 4 Key Highlights */}
      <section className="why-highlights-section">
        <Container>
          <div className="why-highlights-grid">
            {KEY_HIGHLIGHTS.map((text) => (
              <div className="why-highlight-card" key={text}>
                <span className="why-highlight-badge" aria-hidden="true">
                  ✓
                </span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3: 6 Feature Cards */}
      <section className="why-features-section">
        <Container>
          <div className="why-features-grid">
            {FEATURE_CARDS.map((card) => (
              <article className="why-feature-card" key={card.title}>
                <img src={card.icon} alt={card.alt} />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Sections 4 & 5: Action Links */}
      <section className="why-cta-band">
        <Container>
          <div className="why-cta-links">
            <Link to="/try-for-free/" className="lq-dual-btn lq-dual-btn--one">
              Try for Free
            </Link>
            <Link to="/k-12/" className="lq-dual-btn lq-dual-btn--two">
              Explore K-12 Solutions
            </Link>
            <Link
              to="/higher-educational-institutions-hei/"
              className="lq-dual-btn lq-dual-btn--one"
            >
              Explore HEI Solutions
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

      {/* Section 6: Contact Map & 4 Cards */}
      <section className="why-contact-band">
        <Container>
          <div className="lq-dual-buttons" style={{ display: 'flex' }}>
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

          <div className="why-contact-grid">
            <Link to="/" className="why-contact-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <span>www.LearnQoch.com</span>
            </Link>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="why-contact-card"
            >
              <img src="/images/icon-whatsapp.png" alt="whatsapp" />
              <span>8451901079</span>
            </a>

            <a href={SITE_INFO.emailHref} className="why-contact-card">
              <img src="/images/icon-email.png" alt="mail icon" />
              <span>sales@learnqoch.com</span>
            </a>

            <a href={SITE_INFO.phoneHref} className="why-contact-card">
              <img src="/images/icon-phone.png" alt="telephone" />
              <span>+91 84519 01079</span>
            </a>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default WhyLearnQoch
