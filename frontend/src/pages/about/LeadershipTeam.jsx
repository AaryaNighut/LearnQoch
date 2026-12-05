import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { SITE_INFO } from '../../utils/siteData'
import './LeadershipTeam.css'

const CORE_TEAM = [
  {
    name: 'Manish Tiwari',
    role: 'Founder and CEO',
  },
  {
    name: 'Deepali Tiwari',
    role: 'Director - Finance & HR',
  },
  {
    name: 'Anant Pimpale',
    role: 'Delivery Head',
  },
]

const ADVISORY_LEADERS = [
  {
    name: 'Dr. Rajeev Khare',
    role: 'CEO/Principal at LBS College, Harda',
  },
  {
    name: 'Rajendra Prasad',
    role: "President, PSPA(Private School Principal's Association)",
  },
  {
    name: 'Dhananjay Sirur',
    role: 'Principal, Sanjeewan Vidyalaya, Panchgani',
  },
  {
    name: 'Dr. Seema Zagade',
    role: 'I/C Principal Ph.D. DHMCT, MTM, MSc in HTM Certified International Teachers Trainer- Cambridge University',
  },
  {
    name: 'Shoeb Chowdhury',
    role: 'Vice President of India-Bangladesh Chamber of Commerce and Industry (IBCCI)',
  },
  {
    name: 'Dr. Krishna Karoo',
    role: 'Assistant Professor, Gondwana University, Gadchiroli',
  },
]

function MemberCard({ member }) {
  return (
    <article className="lt-team-card">
      <div className="lt-photo-square" aria-label={member.name} />
      <h2 className="lt-member-name">{member.name}</h2>
      <p className="lt-member-role">{member.role}</p>
      <button type="button" className="lt-bio-link" style={{ border: 'none', cursor: 'default' }}>
        View Bio
      </button>
    </article>
  )
}

function LeadershipTeam() {
  return (
    <main>
      {/* Section 1: Intro Statement */}
      <section className="lt-intro-section">
        <Container>
          <h1 className="lt-intro-text">
            LearnQoch takes pride not only in its innovative educational
            technology but also in the expertise of its team. The company
            flourishes under the direction and vision of industry-leading
            professionals and seasoned educators.
          </h1>
        </Container>
      </section>

      {/* Section 2: Core Leadership Team (3 Members) */}
      <section className="lt-team-section">
        <Container>
          <div className="lt-team-grid">
            {CORE_TEAM.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3: Academic & Industry Leaders (6 Members) */}
      <section className="lt-team-section" style={{ paddingTop: 0 }}>
        <Container>
          <div className="lt-team-grid">
            {ADVISORY_LEADERS.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4: Try for Free CTA */}
      <section className="lt-cta-section">
        <Container>
          <Link to="/try-for-free/" className="lq-pill-btn">
            Try for Free
          </Link>
        </Container>
      </section>

      {/* Section 5: 4 Contact Cards */}
      <section className="lt-contact-section">
        <Container>
          <div className="lt-contact-grid">
            <Link to="/" className="lt-contact-card">
              <img src="/images/learnqoch-favicon.png" alt="LearnQoch" />
              <span>www.LearnQoch.com</span>
            </Link>

            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lt-contact-card"
            >
              <img src="/images/icon-whatsapp.png" alt="whatsapp" />
              <span>8451901079</span>
            </a>

            <a href={SITE_INFO.emailHref} className="lt-contact-card">
              <img src="/images/icon-email.png" alt="mail icon" />
              <span>sales@learnqoch.com</span>
            </a>

            <a href={SITE_INFO.phoneHref} className="lt-contact-card">
              <img src="/images/icon-phone.png" alt="telephone" />
              <span>+91 84519 01079</span>
            </a>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default LeadershipTeam
