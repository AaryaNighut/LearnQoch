import { CLIENT_INSTITUTIONS } from '../../utils/siteData'
import Container from '../common/Container'

function Testimonials({
  title = 'What our clients say',
  subtitle = 'Motivating Stories from the LearnQoch Community',
  institutions = CLIENT_INSTITUTIONS,
}) {
  return (
    <section className="lq-section" style={{ backgroundColor: '#ffffff' }}>
      <Container>
        <div style={{ textAlign: 'center', marginBottom: '34px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-nav)',
              fontSize: '30px',
              fontWeight: 600,
              color: '#080808',
              marginBottom: '6px',
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-nav)',
              fontSize: '21px',
              fontWeight: 400,
              color: '#3b4246',
              margin: 0,
            }}
          >
            {subtitle}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
            gap: '12px',
          }}
        >
          {institutions.map((name) => (
            <div
              key={name}
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                padding: '16px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                minHeight: '72px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.88rem',
                fontWeight: 500,
                color: '#1f2937',
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
