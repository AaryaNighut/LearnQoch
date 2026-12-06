import { useState } from 'react'
import Container from '../../components/common/Container'
import './LeadForm.css'

const DESIGNATIONS = [
  'Vice Chancellor',
  'Director',
  'Dean',
  'Principal',
  'Vice Principal',
  'Counsellor',
  'Coordinator',
  'Teacher',
  'Student',
  'Parent',
  'Others',
]

function TryForFree() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    institute: '',
    designation: '',
    agreed: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="lf-page">
      <Container>
        <div className="lf-grid">
          <div className="lf-left-visual">
            <img
              src="/images/lead-robo.webp"
              alt="One Institute. One Integrated Software."
              className="lf-robo-img"
            />
          </div>

          <div className="lf-card">
            <p className="lf-card-lead">
              Get started with your free product trial by signing up now. Complete
              the form, and our team will assist you in fully exploring your trial.
            </p>

            {submitted ? (
              <div className="lf-success-box">
                <h3>✓ Free Trial Request Submitted</h3>
                <p>
                  Thank you, <strong>{form.firstName} {form.lastName}</strong> (
                  {form.institute}). Our team will reach out shortly on{' '}
                  <strong>{form.email}</strong> to help you explore your free trial.
                </p>
                <button
                  type="button"
                  className="lf-reset-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="lf-two-cols">
                  <div className="lf-field">
                    <input
                      type="text"
                      required
                      placeholder="Name*"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                  <div className="lf-field">
                    <input
                      type="text"
                      required
                      placeholder="last Name*"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                </div>

                <div className="lf-two-cols">
                  <div className="lf-field">
                    <input
                      type="tel"
                      required
                      placeholder="Mobile*"
                      value={form.mobile}
                      onChange={(e) =>
                        setForm({ ...form, mobile: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                  <div className="lf-field">
                    <input
                      type="email"
                      required
                      placeholder="Email*"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                </div>

                <div className="lf-two-cols">
                  <div className="lf-field">
                    <input
                      type="text"
                      required
                      placeholder="Institute Name*"
                      value={form.institute}
                      onChange={(e) =>
                        setForm({ ...form, institute: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                  <div className="lf-field">
                    <select
                      required
                      value={form.designation}
                      onChange={(e) =>
                        setForm({ ...form, designation: e.target.value })
                      }
                      className="lf-select"
                    >
                      <option value="">Select Designation</option>
                      {DESIGNATIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="lf-consent">
                  <input
                    type="checkbox"
                    required
                    checked={form.agreed}
                    onChange={(e) =>
                      setForm({ ...form, agreed: e.target.checked })
                    }
                  />
                  <span>
                    I agree to the Main Services Agreement. Your free trial might
                    be run on AWS cloud network. By registering, you consent to
                    LearnQoch handling your personal information as explained in
                    the Privacy Statement.
                  </span>
                </label>

                <button type="submit" className="lf-submit-btn">
                  Submit
                </button>

                <p className="lf-footnote">
                  **No commitment required. Our team will get in touch with you
                  shortly.**
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </main>
  )
}

export default TryForFree
