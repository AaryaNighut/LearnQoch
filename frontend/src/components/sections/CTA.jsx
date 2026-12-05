import Button from '../common/Button'
import Container from '../common/Container'

function CTA({
  title = 'Do you have any Question?',
  subtitle = 'Ask about LearnQoch products, pricing, implementation, or anything else. Our professional team is ready to assist you.',
  primaryLabel = 'Book a Demo For 14 Days',
  primaryTo = '/schedule-a-demo/',
}) {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        borderTop: '3px solid #2061c1',
        paddingBlock: '44px',
      }}
    >
      <Container>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
                fontWeight: 600,
                marginBottom: '8px',
                color: '#000000',
              }}
            >
              {title}
            </h2>
            <p style={{ margin: 0, color: '#000000', lineHeight: 1.6 }}>
              {subtitle}
            </p>
          </div>

          <Button
            to={primaryTo}
            variant="primary"
            size="lg"
            style={{ backgroundColor: '#2061c1' }}
          >
            {primaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default CTA
