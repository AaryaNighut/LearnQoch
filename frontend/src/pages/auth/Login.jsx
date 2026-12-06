import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [modalOpen, setModalOpen] = useState(false)
  const [loginMode, setLoginMode] = useState('ERP')
  const [role, setRole] = useState('ADMIN')
  const [showPassword, setShowPassword] = useState(false)
  const [submittedNotice, setSubmittedNotice] = useState(false)

  // Static Register / Activate Account modal state
  const [registerOpen, setRegisterOpen] = useState(false)
  const [regStep, setRegStep] = useState(1)
  const [regEmail, setRegEmail] = useState('')
  const [regTempPass, setRegTempPass] = useState('')
  const [showTempPass, setShowTempPass] = useState(false)
  const [regOtp, setRegOtp] = useState('')
  const [regNewPass, setRegNewPass] = useState('')
  const [regConfirmPass, setRegConfirmPass] = useState('')
  const [regError, setRegError] = useState('')

  const handleStaticSubmit = (e) => {
    e.preventDefault()
    setSubmittedNotice(true)
  }

  const openRegisterModal = () => {
    setRegStep(1)
    setRegEmail('')
    setRegTempPass('')
    setRegOtp('')
    setRegNewPass('')
    setRegConfirmPass('')
    setRegError('')
    setModalOpen(false)
    setRegisterOpen(true)
  }

  const handleRegStep1 = (e) => {
    e.preventDefault()
    setRegError('')
    setRegStep(2)
  }

  const handleRegStep2 = (e) => {
    e.preventDefault()
    if (regOtp.trim().length !== 6) {
      setRegError('Please enter the 6-digit verification code.')
      return
    }
    setRegError('')
    setRegStep(3)
  }

  const handleRegStep3 = (e) => {
    e.preventDefault()
    if (regNewPass.length < 6) {
      setRegError('Password must be at least 6 characters long.')
      return
    }
    if (regNewPass !== regConfirmPass) {
      setRegError('Passwords do not match.')
      return
    }
    setRegError('')
    setRegStep(4)
  }

  return (
    <div className="lq-login-page">
      {/* Top Navbar */}
      <nav className="lq-login-navbar">
        <Link to="/" className="lq-login-brand">
          <img
            src="/images/ai-lq-logo.png"
            alt="LQ Logo"
            className="lq-login-brand-logo"
          />
          <div>
            <div className="lq-login-brand-title">LearnQoch</div>
            <div className="lq-login-brand-tagline">Discover your best</div>
          </div>
        </Link>

        <div className="lq-login-nav-actions">
          <Link to="/" className="lq-login-blog-btn">
            Home
          </Link>
          <Link to="/blogs/" className="lq-login-blog-btn">
            Blogs
          </Link>
        </div>
      </nav>

      {/* Main Split Section */}
      <main className="lq-login-main">
        <div>
          <h1 className="lq-login-title">
            One Institute.
            <br />
            <span>One Integrated Software.</span>
          </h1>
          <p className="lq-login-desc">
            Empowering educational institutes to digitize all administration,
            academic, and accreditation tasks.
          </p>

          <div className="lq-login-cta-row">
            <button
              type="button"
              className="lq-login-primary-btn"
              onClick={() => {
                setSubmittedNotice(false)
                setModalOpen(true)
              }}
            >
              <span>User Login</span>
              <span>→</span>
            </button>

            <button
              type="button"
              className="lq-login-secondary-btn"
              style={{ cursor: 'pointer' }}
              onClick={openRegisterModal}
            >
              <span>✨ Register</span>
            </button>
          </div>
        </div>

        <div className="lq-login-visual">
          <div className="lq-login-mascot-wrap">
            <img
              src="/images/ai-robot-mascot.png"
              alt="LearnQoch Robot Mascot"
            />
          </div>

          <div className="lq-login-pillars">
            <span className="lq-login-pill">Accreditation</span>
            <span className="lq-login-pill">Academic</span>
            <span className="lq-login-pill">Administration</span>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="lq-login-footer">
        LearnQoch - Digital Campus Platform
      </footer>

      {/* Static Sign In Modal */}
      {modalOpen && (
        <div
          className="lq-login-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Sign In to LearnQoch"
        >
          <div className="lq-login-modal-card">
            <button
              type="button"
              className="lq-login-modal-close"
              aria-label="Close login modal"
              onClick={() => setModalOpen(false)}
            >
              ✕
            </button>

            <h2
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '4px',
              }}
            >
              Sign In to LearnQoch
            </h2>
            <p
              style={{
                fontSize: '13px',
                color: '#64748b',
                marginBottom: '18px',
              }}
            >
              Enter credentials to connect to your digital campus
            </p>

            <div className="lq-login-tabs">
              <button
                type="button"
                className={`lq-login-tab ${loginMode === 'ERP' ? 'is-active' : ''}`}
                onClick={() => {
                  setLoginMode('ERP')
                  setSubmittedNotice(false)
                }}
              >
                Campus ERP
              </button>
              <button
                type="button"
                className={`lq-login-tab ${loginMode === 'PRODUCT' ? 'is-active' : ''}`}
                onClick={() => {
                  setLoginMode('PRODUCT')
                  setSubmittedNotice(false)
                }}
              >
                Product Login
              </button>
            </div>

            {loginMode === 'ERP' ? (
              <div className="lq-login-roles">
                <button
                  type="button"
                  className={`lq-login-role-btn ${role === 'ADMIN' ? 'is-active' : ''}`}
                  onClick={() => setRole('ADMIN')}
                >
                  Admin / Staff
                </button>
                <button
                  type="button"
                  className={`lq-login-role-btn ${role === 'ST' ? 'is-active' : ''}`}
                  onClick={() => setRole('ST')}
                >
                  Faculty / Student
                </button>
                <button
                  type="button"
                  className={`lq-login-role-btn ${role === 'PARENT' ? 'is-active' : ''}`}
                  onClick={() => setRole('PARENT')}
                >
                  Parent
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  marginBottom: '16px',
                }}
              >
                <strong style={{ fontSize: '13px', color: '#1e3a8a' }}>
                  Admission CRM
                </strong>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#16a34a',
                    background: '#dcfce7',
                    padding: '2px 8px',
                    borderRadius: '10px',
                  }}
                >
                  Active
                </span>
              </div>
            )}

            <form className="lq-login-form" onSubmit={handleStaticSubmit}>
              <div>
                <label className="lq-login-label" htmlFor="lq-username">
                  {loginMode === 'PRODUCT'
                    ? 'Username or Registered Email'
                    : 'Username'}
                </label>
                <input
                  id="lq-username"
                  type="text"
                  className="lq-login-input"
                  placeholder={
                    loginMode === 'PRODUCT'
                      ? 'e.g. registrar@institution.edu or admin'
                      : 'e.g. username@institute'
                  }
                  required
                />
              </div>

              <div>
                <label className="lq-login-label" htmlFor="lq-password">
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="lq-password"
                    type={showPassword ? 'text' : 'password'}
                    className="lq-login-input"
                    placeholder="Enter your password"
                    style={{ paddingRight: '52px' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      fontSize: '12px',
                      color: '#2563eb',
                      cursor: 'pointer',
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {loginMode === 'PRODUCT' && (
                <div style={{ textAlign: 'left' }}>
                  <button
                    type="button"
                    onClick={openRegisterModal}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#2563eb',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    First time? Activate Account
                  </button>
                </div>
              )}

              {submittedNotice && (
                <p
                  style={{
                    margin: 0,
                    fontSize: '13px',
                    color: '#1d4ed8',
                    background: '#eff6ff',
                    padding: '8px 12px',
                    borderRadius: '8px',
                  }}
                >
                  Static frontend preview only (no backend authentication).
                </p>
              )}

              <button type="submit" className="lq-login-submit">
                {loginMode === 'PRODUCT'
                  ? 'Sign In to Admission CRM →'
                  : 'Sign In & Access Portal →'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Static Register / Activate Your Account Modal */}
      {registerOpen && (
        <div
          className="lq-login-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Activate Your Account"
        >
          <div className="lq-login-modal-card">
            <button
              type="button"
              className="lq-login-modal-close"
              aria-label="Close register modal"
              onClick={() => setRegisterOpen(false)}
            >
              ✕
            </button>

            <h2
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '6px',
              }}
            >
              {regStep === 1 && 'Activate Your Account'}
              {regStep === 2 && 'Email Verification'}
              {regStep === 3 && 'Create Permanent Password'}
              {regStep === 4 && 'Setup Complete!'}
            </h2>

            <p
              style={{
                fontSize: '13px',
                color: '#64748b',
                marginBottom: '18px',
                lineHeight: 1.5,
              }}
            >
              {regStep === 1 &&
                'Enter the registered username/email and temporary password from your plan activation email.'}
              {regStep === 2 &&
                `Enter the 6-digit verification code sent to ${regEmail || 'your email'}.`}
              {regStep === 3 &&
                'Choose a secure permanent password to finalize your administrator access.'}
              {regStep === 4 &&
                'Your permanent credentials are saved (static preview). You can now log into your institutional portal.'}
            </p>

            {/* Step Indicator (1 - 2 - 3) */}
            {regStep <= 3 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '18px',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                <span style={{ color: regStep >= 1 ? '#2563eb' : '#94a3b8' }}>
                  1. Credentials
                </span>
                <span style={{ color: regStep >= 2 ? '#2563eb' : '#94a3b8' }}>
                  2. Verify OTP
                </span>
                <span style={{ color: regStep >= 3 ? '#2563eb' : '#94a3b8' }}>
                  3. Set Password
                </span>
              </div>
            )}

            {regError && (
              <p
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '12px',
                  marginBottom: '14px',
                }}
              >
                {regError}
              </p>
            )}

            {regStep === 1 && (
              <form className="lq-login-form" onSubmit={handleRegStep1}>
                <div>
                  <label className="lq-login-label" htmlFor="reg-email">
                    Registered Username or Email *
                  </label>
                  <input
                    id="reg-email"
                    type="text"
                    className="lq-login-input"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.g. registrar@institution.edu or admin"
                    required
                  />
                </div>

                <div>
                  <label className="lq-login-label" htmlFor="reg-temp-pass">
                    Temporary Password *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="reg-temp-pass"
                      type={showTempPass ? 'text' : 'password'}
                      className="lq-login-input"
                      value={regTempPass}
                      onChange={(e) => setRegTempPass(e.target.value)}
                      placeholder="Enter temporary password from email"
                      style={{ paddingRight: '52px' }}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowTempPass((prev) => !prev)}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        fontSize: '12px',
                        color: '#2563eb',
                        cursor: 'pointer',
                      }}
                    >
                      {showTempPass ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    padding: '9px 12px',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    fontSize: '11px',
                    color: '#64748b',
                    lineHeight: 1.4,
                  }}
                >
                  Check the invoice email sent after your plan purchase for your
                  temporary login credentials.
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setRegisterOpen(false)}
                    style={{
                      flex: 1,
                      padding: '11px',
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                      color: '#64748b',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="lq-login-submit"
                    style={{ flex: 2 }}
                  >
                    Verify &amp; Send OTP →
                  </button>
                </div>
              </form>
            )}

            {regStep === 2 && (
              <form className="lq-login-form" onSubmit={handleRegStep2}>
                <div>
                  <label className="lq-login-label" htmlFor="reg-otp">
                    Enter 6-Digit Verification Code *
                  </label>
                  <input
                    id="reg-otp"
                    type="text"
                    maxLength={6}
                    className="lq-login-input"
                    value={regOtp}
                    onChange={(e) =>
                      setRegOtp(e.target.value.replace(/[^0-9]/g, ''))
                    }
                    placeholder="123456"
                    style={{
                      textAlign: 'center',
                      fontSize: '18px',
                      fontWeight: 700,
                      letterSpacing: '6px',
                    }}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setRegError('')
                      setRegStep(1)
                    }}
                    style={{
                      flex: 1,
                      padding: '11px',
                      borderRadius: '10px',
                      border: '1px solid #e2e8f0',
                      background: '#f8fafc',
                      color: '#64748b',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="lq-login-submit"
                    style={{ flex: 2 }}
                  >
                    Verify OTP →
                  </button>
                </div>
              </form>
            )}

            {regStep === 3 && (
              <form className="lq-login-form" onSubmit={handleRegStep3}>
                <div>
                  <label className="lq-login-label" htmlFor="reg-new-pass">
                    New Password *
                  </label>
                  <input
                    id="reg-new-pass"
                    type="password"
                    className="lq-login-input"
                    value={regNewPass}
                    onChange={(e) => setRegNewPass(e.target.value)}
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div>
                  <label className="lq-login-label" htmlFor="reg-confirm-pass">
                    Confirm New Password *
                  </label>
                  <input
                    id="reg-confirm-pass"
                    type="password"
                    className="lq-login-input"
                    value={regConfirmPass}
                    onChange={(e) => setRegConfirmPass(e.target.value)}
                    placeholder="Re-enter new password"
                    required
                  />
                </div>

                <button type="submit" className="lq-login-submit">
                  Set Password →
                </button>
              </form>
            )}

            {regStep === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  type="button"
                  className="lq-login-submit"
                  onClick={() => {
                    setRegisterOpen(false)
                    setModalOpen(true)
                  }}
                >
                  Go to Sign In →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Login
