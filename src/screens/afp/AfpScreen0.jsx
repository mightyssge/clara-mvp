import StepHighlighter from '../../components/StepHighlighter'
import './afp.css'

export default function AfpScreen0({ onLogin, onBack, isStepActive }) {
  return (
    <div className="afp-screen">
      <div className="afp-header">
        <button className="afp-header__back" onClick={onBack}>←</button>
        <div className="afp-header__logo">AFP Habitat</div>
        <div className="afp-header__tagline">Tu futuro, nuestra misión</div>
      </div>

      <div className="afp-login">
        <p className="afp-login__title">Ingresa con tu DNI</p>

        <StepHighlighter isActive={isStepActive('afp-s0-dni')}>
          <div className="afp-field">
            <label htmlFor="afp-dni">DNI</label>
            <input
              id="afp-dni"
              type="number"
              placeholder="Ej: 09876543"
              maxLength={8}
            />
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('afp-s0-password')}>
          <div className="afp-field">
            <label htmlFor="afp-password">Contraseña</label>
            <input
              id="afp-password"
              type="password"
              placeholder="••••••••"
            />
          </div>
        </StepHighlighter>

        <StepHighlighter isActive={isStepActive('afp-s0-login-btn')}>
          <button className="afp-btn-login" onClick={onLogin}>
            Ingresar
          </button>
        </StepHighlighter>

        <p className="afp-forgot">¿Olvidaste tu clave? Llama al 0800-11823</p>
      </div>
    </div>
  )
}
