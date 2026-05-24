import StepHighlighter from '../../components/StepHighlighter'
import './afp.css'

export default function AfpScreen1({ onBack, isStepActive }) {
  return (
    <div className="afp-screen">
      <div className="afp-header">
        <button className="afp-header__back" onClick={onBack}>←</button>
        <div className="afp-header__logo">AFP Habitat</div>
        <div className="afp-header__tagline">Mi cuenta</div>
      </div>

      <div className="afp-dashboard">
        <div className="afp-greeting">
          <div className="afp-avatar">👤</div>
          <div className="afp-greeting__name">Hola, Clotilde</div>
        </div>

        <StepHighlighter isActive={isStepActive('afp-s1-balance')}>
          <div className="afp-balance-card">
            <div className="afp-balance-card__label">Tu fondo de jubilación</div>
            <div className="afp-balance-card__amount">S/ 48,320.00</div>
            <div className="afp-balance-card__updated">Actualizado hoy, 23 de mayo 2026</div>
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('afp-s1-history')}>
          <button className="afp-btn-history">
            Ver historial de aportes
          </button>
        </StepHighlighter>
      </div>
    </div>
  )
}
