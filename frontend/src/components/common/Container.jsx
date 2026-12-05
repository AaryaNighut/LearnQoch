function Container({ children, className = '' }) {
  return <div className={`lq-container ${className}`.trim()}>{children}</div>
}

export default Container
