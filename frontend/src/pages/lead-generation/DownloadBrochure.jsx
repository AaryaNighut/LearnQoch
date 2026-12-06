import { useState } from 'react'
import Container from '../../components/common/Container'
import './LeadForm.css'

const DESIGNATIONS = [
  'Principal',
  'Vice Principal',
  'Counsellor',
  'Vice Chancellor',
  'Director',
  'Coordinator',
  'Teacher',
  'Student',
  'Parent',
  'Others',
]

const SOLUTIONS = [
  'ERP for HEI',
  'ERP for K12',
  'LMS',
  'Coding & Robotics',
  'Skill Development',
  'NAAC, NBA & NIRF Accreditation Software',
  'Website Management',
  'Digital Marketing',
  'LearnQoch HEI',
  'LearnQoch K12',
]

function DownloadBrochure() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    designation: '',
    solution: '',
    institute: '',
    mobile: '',
    city: '',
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
          <div className="lf-brochure-info">
            <img
              src="/images/lead-lq-1.webp"
              alt="LearnQoch"
              className="lf-lq-badge"
            />
            <h1>Download your brochure</h1>
            <p className="lf-brochure-sub">
              Experience the smooth and hassle free process without installing any
              software
            </p>
            <p className="lf-brochure-get">From our brochure, you get:</p>
            <p className="lf-call-note">
              Questions? Call us at <strong>+91 84519 01079</strong>
            </p>
            <img
              src="/images/lead-download-icon.webp"
              alt="Download Brochure"
              className="lf-download-img"
            />
          </div>

          <div className="lf-card">
            <h2 className="lf-card-title">Download Brochure</h2>

            {submitted ? (
              <div className="lf-success-box">
                <h3>✓ Brochure Request Submitted</h3>
                <p>
                  Thank you, <strong>{form.firstName} {form.lastName}</strong>. Your
                  brochure request for <strong>{form.solution}</strong> (
                  {form.institute}, {form.city}) has been recorded.
                </p>
                <button
                  type="button"
                  className="lf-reset-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Request Another Brochure
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="lf-two-cols">
                  <div className="lf-field">
                    <input
                      type="text"
                      required
                      placeholder="First Name*"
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
                      placeholder="Last Name*"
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

                <div className="lf-two-cols">
                  <div className="lf-field">
                    <select
                      required
                      value={form.solution}
                      onChange={(e) =>
                        setForm({ ...form, solution: e.target.value })
                      }
                      className="lf-select"
                    >
                      <option value="">Select Solution</option>
                      {SOLUTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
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
                      type="text"
                      required
                      placeholder="City*"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      className="lf-input"
                    />
                  </div>
                </div>

                <div className="lf-field">
                  <label htmlFor="brochure-date">Date</label>
                  <input
                    id="brochure-date"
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
                  Download Brochure
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </main>
  )
}

export default DownloadBrochure
