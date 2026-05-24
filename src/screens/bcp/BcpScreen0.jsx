import StepHighlighter from '../../components/StepHighlighter'
import './bcp.css'

export default function BcpScreen0({ onNavigate, onBack, isStepActive }) {
  return (
    <div className="bcp-screen">
      <div className="bcp-header">
        <button className="bcp-header__back" onClick={onBack}>←</button>
        <div>
          <div className="bcp-header__logo">BCP</div>
          <div className="bcp-header__tagline">Tu banco siempre contigo</div>
        </div>
      </div>

      <div className="bcp-balance-mini">
        <div>
          <div className="bcp-balance-mini__label">Cuenta de ahorros</div>
          <div className="bcp-balance-mini__amount">
            <span className="bcp-balance-mini__currency">S/</span>
            2,450.80
          </div>
        </div>
        <div className="bcp-balance-mini__badge">● Activa</div>
      </div>

      <div className="bcp-grid">
        <StepHighlighter isActive={isStepActive('bcp-s0-pay')}>
          <button className="bcp-option bcp-option--primary" onClick={onNavigate}>
            <div className="bcp-option__icon-wrap">💳</div>
            Pagar servicios
          </button>
        </StepHighlighter>
        <button className="bcp-option">
          <div className="bcp-option__icon-wrap">↗️</div>
          Transferir
        </button>
        <button className="bcp-option">
          <div className="bcp-option__icon-wrap">🏦</div>
          Mis cuentas
        </button>
        <button className="bcp-option">
          <div className="bcp-option__icon-wrap">☰</div>
          Más opciones
        </button>
      </div>
    </div>
  )
}
