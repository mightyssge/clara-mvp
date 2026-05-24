import StepHighlighter from '../../components/StepHighlighter'
import './tottus.css'

export default function TottusScreen0({ onNavigate, onBack, isStepActive }) {
  return (
    <div className="tottus-screen">
      <div className="tottus-header">
        <button className="tottus-header__back" onClick={onBack}>←</button>
        <div>
          <div className="tottus-header__logo">tottus</div>
          <div className="tottus-header__sub">Supermercado online</div>
        </div>
        <span className="tottus-header__badge">🛒 2 productos</span>
      </div>

      <div className="tottus-cart">
        <StepHighlighter isActive={isStepActive('tottus-s0-products')}>
          <div>
            <div className="tottus-product">
              <div className="tottus-product__icon-wrap">🛒</div>
              <div className="tottus-product__info">
                <div className="tottus-product__name">Arroz Costeño 5kg</div>
                <div className="tottus-product__price">S/ 24.90</div>
              </div>
            </div>
            <div className="tottus-product" style={{ marginTop: '10px' }}>
              <div className="tottus-product__icon-wrap">🥛</div>
              <div className="tottus-product__info">
                <div className="tottus-product__name">Leche Gloria Entera 1L (x2)</div>
                <div className="tottus-product__price">S/ 9.80</div>
              </div>
            </div>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('tottus-s0-total')}>
          <div className="tottus-total-section">
            <div className="tottus-total-row">
              <span>Subtotal</span>
              <span>S/ 34.70</span>
            </div>
            <div className="tottus-total-row">
              <span>Delivery</span>
              <span>S/ 5.00</span>
            </div>
            <div className="tottus-total-row tottus-total-row--final">
              <span>Total</span>
              <span>S/ 39.70</span>
            </div>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('tottus-s0-pay-btn')}>
          <button className="tottus-btn-pay" onClick={onNavigate}>
            Ir al pago
          </button>
        </StepHighlighter>
      </div>
    </div>
  )
}
