import { dualWorlds } from '@/data/content'
import './DualWorlds.scss'

function HalfArrow({ side }: { side: 'left' | 'right' }) {
  if (side === 'right') {
    return (
      <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="80,0 200,0 200,100 80,100 40,50" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="0,0 120,0 80,50 120,100 0,100" fill="currentColor" />
    </svg>
  )
}

export function DualWorlds() {
  return (
    <section className="dual-worlds" id="welten">
      <div className="section-shell dual-worlds__shell">
        <div className="dual-worlds__intro">
          <p className="dual-worlds__kicker">{dualWorlds.kicker}</p>
          <h2 className="dual-worlds__title">{dualWorlds.title}</h2>
          <p className="dual-worlds__lead">{dualWorlds.lead}</p>
        </div>
        <div className="dual-worlds__stack">
          {dualWorlds.panels.map((panel) => {
            const flipped = panel.arrow === 'right'
            return (
              <article
                key={panel.id}
                className={`dual-worlds__panel${flipped ? ' is-flipped' : ''}`}
              >
                <div className="dual-worlds__media">
                  <img src={panel.imageUrl} alt={panel.imageAlt} />
                </div>
                <div
                  className={`dual-worlds__graphic dual-worlds__graphic--${panel.arrow}`}
                >
                  <HalfArrow side={panel.arrow} />
                </div>
                <div className="dual-worlds__copy">
                  <span className="dual-worlds__panel-kicker">{panel.kicker}</span>
                  <h3 className="dual-worlds__panel-title">{panel.title}</h3>
                  <p className="dual-worlds__panel-lead">{panel.lead}</p>
                  <p className="dual-worlds__panel-text">{panel.text}</p>
                  <ul className="dual-worlds__uses">
                    {panel.uses.map((use) => (
                      <li key={use}>{use}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
