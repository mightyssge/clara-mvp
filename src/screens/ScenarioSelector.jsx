import './ScenarioSelector.css'

export default function ScenarioSelector({ onSelect }) {
  const scenarios = [
    {
      id: 'bcp',
      icon: '🏦',
      title: 'Pagar servicios',
      subtitle: 'Banco BCP',
    },
    {
      id: 'tottus',
      icon: '🛒',
      title: 'Comprar en el supermercado',
      subtitle: 'Tottus Online',
    },
    {
      id: 'afp',
      icon: '💰',
      title: 'Ver mi pensión',
      subtitle: 'AFP Habitat',
    },
  ]

  return (
    <div className="scenario-selector">
      <div className="scenario-selector__header">
        <h1 className="scenario-selector__title">¿Qué quieres hacer hoy?</h1>
        <p className="scenario-selector__subtitle">Elige una opción</p>
      </div>
      <div className="scenario-selector__cards">
        {scenarios.map((s) => (
          <button
            key={s.id}
            className="scenario-card"
            onClick={() => onSelect(s.id)}
          >
            <span className="scenario-card__icon">{s.icon}</span>
            <div className="scenario-card__text">
              <span className="scenario-card__title">{s.title}</span>
              <span className="scenario-card__subtitle">{s.subtitle}</span>
            </div>
            <span className="scenario-card__chevron">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
