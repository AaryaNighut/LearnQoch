import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import './AdmissionManagement.css'

const PLANS_DATA = {
  plan1: {
    name: 'Lead Starter',
    m: 0,
    isFree: true,
    badge: 'Free Starter 🎁',
    desc: '1 Counselor Login included',
    features:
      'Includes Dynamic Lead Form Builder, Shareable Direct Form Link, Live Enquiry Dashboard, Date & Channel Tracking, Excel Lead Export & Reports.',
  },
  plan2: {
    name: 'Lead Registration',
    m: 1999,
    origM: 3999,
    isFree: false,
    badge: 'Most Popular ⭐',
    desc: '2 Counselor Logins included',
    features:
      'Includes 2 Counselor Logins, Multi-Section Dynamic Registration Form, Student Document Uploads & Verification, Multiple Counter Payment Modes (Cash/NEFT/IMPS), Lifecycle Tracking & Printable PDF Admission Dossier.',
  },
  plan3: {
    name: 'Lead Enrollment',
    m: 4999,
    origM: 9999,
    isFree: false,
    badge: 'Complete Enrollment Suite',
    desc: '4 Counselor Logins included',
    features:
      'Includes 4 Counselor Logins, Multi-Criteria Scoring Engine, Category Quotas (General/OBC/SC/ST/EWS), Automated Admission Number (ADM-) Generator, Classroom Section Allotment, Official General Register (GR) & Direct Student Enrollment.',
  },
}

const ADDONS_CONFIG = [
  {
    key: 'razorpay',
    name: 'Online Payment Gateway (Razorpay)',
    summaryName: 'Online Payment Gateway (Razorpay Integration)',
    pill: 'Instant Student Fees 💳',
    desc: 'Enable students/parents to pay registration & admission fees directly online via UPI, NetBanking, Credit/Debit cards & wallets with instant automated receipts.',
    m: 999,
    type: 'qty',
    unit: 'gateway',
    qtyLabel: 'Gateways:',
    unitText: '/gateway/mo + GST',
  },
  {
    key: 'qr',
    name: 'Campus Walk-in Dynamic QR System',
    summaryName: 'Campus Walk-in Dynamic QR System',
    pill: 'Reception & Standees 🎯',
    desc: 'High-resolution printable QR codes for campus entry gates & reception standees. Directly opens student registration with auto source tracking.',
    m: 499,
    type: 'flat',
    unitText: '/month + 18% GST',
  },
  {
    key: 'whatsapp',
    name: 'Official WhatsApp Cloud API Automation',
    summaryName: 'Official WhatsApp Automation',
    pill: 'Meta Verified 📱',
    desc: 'Auto-send official WhatsApp greetings, digital brochures, fee receipts, and document reminders directly to parents via Meta Cloud API. (5 templates on Lead Registration, 10 on Lead Enrollment).',
    m: 1499,
    type: 'flat',
    unitText: '/month + 18% GST',
  },
  {
    key: 'email',
    name: 'Admission Email Marketing & Broadcasts',
    summaryName: 'Admission Email Marketing',
    pill: 'High Deliverability ✉️',
    desc: 'High-deliverability nurture emails, virtual tour invitations, and admission deadline alerts sent directly to parent inboxes. (3,000 emails & 3 templates on Lead Registration, 6,000 emails & 6 templates on Lead Enrollment).',
    m: 1299,
    type: 'flat',
    unitText: '/month + 18% GST',
  },
  {
    key: 'acp',
    name: 'Academic Channel Partner (ACP) Integration',
    summaryName: 'Academic Channel Partner (ACP)',
    pill: '1 Portal per Slot 🌐',
    desc: 'Real-time API sync from Shiksha, Collegedunia, KollegeApply, or Justdial into your CRM. Activate 1 portal per slot purchased.',
    m: 999,
    type: 'qty',
    unit: 'portal',
    qtyLabel: 'Portals:',
    unitText: '/portal/mo + GST',
  },
  {
    key: 'extraSeats',
    name: 'Additional Counselor / Staff Logins',
    summaryName: 'Extra Counselor Staff Logins',
    pill: 'Team Expansion 👥',
    desc: 'Expand your admission desk with individual staff follow-up dashboards, lead transfer permissions, and conversion reports.',
    m: 499,
    type: 'qty',
    unit: 'seat',
    qtyLabel: 'Seats:',
    unitText: '/seat/mo + GST',
  },
  {
    key: 'extraForms',
    name: 'Extra Dynamic Registration Form',
    summaryName: 'Extra Dynamic Registration Form',
    pill: 'Form Quota 📝',
    desc: 'Lead Registration includes 3 dynamic registration forms, Lead Enrollment includes 5 dynamic forms. Add extra custom multi-section forms with custom fields, document uploads & counter receipts.',
    m: 999,
    type: 'qty',
    unit: 'form',
    qtyLabel: 'Forms:',
    unitText: '/form/mo + GST',
  },
]

const RESTRICTED_ADDONS_FOR_FREE = ['razorpay', 'whatsapp', 'email', 'extraForms']

const INITIAL_ADDON_STATE = {
  razorpay: { active: false, qty: 1 },
  qr: { active: false, qty: 1 },
  whatsapp: { active: false, qty: 1 },
  email: { active: false, qty: 1 },
  acp: { active: false, qty: 1 },
  extraSeats: { active: false, qty: 1 },
  extraForms: { active: false, qty: 1 },
}

const COMPARISON_SECTIONS = [
  {
    category: '1. Counselors & Staff Seats',
    rows: [
      ['Included Counselor / Staff Logins', '1 Staff', '2 Staff', '4 Staff', 'Custom / Unlimited'],
      ['Additional Counselor Seat Add-on', '₹499 / seat / mo', '₹499 / seat / mo', '₹499 / seat / mo', 'Included / Custom'],
    ],
  },
  {
    category: '2. Lead Capture & Pipeline Management',
    rows: [
      ['Dynamic Lead Form Builder (Custom Enquiry Fields)', '✓', '✓', '✓', '✓'],
      ['Shareable Direct Form Link (WhatsApp / Social Media / Website)', '✓', '✓', '✓', '✓'],
      ['Campus Walk-in Dynamic QR System (Standees & Reception)', 'Add-on (₹499/mo)', 'Add-on (₹499/mo)', 'Add-on (₹499/mo)', '✓ Included'],
      ['Live Portal Enquiry Dashboard (Real-time Lead Feed)', '✓', '✓', '✓', '✓ (Personalized)'],
      ['Date-wise & Channel-wise Inquiry Tracking', '✓', '✓', '✓', '✓'],
      ['Custom Pipeline Stages & Status Tracking', '✓', '✓', '✓', '✓ (Multi-Campus)'],
      ['Excel Lead Export & Inquiry Reports (Downloadable)', '✓', '✓', '✓', '✓'],
    ],
  },
  {
    category: '3. Online Registration & Payment Collection',
    rows: [
      [
        'Custom Multi-Section Registration Form Builder (Letterhead, Academics, Declarations)',
        '—',
        '3 Forms (Extra @ ₹999/mo)',
        '5 Forms (Extra @ ₹999/mo)',
        '✓ (Customized)',
      ],
      ['Student Document Uploads & Verification (Photo, Signature, Marksheets, TC/LC, Caste)', '—', '✓', '✓', '✓'],
      [
        'Online Payment Gateway (Razorpay, Instant Deposit to College Bank Account)',
        '—',
        '+₹999 Add-on',
        '+₹999 Add-on',
        '✓ (Multi-Gateway)',
      ],
      ['Manual & Counter Fee Recording (Cash, Cheque, Bank NEFT / UTR Entry)', '—', '✓', '✓', '✓'],
      ['Application Lifecycle Tracking (Submitted, Under Review, Approved, Rejected)', '—', '✓', '✓', '✓'],
      ['Automated Email Payment Receipts & Transaction Audit Log', '—', '✓', '✓', '✓'],
      ['Download Printable Branded PDF Admission Application Form', '—', '✓', '✓', '✓'],
      ['Program & Class-wise Registration Excel Reports', '—', '✓', '✓', '✓'],
    ],
  },
  {
    category: '4. Merit List & Eligibility Selection',
    rows: [
      ['Multi-Criteria Eligibility Scoring Engine (10th, 12th, Degree, Entrance Exam, Sports, NCC)', '—', '—', '✓', '✓'],
      ['Caste & Category Quota Rules (General, OBC, SC, ST, EWS Cut-off Configuration)', '—', '—', '✓', '✓'],
      ['Automated Merit Generation & Selection Lifecycle (Eligible, Approved, Rejected, Ineligible)', '—', '—', '✓', '✓'],
      ['Merit List Excel & PDF Reports (Cut-off Score, Rank & Date Filters)', '—', '—', '✓', '✓'],
    ],
  },
  {
    category: '5. Enrollment & Student Master Database',
    rows: [
      ['1-Click Direct Migration from Merit to Enrollment', '—', '—', '✓', '✓'],
      ['Automated Admission Number Generator (ADM-2025-001)', '—', '—', '✓', '✓ (Multi-Campus)'],
      ['Classroom & Section Allotment (Division A/B/C/D)', '—', '—', '✓', '✓'],
      ['Student Master Database Sync (Creates Student Profile)', '—', '—', '✓', '✓'],
      ['Official Admission General Register Ledger', '—', '—', '✓', '✓'],
      ['Bulk Roll Number Allocation Engine', '—', '—', '✓', '✓'],
    ],
  },
  {
    category: 'Growth & Multi-Channel Communication (Modular Add-ons)',
    rows: [
      ['WhatsApp Cloud API Official Automation (Meta Approved)', '—', '+₹1,499 (5 Templates)', '+₹1,499 (10 Templates)', '✓ Included (Unlimited)'],
      ['Admission Email Marketing Broadcasts & Templates', '—', '+₹1,299 (3k Emails · 3 Templates)', '+₹1,299 (6k Emails · 6 Templates)', '✓ Included (Unlimited)'],
      [
        'Academic Channel Partner (ACP) Portals Sync (Collegedunia, Shiksha, KollegeApply, Justdial)',
        '—',
        '+₹999/mo per portal',
        '+₹999/mo per portal',
        '✓ Included (All 4 Portals)',
      ],
    ],
  },
  {
    category: '6. Enterprise Customization & Infrastructure',
    rows: [
      ['Personalized Admission Dashboard (Multi-campus KPIs & analytics)', '—', '—', '—', '✓ Personalized'],
      ['Personalized Integrations (WhatsApp, Email, SMS, Payment Gateways & Social Channels)', '—', '—', '—', '✓ Included'],
      ['Personalized Customization (Custom workflows, forms & role hierarchies)', '—', '—', '—', '✓ Personalized'],
      ['Dedicated Infrastructure (High-availability isolated cloud & SLA)', '—', '—', '—', '✓ Dedicated'],
      ['Smooth Bi-directional Integration with College ERP (API Sync)', '—', '—', '—', '✓ Full Sync'],
      ['Dedicated Account Manager & 24/7 Priority Support Desk', 'Standard', 'Standard', 'Priority', 'Dedicated Manager 👑'],
    ],
  },
]

const formatINR = (num) => num.toLocaleString('en-IN')

function AdmissionManagement() {
  const [view, setView] = useState('plans')
  const [isYearly, setIsYearly] = useState(false)
  const [billingDuration, setBillingDuration] = useState(1)
  const [selectedPlanKey, setSelectedPlanKey] = useState('plan2')
  const [addons, setAddons] = useState(INITIAL_ADDON_STATE)
  const [autoPay, setAutoPay] = useState(true)

  // Static modal states
  const [activeModal, setActiveModal] = useState(null) // 'billing' | 'success' | 'enterprise' | null
  const [gstin, setGstin] = useState('')
  const [gstMsg, setGstMsg] = useState('')
  const [instName, setInstName] = useState('')
  const [contactPerson, setContactPerson] = useState('')
  const [designation, setDesignation] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [emailOtpSent, setEmailOtpSent] = useState(false)
  const [emailOtpCode, setEmailOtpCode] = useState('')
  const [emailVerified, setEmailVerified] = useState(false)
  const [emailStatusMsg, setEmailStatusMsg] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')
  const [enterpriseSent, setEnterpriseSent] = useState(false)

  const openCheckoutForPlan = (planKey) => {
    if (planKey === 'plan4') {
      setEnterpriseSent(false)
      setActiveModal('enterprise')
      return
    }
    setSelectedPlanKey(planKey)
    setBillingDuration(isYearly ? 12 : 1)
    if (planKey === 'plan1') {
      setAddons((prev) => {
        const next = { ...prev }
        RESTRICTED_ADDONS_FOR_FREE.forEach((k) => {
          next[k] = { ...next[k], active: false }
        })
        return next
      })
    }
    setView('checkout')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToComparison = (e) => {
    e.preventDefault()
    if (view !== 'plans') {
      setView('plans')
    }
    setTimeout(() => {
      document.getElementById('table-comparison')?.scrollIntoView({ behavior: 'smooth' })
    }, 30)
  }

  const toggleAddon = (key) => {
    if (selectedPlanKey === 'plan1' && RESTRICTED_ADDONS_FOR_FREE.includes(key)) {
      return
    }
    setAddons((prev) => ({
      ...prev,
      [key]: { ...prev[key], active: !prev[key].active },
    }))
  }

  const changeAddonQty = (key, delta) => {
    setAddons((prev) => ({
      ...prev,
      [key]: { ...prev[key], qty: Math.max(1, prev[key].qty + delta) },
    }))
  }

  const regPrice = isYearly ? '₹1,799' : '₹1,999'
  const regNote = isYearly
    ? '₹21,589/yr (+ 18% GST) · 10% Discount!'
    : 'Billed monthly · + 18% GST'
  const enrollPrice = isYearly ? '₹4,499' : '₹4,999'
  const enrollNote = isYearly
    ? '₹53,989/yr (+ 18% GST) · 10% Discount!'
    : 'Billed monthly · + 18% GST'

  // Stage 2 financial calculations
  const plan = PLANS_DATA[selectedPlanKey] || PLANS_DATA.plan2
  const planMonthly = plan.m || 0
  const planCost = plan.isFree
    ? 0
    : billingDuration === 12
      ? Math.round(planMonthly * 12 * 0.9)
      : planMonthly * billingDuration
  const planOrigVal = planMonthly * billingDuration

  const activeAddonsList = ADDONS_CONFIG.filter((cfg) => addons[cfg.key]?.active).map((cfg) => {
    const qty = cfg.type === 'qty' ? addons[cfg.key].qty : 1
    const monthlyCost = cfg.m * qty
    const totalCost =
      billingDuration === 12 ? Math.round(monthlyCost * 12 * 0.9) : monthlyCost * billingDuration
    return { ...cfg, qty, monthlyCost, totalCost }
  })

  const addonsTotal = activeAddonsList.reduce((acc, item) => acc + item.totalCost, 0)
  const subtotal = planCost + addonsTotal
  const gst = Math.round(subtotal * 0.18)
  const grandTotal = subtotal + gst
  const effectivePerMonth = Math.round(grandTotal / billingDuration)

  const handleDurationChange = (months) => {
    setBillingDuration(months)
    setIsYearly(months === 12)
  }

  const handleStaticGstVerify = () => {
    if (gstin.trim().length < 10) {
      setGstMsg('Please enter a valid 15-character GSTIN to auto-fill.')
      return
    }
    setGstMsg('✓ GSTIN format verified (static preview).')
    if (!instName) setInstName('LearnQoch Partner Institution')
    if (!city) setCity('Pune')
    if (!pincode) setPincode('411004')
  }

  const handleStaticSendOtp = () => {
    if (!email.includes('@')) {
      setEmailStatusMsg('Please enter a valid official institutional email address.')
      return
    }
    setEmailOtpSent(true)
    setEmailStatusMsg(`✓ Static preview: Enter any 6-digit code for ${email}.`)
  }

  const handleStaticVerifyOtp = () => {
    if (emailOtpCode.trim().length < 6) {
      setEmailStatusMsg('Please enter a 6-digit code.')
      return
    }
    setEmailVerified(true)
    setEmailOtpSent(false)
    setEmailStatusMsg(`✓ Official email verified: ${email}`)
  }

  const handleProceedToPayment = (e) => {
    e.preventDefault()
    setActiveModal('success')
  }

  const handleResetToPlans = () => {
    setActiveModal(null)
    setView('plans')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="adm-page">
      <Container>
        {/* Top Institutional Navbar (No Global Nav or Footer) */}
        <header className="adm-topbar">
          <Link to="/" className="adm-brand-logo" aria-label="LearnQoch Home">
            <img src="/images/learnqoch-logo.png" alt="LearnQoch" />
          </Link>

          {view === 'plans' && (
            <a
              href="#table-comparison"
              onClick={scrollToComparison}
              className="adm-top-features-link"
            >
              <span>Get 25+ Features</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          )}
        </header>

        {view === 'plans' ? (
          <>
            {/* VIEW 1: PLANS OVERVIEW */}
            <section className="adm-hero">
              <img
                src="/images/admission-achieve-100.png"
                alt="Achieve 100% Admission Target"
                className="adm-hero-img"
              />
              <h1>Experience LearnQoch Admission CRM</h1>
              <p className="adm-hero-sub">
                A smarter way to achieve your institute’s admission target.
              </p>

              <div className="adm-billing-toggle">
                <span
                  className={`adm-billing-label ${!isYearly ? 'is-active' : ''}`}
                  onClick={() => setIsYearly(false)}
                >
                  Monthly Billing
                </span>
                <button
                  type="button"
                  className="adm-switch"
                  aria-label="Toggle Billing Frequency"
                  aria-pressed={isYearly}
                  onClick={() => setIsYearly((prev) => !prev)}
                >
                  <span className={`adm-switch-dot ${isYearly ? 'is-yearly' : ''}`} />
                </button>
                <span
                  className={`adm-billing-label ${isYearly ? 'is-active' : ''}`}
                  onClick={() => setIsYearly(true)}
                >
                  Annual Billing
                  <span className="adm-discount-pill">🎉 10% Discount</span>
                </span>
              </div>

              <p className="adm-select-note">
                🔒 Select following billing plan as per your need
              </p>

              <div className="adm-highlights-row">
                <span>🏛️ For Schools, Colleges &amp; Universities</span>
                <span aria-hidden="true">•</span>
                <span>⚡ 100% Digitization of the Admission Process</span>
                <span aria-hidden="true">•</span>
                <span>🎧 24/7 Dedicated Support</span>
              </div>
            </section>

            {/* 4 Core Plan Cards */}
            <section className="adm-plans-grid" aria-label="Admission CRM Plans">
              <article className="adm-plan-card">
                <div>
                  <div className="adm-card-head">
                    <h3>Lead Starter</h3>
                    <span className="adm-free-badge">Free Forever 🎁</span>
                  </div>
                  <p className="adm-card-desc">
                    Get all your leads on dashboard. Best for growing institutes.
                  </p>

                  <div className="adm-price-block">
                    <div className="adm-price-orig">
                      <span className="adm-strike">₹1,999</span>
                      <span className="adm-free-pill">100% Free</span>
                    </div>
                    <div className="adm-price-main">
                      <span className="adm-price-num adm-price-num--free">Free</span>
                      <span className="adm-price-unit">/forever</span>
                    </div>
                    <div className="adm-billed-note adm-billed-note--free">
                      100% Free Forever &middot; ₹0 Fee
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCheckoutForPlan('plan1')}
                    className="adm-plan-btn adm-plan-btn--outline"
                  >
                    <span>Start Free Starter</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <div className="adm-features-list">
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>Dynamic Lead Form Builder</strong>
                        <span className="adm-subnote">(Custom fields)</span>
                      </span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>Shareable Public Form Link</strong>
                        <span className="adm-subnote">(WhatsApp / Web)</span>
                      </span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Live Portal Enquiry Dashboard</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Date-wise &amp; Channel-wise Tracking</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Excel Lead Export &amp; Analytics Report</strong></span>
                    </div>
                  </div>
                </div>

                <div className="adm-card-footer">
                  <a href="#table-comparison" onClick={scrollToComparison}>
                    <span>Get 25+ features</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>

              <article className="adm-plan-card adm-plan-card--popular">
                <div className="adm-popular-tag">★ Most Popular ★</div>

                <div>
                  <div className="adm-card-head">
                    <h3>Lead Registration</h3>
                  </div>
                  <p className="adm-card-desc">
                    Get online registration form &amp; offline/counter fee tracking.
                  </p>

                  <div className="adm-price-block">
                    <div className="adm-price-orig">
                      <span className="adm-strike">₹3,999</span>
                      <span>+ 18% GST</span>
                    </div>
                    <div className="adm-price-main">
                      <span className="adm-price-num adm-price-num--popular">
                        {regPrice}
                      </span>
                      <span className="adm-price-unit">/month</span>
                    </div>
                    <div className="adm-billed-note adm-billed-note--popular">
                      {regNote}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCheckoutForPlan('plan2')}
                    className="adm-plan-btn adm-plan-btn--blue"
                  >
                    <span>Choose Lead Registration</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <div className="adm-features-list">
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>All Lead Starter features</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>2 Counselor Logins</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>3 Dynamic Registration Forms</strong>
                        <span className="adm-subnote">Extra dynamic form @ ₹999/mo each</span>
                      </span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Document Upload &amp; Verification</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Multiple payment mode (Cash, NEFT, IMPS)</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Application Lifecycle Tracking &amp; PDF Receipts</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>Growth Add-ons:</strong> WhatsApp (5 Templates), Email (3k Emails), ACP
                      </span>
                    </div>
                  </div>
                </div>

                <div className="adm-card-footer">
                  <a href="#table-comparison" onClick={scrollToComparison}>
                    <span>Get 25+ features</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>

              <article className="adm-plan-card">
                <div>
                  <div className="adm-card-head">
                    <h3>Lead Enrollment</h3>
                  </div>
                  <p className="adm-card-desc">Manage CAP rounds &amp; merit list.</p>

                  <div className="adm-price-block">
                    <div className="adm-price-orig">
                      <span className="adm-strike">₹9,999</span>
                      <span>+ 18% GST</span>
                    </div>
                    <div className="adm-price-main">
                      <span className="adm-price-num">{enrollPrice}</span>
                      <span className="adm-price-unit">/month</span>
                    </div>
                    <div className="adm-billed-note">{enrollNote}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCheckoutForPlan('plan3')}
                    className="adm-plan-btn adm-plan-btn--blue"
                  >
                    <span>Choose Lead Enrollment</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <div className="adm-features-list">
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>All Lead Registration features</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>4 Counselor Logins</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>5 Dynamic Registration Forms</strong>
                        <span className="adm-subnote">Extra dynamic form @ ₹999/mo each</span>
                      </span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Multi-Criteria Scoring Engine &amp; Category Quotas</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Automated Admission Number Generator (ADM-)</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Classroom Section Allotment &amp; Student Roll Numbers</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Official General Register (GR) &amp; Enrollment Dossier</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>Growth Add-ons:</strong> WhatsApp (10 Templates), Email (6k Emails), ACP
                      </span>
                    </div>
                  </div>
                </div>

                <div className="adm-card-footer">
                  <a href="#table-comparison" onClick={scrollToComparison}>
                    <span>Get 25+ features</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>

              <article className="adm-plan-card">
                <div>
                  <div className="adm-card-head">
                    <h3>Enterprise</h3>
                  </div>
                  <p className="adm-card-desc">
                    For large &amp; multi-campus seeking power, flexibility &amp; governance to
                    orchestrate a data-driven student lead journey to achieve 100% admission
                    targets.
                  </p>

                  <div className="adm-enterprise-box">
                    <strong>Customize &amp; Personalized</strong>
                    <span>Admission CRM</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCheckoutForPlan('plan4')}
                    className="adm-plan-btn adm-plan-btn--outline"
                  >
                    <span>Talk to Sales Team</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <div className="adm-features-list">
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Personalized Admission Dashboard</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>
                          Personalized service to integrate WhatsApp, Email, SMS, Payment
                          Gateways &amp; social media channels
                        </strong>
                      </span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Personalized Customization</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Dedicated Infrastructure</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span><strong>Smooth integration with ERP</strong></span>
                    </div>
                    <div className="adm-feature-row">
                      <span className="adm-check">✓</span>
                      <span>
                        <strong>Growth Suite Included:</strong> Unlimited WhatsApp, Email Broadcasts
                        &amp; All 4 ACP Portals
                      </span>
                    </div>
                  </div>
                </div>

                <div className="adm-card-footer">
                  <a href="#table-comparison" onClick={scrollToComparison}>
                    <span>Get 25+ features</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            </section>

            {/* Feature Comparison Table Section */}
            <section id="table-comparison" className="adm-table-section">
              <div className="adm-table-header">
                <h2>Feature Comparison by Category</h2>
                <p>Side-by-side technical breakdown across all 4 institutional packages</p>
              </div>

              <div className="adm-swipe-tip">
                <span>👉 Swipe left / right to compare plans</span>
                <span>4 Plans ⇄</span>
              </div>

              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>
                        <div className="adm-th-title">Feature Breakdown</div>
                        <div className="adm-th-sub">
                          30+ Institutional Specs Across 6 Categories
                        </div>
                      </th>
                      <th>
                        <div className="adm-th-title">Lead Starter</div>
                        <div className="adm-th-price">
                          Free <span>/forever</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openCheckoutForPlan('plan1')}
                          className="adm-th-btn"
                        >
                          Start Free &rarr;
                        </button>
                      </th>
                      <th className="adm-th-popular">
                        <div className="adm-th-badge adm-th-badge--popular">Popular ⭐</div>
                        <div className="adm-th-title">Lead Registration</div>
                        <div className="adm-th-price">
                          {regPrice}
                          <span>/mo</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openCheckoutForPlan('plan2')}
                          className="adm-th-btn"
                        >
                          Select Plan &rarr;
                        </button>
                      </th>
                      <th>
                        <div className="adm-th-title">Lead Enrollment</div>
                        <div className="adm-th-price">
                          {enrollPrice}
                          <span>/mo</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openCheckoutForPlan('plan3')}
                          className="adm-th-btn"
                        >
                          Select Plan &rarr;
                        </button>
                      </th>
                      <th>
                        <div className="adm-th-badge adm-th-badge--enterprise">
                          Multi-Campus 🏢
                        </div>
                        <div className="adm-th-title">Enterprise</div>
                        <div className="adm-th-price">Custom</div>
                        <button
                          type="button"
                          onClick={() => openCheckoutForPlan('plan4')}
                          className="adm-th-btn"
                        >
                          Talk to Sales &rarr;
                        </button>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {COMPARISON_SECTIONS.map((section) => (
                      <SectionRows key={section.category} section={section} />
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        ) : (
          /* VIEW 2: POST-SELECTION CHECKOUT & ADD-ONS */
          <section>
            <div className="adm-checkout-head">
              <div>
                <h2>Institutional Order Setup</h2>
                <p>Configure your admission add-ons and proceed to institutional checkout</p>
              </div>
              <div className="adm-breadcrumb">
                <button
                  type="button"
                  onClick={() => setView('plans')}
                  className="adm-upgrade-btn"
                >
                  <span>&uarr;</span>
                  <span>Upgrade Plan</span>
                </button>
                <span>/</span>
                <span>Step 2: Add-ons &amp; Review</span>
              </div>
            </div>

            <div className="adm-base-banner">
              <div>
                <div className="adm-base-pill">✓ Base Plan Configured</div>
                <h3>
                  <span>{plan.name}</span>
                  <span className="adm-base-tag">{plan.badge}</span>
                </h3>
                <p>{plan.features}</p>
              </div>
              <div className="adm-base-right">
                <div className="adm-base-unit">Base Investment</div>
                <div className="adm-base-price">
                  {plan.isFree ? 'Free' : `₹${formatINR(planCost)}`}
                </div>
                <div className="adm-base-unit">
                  {plan.isFree
                    ? '/forever (100% Free Starter)'
                    : billingDuration === 12
                      ? '/ 12 months + 18% GST (10% Annual Discount Applied)'
                      : `/ ${billingDuration} ${billingDuration === 1 ? 'month' : 'months'} + 18% GST`}
                </div>
                <button
                  type="button"
                  onClick={() => setView('plans')}
                  className="adm-upgrade-btn"
                >
                  <span>&uarr;</span>
                  <span>Upgrade Plan</span>
                </button>
              </div>
            </div>

            <div className="adm-checkout-cols">
              <div>
                <div className="adm-addons-header">
                  <div>
                    <h3>Recommended Add-on Modules</h3>
                    <p>Select modular tools tailored to your admission operations</p>
                  </div>
                  <span className="adm-module-badge">6 Modules</span>
                </div>

                <div className="adm-addons-list">
                  {ADDONS_CONFIG.map((cfg) => {
                    const state = addons[cfg.key]
                    const isDisabled =
                      selectedPlanKey === 'plan1' && RESTRICTED_ADDONS_FOR_FREE.includes(cfg.key)
                    return (
                      <div
                        key={cfg.key}
                        className={`adm-addon-card ${state.active ? 'is-active' : ''} ${isDisabled ? 'is-disabled' : ''}`}
                        onClick={() => toggleAddon(cfg.key)}
                      >
                        <div className="adm-addon-left">
                          <span className={`adm-chk-box ${state.active ? 'is-checked' : ''}`}>
                            ✓
                          </span>
                          <div>
                            <div className="adm-addon-title">
                              <h4>{cfg.name}</h4>
                              <span className="adm-addon-pill">{cfg.pill}</span>
                            </div>
                            <p className="adm-addon-desc">
                              {cfg.desc}
                              {isDisabled && ' (Requires Lead Registration or Lead Enrollment)'}
                            </p>
                          </div>
                        </div>

                        <div className="adm-addon-right">
                          <div className="adm-addon-price">₹{formatINR(cfg.m)}</div>
                          <div className="adm-addon-unit">{cfg.unitText}</div>
                          {cfg.type === 'qty' && (
                            <div
                              className="adm-qty-row"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span>{cfg.qtyLabel}</span>
                              <button
                                type="button"
                                onClick={() => changeAddonQty(cfg.key, -1)}
                              >
                                -
                              </button>
                              <span>{state.qty}</span>
                              <button
                                type="button"
                                onClick={() => changeAddonQty(cfg.key, 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <aside className="adm-summary-card">
                <div className="adm-summary-top">
                  <div>
                    <h3>Order Summary</h3>
                    <p>Institutional Checkout Summary</p>
                  </div>
                  <span className="adm-quote-badge">
                    {billingDuration === 12
                      ? '12 Months (10% Discount 🎉)'
                      : billingDuration === 6
                        ? '6 Months (Semester)'
                        : billingDuration === 3
                          ? '3 Months (Peak Season)'
                          : '1 Month (Pilot)'}
                  </span>
                </div>

                <div>
                  <div className="adm-line-row">
                    <span>Subscription Duration:</span>
                    <strong>
                      {billingDuration === 12
                        ? '🎉 10% Annual Discount'
                        : billingDuration === 6
                          ? 'Semester License'
                          : billingDuration === 3
                            ? '⚡ Admission Rush Pack'
                            : 'Monthly On-Demand'}
                    </strong>
                  </div>

                  <div className="adm-dur-grid">
                    {[
                      [1, '1 Mo', 'Monthly'],
                      [3, '3 Mos', '⚡ Rush'],
                      [6, '6 Mos', 'Semester'],
                      [12, '12 Mos', '10% Off'],
                    ].map(([dur, label, sub]) => (
                      <button
                        key={dur}
                        type="button"
                        onClick={() => handleDurationChange(dur)}
                        className={`adm-dur-btn ${billingDuration === dur ? 'is-active' : ''}`}
                      >
                        {label}
                        <span>{sub}</span>
                      </button>
                    ))}
                  </div>

                  <div className="adm-tenure-banner">
                    {billingDuration === 12
                      ? '🎉 Annual Discount Applied: 10% Flat Discount applied on 12-month institutional license.'
                      : billingDuration === 6
                        ? '🗓️ 6 Months Semester Coverage: Complete single-semester admission cycle license with full counselor access.'
                        : billingDuration === 3
                          ? '⚡ Admission Rush Quarter Pack (May, June & July): Tailored for peak intake rush.'
                          : '🗓️ Monthly Rolling: 30-day on-demand access. Switch to 12 months anytime to unlock 10% Discount.'}
                  </div>
                </div>

                <div className="adm-summary-lines">
                  <div className="adm-line-row">
                    <div>
                      <strong>{plan.name}</strong>
                      <div className="adm-subnote">{plan.desc}</div>
                      <div className="adm-subnote">
                        {plan.isFree
                          ? 'Free Starter License · ₹0'
                          : `₹${formatINR(planMonthly)}/mo × ${billingDuration} ${billingDuration === 1 ? 'month' : 'months'}${billingDuration === 12 ? ' (10% Off)' : ''}`}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong>{plan.isFree ? '₹0 (Free)' : `₹${formatINR(planCost)}`}</strong>
                      {billingDuration === 12 && !plan.isFree && (
                        <div className="adm-subnote adm-strike">
                          ₹{formatINR(planOrigVal)}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="adm-subnote" style={{ marginTop: 10, marginBottom: 6 }}>
                    <strong>Selected Add-ons</strong>
                  </div>
                  {activeAddonsList.length === 0 ? (
                    <div className="adm-subnote">No add-ons selected yet</div>
                  ) : (
                    activeAddonsList.map((a) => (
                      <div key={a.key} className="adm-line-row">
                        <span>
                          + {a.summaryName}
                          {a.type === 'qty' ? ` (${a.qty} ${a.unit}${a.qty > 1 ? 's' : ''})` : ''}
                        </span>
                        <strong>₹{formatINR(a.totalCost)}</strong>
                      </div>
                    ))
                  )}
                </div>

                <div className="adm-total-box">
                  <div className="adm-line-row">
                    <span>Subtotal (Net Amount):</span>
                    <strong>₹{formatINR(subtotal)}</strong>
                  </div>
                  <div className="adm-line-row">
                    <span>Applicable GST (18%):</span>
                    <strong>₹{formatINR(gst)}</strong>
                  </div>
                  <div className="adm-line-row" style={{ marginTop: 8 }}>
                    <div>
                      <strong>Total Payable</strong>
                      <div className="adm-subnote">Incl. 18% GST (ITC claimable)</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="adm-total-amt">₹{formatINR(grandTotal)}</div>
                      <div className="adm-subnote">
                        {plan.isFree && addonsTotal === 0
                          ? '100% Free Forever'
                          : `Effective ₹${formatINR(effectivePerMonth)} / month`}
                      </div>
                    </div>
                  </div>
                </div>

                {!(plan.isFree && addonsTotal === 0) && (
                  <div className="adm-autopay-box">
                    <div>
                      <strong>⚡ Enable AutoPay (Recurring Mandate)</strong>
                      <div className="adm-subnote">
                        Auto-renews every cycle via UPI / Card e-Mandate. Zero service interruption,
                        cancel anytime.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={autoPay}
                      onChange={(e) => setAutoPay(e.target.checked)}
                      aria-label="Enable AutoPay"
                    />
                  </div>
                )}

                <div className="adm-roi-box">
                  💡 <strong>Trustee ROI:</strong> Converting just 1 extra student enrollment recovers
                  100% of this software investment.
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal('billing')}
                  className="adm-plan-btn adm-plan-btn--blue"
                  style={{ marginBottom: 0 }}
                >
                  <span>Proceed to Checkout</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </aside>
            </div>
          </section>
        )}

        {/* Modal 1: Billing & Institution Details (Static) */}
        {activeModal === 'billing' && (
          <div className="adm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="adm-modal-panel">
              <div className="adm-modal-head">
                <div>
                  <h3>Billing &amp; Institution Details</h3>
                  <p>Enter institution details to proceed with subscription &amp; payment</p>
                </div>
                <button
                  type="button"
                  className="adm-close-btn"
                  onClick={() => setActiveModal(null)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleProceedToPayment}>
                <div className="adm-form-group">
                  <label>Institution GSTIN (Optional · Auto-fills campus details)</label>
                  <div className="adm-inline-row">
                    <input
                      type="text"
                      maxLength={15}
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                      placeholder="e.g. 27AACCW7283L1ZO"
                    />
                    <button
                      type="button"
                      onClick={handleStaticGstVerify}
                      className="adm-inline-btn"
                    >
                      ⚡ Verify &amp; Auto-Fill
                    </button>
                  </div>
                  {gstMsg && <div className="adm-status-note">{gstMsg}</div>}
                </div>

                <div className="adm-form-group">
                  <label>School / College / Institution Name *</label>
                  <input
                    type="text"
                    required
                    value={instName}
                    onChange={(e) => setInstName(e.target.value)}
                    placeholder="e.g. Western College of Commerce & Science"
                  />
                </div>

                <div className="adm-two-inputs">
                  <div className="adm-form-group">
                    <label>Contact Person Name *</label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Dr. R. K. Sharma"
                    />
                  </div>
                  <div className="adm-form-group">
                    <label>Designation *</label>
                    <input
                      type="text"
                      required
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="Principal / Trustee / Head"
                    />
                  </div>
                </div>

                <div className="adm-form-group">
                  <label>Official Mobile No. *</label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="9876543210"
                  />
                </div>

                <div className="adm-form-group">
                  <label>
                    Email ID * (Required for license &amp; invoice){' '}
                    {emailVerified && <span style={{ color: '#059669' }}>✓ Verified</span>}
                  </label>
                  <div className="adm-inline-row">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        setEmailVerified(false)
                      }}
                      placeholder="admissions@college.edu or principal@school.org"
                    />
                    <button
                      type="button"
                      onClick={handleStaticSendOtp}
                      className="adm-inline-btn"
                    >
                      ⚡ Verify Email
                    </button>
                  </div>
                  {emailStatusMsg && <div className="adm-status-note">{emailStatusMsg}</div>}
                  {emailOtpSent && (
                    <div className="adm-inline-row" style={{ marginTop: 8 }}>
                      <input
                        type="text"
                        maxLength={6}
                        value={emailOtpCode}
                        onChange={(e) => setEmailOtpCode(e.target.value)}
                        placeholder="• • • • • •"
                      />
                      <button
                        type="button"
                        onClick={handleStaticVerifyOtp}
                        className="adm-inline-btn"
                      >
                        Confirm OTP ✓
                      </button>
                    </div>
                  )}
                </div>

                <div className="adm-form-group">
                  <label>Campus Address (Street / Area / Landmark) *</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. S. B. Road, Shivajinagar"
                  />
                </div>

                <div className="adm-two-inputs">
                  <div className="adm-form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Pune"
                    />
                  </div>
                  <div className="adm-form-group">
                    <label>Pincode *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="e.g. 411004"
                    />
                  </div>
                </div>

                <div className="adm-modal-actions">
                  <button
                    type="button"
                    className="adm-btn-secondary"
                    onClick={() => setActiveModal(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="adm-inline-btn">
                    Proceed to Payment &rarr;
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal 2: Order Confirmed (Static Preview) */}
        {activeModal === 'success' && (
          <div className="adm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="adm-modal-panel">
              <div className="adm-modal-head">
                <div>
                  <h3>✓ Order Confirmed!</h3>
                  <p>Your subscription has been placed successfully.</p>
                </div>
                <button
                  type="button"
                  className="adm-close-btn"
                  onClick={handleResetToPlans}
                >
                  ✕
                </button>
              </div>

              <div className="adm-success-box">
                <div className="adm-success-row">
                  <span>Order No:</span>
                  <strong>LQ-ADM-2026-001</strong>
                </div>
                <div className="adm-success-row">
                  <span>Payment ID:</span>
                  <strong>{plan.isFree && addonsTotal === 0 ? 'FREE-PLAN' : 'STATIC-PREVIEW'}</strong>
                </div>
                <div className="adm-success-row">
                  <span>Institution:</span>
                  <strong>{instName || 'Partner Institution'}</strong>
                </div>
                <div className="adm-success-row">
                  <span>Plan:</span>
                  <strong>{plan.name}</strong>
                </div>
                <div className="adm-success-row">
                  <span>Status:</span>
                  <strong style={{ color: '#059669' }}>✓ Active</strong>
                </div>
              </div>

              <p className="adm-subnote" style={{ marginBottom: 14 }}>
                ℹ️ Official Tax Invoice with complete GST breakdown is sent to your registered email
                in the live workflow. Please register your campus workspace on{' '}
                <Link to="/login/">ai.learnqoch.com</Link> to complete onboarding.
              </p>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={handleResetToPlans}
                >
                  Back to Admission Plans
                </button>
                <Link to="/login/" className="adm-inline-btn" style={{ textDecoration: 'none' }}>
                  Register on ai.learnqoch.com &rarr;
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Modal 3: Enterprise Custom Proposal */}
        {activeModal === 'enterprise' && (
          <div className="adm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="adm-modal-panel">
              <div className="adm-modal-head">
                <div>
                  <h3>🏢 Enterprise Custom Proposal</h3>
                  <p>LearnQoch Enterprise Institutional Sales Team</p>
                </div>
                <button
                  type="button"
                  className="adm-close-btn"
                  onClick={() => setActiveModal(null)}
                >
                  ✕
                </button>
              </div>

              <div className="adm-tenure-banner">
                <strong>Custom Multi-Campus Pricing:</strong> Complete Suite is designed for large
                university campuses, multi-branch groups &amp; autonomous institutes.
              </div>

              {!enterpriseSent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setEnterpriseSent(true)
                  }}
                >
                  <div className="adm-form-group">
                    <label>Institution / University Group Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. St. Xavier's Group of Institutions"
                    />
                  </div>
                  <div className="adm-two-inputs">
                    <div className="adm-form-group">
                      <label>Contact Person Name *</label>
                      <input type="text" required placeholder="e.g. Dr. Rajesh Sharma" />
                    </div>
                    <div className="adm-form-group">
                      <label>Official Designation *</label>
                      <input type="text" required placeholder="e.g. Registrar / Principal" />
                    </div>
                  </div>
                  <div className="adm-two-inputs">
                    <div className="adm-form-group">
                      <label>Mobile / WhatsApp *</label>
                      <input type="tel" required placeholder="e.g. 9820012345" />
                    </div>
                    <div className="adm-form-group">
                      <label>Official Email *</label>
                      <input type="email" required placeholder="registrar@institution.edu.in" />
                    </div>
                  </div>
                  <div className="adm-two-inputs">
                    <div className="adm-form-group">
                      <label>Estimated Annual Intake</label>
                      <select defaultValue="500-1500">
                        <option value="500-1500">500 – 1,500 Students</option>
                        <option value="1500-5000">1,500 – 5,000 Students</option>
                        <option value="5000+">5,000+ Students (Group / Multi-Campus)</option>
                      </select>
                    </div>
                    <div className="adm-form-group">
                      <label>Number of Campuses</label>
                      <select defaultValue="1">
                        <option value="1">Single Main Campus</option>
                        <option value="2-4">2 – 4 Campuses / Branches</option>
                        <option value="5+">5+ Campuses (University System)</option>
                      </select>
                    </div>
                  </div>

                  <div className="adm-modal-actions">
                    <button
                      type="button"
                      className="adm-btn-secondary"
                      onClick={() => setActiveModal(null)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="adm-inline-btn">
                      Request Sales Team Proposal &rarr;
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <h4>✅ Inquiry Received!</h4>
                  <p className="adm-subnote" style={{ marginBottom: 14 }}>
                    Our Enterprise Sales Specialist will connect with your team within 2 business
                    hours with a custom pricing proposal.
                  </p>
                  <button
                    type="button"
                    className="adm-inline-btn"
                    onClick={() => setActiveModal(null)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </main>
  )
}

function SectionRows({ section }) {
  return (
    <>
      <tr className="adm-cat-row">
        <td colSpan={5}>{section.category}</td>
      </tr>
      {section.rows.map(([label, starter, reg, enroll, enterprise]) => (
        <tr key={label}>
          <td>{label}</td>
          <td>{starter}</td>
          <td className="adm-cell-popular">{reg}</td>
          <td>{enroll}</td>
          <td>{enterprise}</td>
        </tr>
      ))}
    </>
  )
}

export default AdmissionManagement
