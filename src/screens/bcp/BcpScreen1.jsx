import StepHighlighter from '../../components/StepHighlighter'
import './bcp.css'

export default function BcpScreen1({ onBack, isStepActive }) {
  return (
    <div className="bcp-screen">
      <div className="bcp-header">
        <button className="bcp-header__back" onClick={onBack}>←</button>
        <span className="bcp-header__title">Pago de Servicios</span>
      </div>
      <div className="bcp-form">
        <StepHighlighter isActive={isStepActive('bcp-s1-empresa')}>
          <div className="bcp-field">
            <label htmlFor="bcp-empresa">Empresa a pagar</label>
            <select id="bcp-empresa">
              <option>Luz del Sur</option>
              <option>Sedapal</option>
              <option>Cálidda</option>
              <option>Movistar</option>
            </select>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('bcp-s1-recibo')}>
          <div className="bcp-field">
            <label htmlFor="bcp-recibo">Número de recibo</label>
            <input
              id="bcp-recibo"
              type="text"
              placeholder="Ej: 123456789"
            />
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('bcp-s1-monto')}>
          <div className="bcp-summary">
            <span className="bcp-summary__label">Monto a pagar:</span>
            <span className="bcp-summary__amount">S/ 85.40</span>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('bcp-s1-confirm')}>
          <button className="bcp-btn-confirm">
            Confirmar pago
          </button>
        </StepHighlighter>
      </div>
    </div>
  )
}
