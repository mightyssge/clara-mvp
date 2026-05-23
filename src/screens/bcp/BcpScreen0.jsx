import StepHighlighter from '../../components/StepHighlighter'
import './bcp.css'

export default function BcpScreen0({ onNavigate, isStepActive }) {
  return (
    <div className="bcp-screen">
      <div className="bcp-header">
        <div>
          <div className="bcp-header__logo">BCP</div>
          <div className="bcp-header__tagline">Tu banco siempre contigo</div>
        </div>
      </div>
      <div className="bcp-grid">
        <StepHighlighter isActive={isStepActive('bcp-s0-pay')} >
          <button className="bcp-option bcp-option--primary" onClick={onNavigate}>
            <span className="bcp-option__icon">💳</span>
            Pagar servicios
          </button>
        </StepHighlighter>
        <button className="bcp-option">
          <span className="bcp-option__icon">↗️</span>
          Transferir
        </button>
        <button className="bcp-option">
          <span className="bcp-option__icon">🏦</span>
          Mis cuentas
        </button>
        <button className="bcp-option">
          <span className="bcp-option__icon">⋯</span>
          Más opciones
        </button>
      </div>
    </div>
  )
}
