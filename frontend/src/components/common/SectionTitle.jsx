function SectionTitle({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  const alignClass = align === 'center' ? 'lq-section-header--center' : ''

  return (
    <div className={`lq-section-header ${alignClass} ${className}`.trim()}>
      {eyebrow && <span className="lq-eyebrow">{eyebrow}</span>}
      {title && <h2 className="lq-section-title">{title}</h2>}
      {subtitle && <p className="lq-section-subtitle">{subtitle}</p>}
    </div>
  )
}

export default SectionTitle
