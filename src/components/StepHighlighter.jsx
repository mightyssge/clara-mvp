export default function StepHighlighter({ isActive, children, className = '' }) {
  return (
    <div
      className={`step-highlighter ${isActive ? 'step-highlighter--active' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
