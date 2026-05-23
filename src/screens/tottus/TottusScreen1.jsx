import StepHighlighter from '../../components/StepHighlighter'
import './tottus.css'

export default function TottusScreen1({ onBack, isStepActive }) {
  return (
    <div className="tottus-screen">
      <div className="tottus-header">
        <button className="tottus-header__back" onClick={onBack}>←</button>
        <span className="tottus-header__title">Confirmar pedido</span>
      </div>

      <div className="tottus-checkout">
        <StepHighlighter isActive={isStepActive('tottus-s1-address')}>
          <div className="tottus-section">
            <div className="tottus-section__title">Dirección de entrega</div>
            <div className="tottus-section__content">
              Av. Javier Prado 1234, San Isidro, Lima
            </div>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('tottus-s1-card')}>
          <div className="tottus-section">
            <div className="tottus-section__title">Forma de pago</div>
            <div className="tottus-section__content">
              <div className="tottus-card-display">
                <span className="tottus-card-display__icon">💳</span>
                <span className="tottus-card-display__number">•••• •••• •••• 4521</span>
              </div>
            </div>
          </div>
        </StepHighlighter>

        <div className="tottus-total-section">
          <div className="tottus-total-row tottus-total-row--final">
            <span>Total a pagar</span>
            <span>S/ 39.70</span>
          </div>
        </div>

        <StepHighlighter isActive={isStepActive('tottus-s1-confirm')}>
          <button className="tottus-btn-confirm">
            Confirmar pedido
          </button>
        </StepHighlighter>
      </div>
    </div>
  )
}
