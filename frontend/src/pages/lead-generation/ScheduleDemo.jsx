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

function ScheduleDemo() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    institute: '',
    designation: '',
    date: '',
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
                <h3>✓ Demo Scheduled</h3>
                <p>
                  Thank you, <strong>{form.firstName} {form.lastName}</strong> (
                  {form.institute}). Your demo request
                  {form.date ? ` for ${form.date}` : ''} has been received. Our
                  team will connect with you on <strong>{form.email}</strong>.
                </p>
                <button
                  type="button"
                  className="lf-reset-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Schedule Another Demo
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

                <div className="lf-field">
                  <label htmlFor="demo-date">Date</label>
                  <input
                    id="demo-date"
                    type="text"
                    placeholder="DD-MM-YYYY"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="lf-input"
                  />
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
                    By registering, you agree to LearnQoch&apos;s collection and
                    use of your personal data in line with the Privacy Statement.
                  </span>
                </label>

                <button type="submit" className="lf-submit-btn">
                  Schedule a Demo
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </main>
  )
}

export default ScheduleDemo
