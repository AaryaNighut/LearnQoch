import { useState } from 'react'
import Container from '../common/Container'
import SectionTitle from '../common/SectionTitle'

function FAQ({
  eyebrow = 'FREQUENTLY ASKED QUESTIONS',
  title = 'Got Questions? We Have Answers',
  subtitle = 'Everything institutions commonly ask before starting with LearnQoch.',
  items = [],
}) {
  const [openIndex, setOpenIndex] = useState(0)

  if (!items.length) return null

  return (
    <section className="lq-section">
      <Container>
        <SectionTitle eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div
          style={{
            maxWidth: '860px',
            marginInline: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                style={{
                  border: `1px solid ${isOpen ? 'var(--lq-blue)' : 'var(--lq-border)'}`,
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#ffffff',
                  overflow: 'hidden',
                  boxShadow: isOpen ? 'var(--shadow-sm)' : 'none',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    padding: '18px 22px',
                    background: isOpen ? 'var(--lq-blue-soft)' : '#ffffff',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--lq-heading)',
                  }}
                >
                  <span>{faq.question}</span>
                  <span
                    style={{
                      fontSize: '1.25rem',
                      color: 'var(--lq-blue)',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: '16px 22px 20px',
                      fontSize: '0.96rem',
                      lineHeight: 1.7,
                      color: 'var(--lq-text)',
                      borderTop: '1px solid var(--lq-border)',
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FAQ
