import './ClaraIcon.css'

export default function ClaraIcon({ isActive, onToggle, phoneVariant }) {
  const bottomOffset = phoneVariant === 'ios' ? '80px' : '72px'

  return (
    <button
      className={`clara-icon ${isActive ? 'clara-icon--active' : ''}`}
      style={{ bottom: bottomOffset }}
      onClick={onToggle}
      aria-label={isActive ? 'Desactivar Clara' : 'Activar Clara'}
      title={isActive ? 'Desactivar Clara' : 'Activar Clara'}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Microphone body */}
        <rect x="10" y="3" width="8" height="14" rx="4" fill="white" />
        {/* Microphone arc */}
        <path
          d="M6 14c0 4.418 3.582 8 8 8s8-3.582 8-8"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Microphone stand */}
        <line x1="14" y1="22" x2="14" y2="26" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="10" y1="26" x2="18" y2="26" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="clara-icon__label">Clara</span>
    </button>
  )
}
