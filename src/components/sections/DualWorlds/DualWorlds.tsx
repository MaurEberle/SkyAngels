import { dualWorlds } from '@/data/content'
import './DualWorlds.scss'

export function DualWorlds() {
  return (
    <section className="dual-worlds" id="welten">
      <div className="section-shell">
        <div className="dual-worlds__intro">
          <p className="dual-worlds__kicker">{dualWorlds.kicker}</p>
          <h2 className="dual-worlds__title">{dualWorlds.title}</h2>
          <p className="dual-worlds__lead">{dualWorlds.lead}</p>
        </div>
        <div className="dual-worlds__grid">
          {dualWorlds.panels.map((panel) => (
            <article key={panel.id} className="dual-worlds__panel">
              <img src={panel.imageUrl} alt={panel.imageAlt} />
              <div className="dual-worlds__copy">
                <span className="dual-worlds__panel-kicker">{panel.kicker}</span>
                <h3 className="dual-worlds__panel-title">{panel.title}</h3>
                <p className="dual-worlds__panel-text">{panel.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
