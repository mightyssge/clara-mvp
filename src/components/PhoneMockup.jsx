import './PhoneMockup.css'

const WifiIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="currentColor"/>
    <path d="M4.5 9a5 5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M1.5 6a9 9 0 0 1 13 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
)

const BatteryIcon = () => (
  <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="0.5" width="16" height="11" rx="2.5" stroke="currentColor" strokeWidth="1"/>
    <rect x="2" y="2" width="12" height="8" rx="1.5" fill="currentColor"/>
    <path d="M17.5 4v4a2 2 0 0 0 0-4z" fill="currentColor"/>
  </svg>
)

const IOSStatusBar = () => (
  <div className="phone-mockup__status-bar">
    <span className="phone-mockup__status-time">14:30</span>
    <div className="phone-mockup__notch" />
    <div className="phone-mockup__status-icons">
      <WifiIcon />
      <BatteryIcon />
    </div>
  </div>
)

const AndroidStatusBar = () => (
  <div className="phone-mockup__status-bar">
    <div className="phone-mockup__punch-hole" />
    <span className="phone-mockup__status-time">14:30</span>
    <div className="phone-mockup__status-icons">
      <WifiIcon />
      <BatteryIcon />
    </div>
  </div>
)

const AndroidNavBar = () => (
  <div className="phone-mockup__nav-bar">
    <span>&#8592;</span>
    <span>&#9679;</span>
    <span>&#9642;</span>
  </div>
)

function PhoneMockup({ variant = 'ios', children }) {
  if (variant === 'android') {
    return (
      <div className="phone-mockup phone-mockup--android">
        <AndroidStatusBar />
        <div className="phone-mockup__content">
          {children}
        </div>
        <AndroidNavBar />
      </div>
    )
  }

  return (
    <div className="phone-mockup phone-mockup--ios">
      <IOSStatusBar />
      <div className="phone-mockup__content">
        {children}
      </div>
      <div className="phone-mockup__home-indicator" />
    </div>
  )
}

export default PhoneMockup
