import Button from '../common/Button'
import Container from '../common/Container'

function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta = { label: 'Schedule a Demo', to: '/schedule-a-demo/' },
  secondaryCta = { label: 'Try for Free', to: '/try-for-free/' },
  highlights = [],
  visual,
}) {
  return (
    <section
      style={{
        background:
          'linear-gradient(135deg, #002359 0%, #01398a 52%, #1d5bc0 100%)',
        color: '#ffffff',
        paddingBlock: '72px',
      }}
    >
      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: visual ? 'repeat(auto-fit, minmax(310px, 1fr))' : '1fr',
            gap: '42px',
            alignItems: 'center',
          }}
        >
          <div>
            {eyebrow && (
              <span
                className="lq-eyebrow"
                style={{
                  background: 'rgba(255, 227, 87, 0.16)',
                  color: '#ffe357',
                }}
              >
                {eyebrow}
              </span>
            )}
            <h1
              style={{
                color: '#ffffff',
                fontSize: 'clamp(2rem, 3.8vw, 3rem)',
                lineHeight: 1.18,
                fontWeight: 700,
                marginBottom: '18px',
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.88)',
                  fontSize: '1.08rem',
                  lineHeight: 1.7,
                  marginBottom: '26px',
                  maxWidth: '620px',
                }}
              >
                {subtitle}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              {primaryCta && (
                <Button to={primaryCta.to} variant="yellow" size="lg">
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button to={secondaryCta.to} variant="outline-white" size="lg">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
            {highlights.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '18px',
                  marginTop: '24px',
                  fontSize: '0.92rem',
                  color: '#e2e8f0',
                }}
              >
                {highlights.map((item) => (
                  <span key={item} style={{ display: 'inline-flex', gap: '6px' }}>
                    <strong style={{ color: '#ffe357' }}>✓</strong> {item}
                  </span>
                ))}
              </div>
            )}
          </div>
          {visual && <div>{visual}</div>}
        </div>
      </Container>
    </section>
  )
}

export default Hero
