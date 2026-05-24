import './HomeScreen.css'

export default function HomeScreen({ onStart }) {
  return (
    <div className="home-screen">
      <div className="home-screen__bg-circle home-screen__bg-circle--top" />
      <div className="home-screen__bg-circle home-screen__bg-circle--bottom" />

      <div className="home-screen__content">
        <div className="home-screen__logo-wrap">
          <div className="home-screen__mic-ring">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
              <rect x="9" y="2" width="6" height="12" rx="3" fill="white" />
              <path
                d="M5 10a7 7 0 0 0 14 0"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <line x1="9" y1="21" x2="15" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="home-screen__brand">
            <span className="home-screen__name">Clara</span>
            <span className="home-screen__badge">Asistente de voz</span>
          </div>
        </div>

        <div className="home-screen__hero">
          <h1 className="home-screen__title">
            Tu guía personal<br />para el celular
          </h1>
          <p className="home-screen__desc">
            Clara te acompaña paso a paso mientras usas tus apps favoritas. Solo sigue las instrucciones de voz.
          </p>
        </div>

        <div className="home-screen__features">
          <div className="home-screen__feature">
            <span className="home-screen__feature-icon">🏦</span>
            <span>Pagar servicios en el banco</span>
          </div>
          <div className="home-screen__feature">
            <span className="home-screen__feature-icon">🛒</span>
            <span>Comprar en el supermercado</span>
          </div>
          <div className="home-screen__feature">
            <span className="home-screen__feature-icon">💰</span>
            <span>Ver tu fondo de pensión</span>
          </div>
        </div>
      </div>

      <div className="home-screen__footer">
        <button className="home-screen__cta" onClick={onStart}>
          Empezar ahora
        </button>
        <p className="home-screen__hint">Diseñado para personas mayores de 60 años</p>
      </div>
    </div>
  )
}
