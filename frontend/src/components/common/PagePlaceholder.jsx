import Button from './Button'
import Container from './Container'

function PagePlaceholder({ title }) {
  return (
    <main className="lq-section">
      <Container>
        <span className="lq-eyebrow">PAGE IN PROGRESS</span>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '12px' }}>{title}</h1>
        <p style={{ color: 'var(--lq-text-muted)', marginBottom: '24px' }}>
          Static frontend view for {title} — ready to be built next.
        </p>
        <Button to="/" variant="outline">
          ← Back to Home
        </Button>
      </Container>
    </main>
  )
}

export default PagePlaceholder
