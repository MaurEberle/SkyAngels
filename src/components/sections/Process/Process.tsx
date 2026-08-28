import { processIntro, processSteps } from '@/data/content'
import './Process.scss'

export function Process() {
  return (
    <section className="process" id="ablauf">
      <div className="section-shell">
        <div className="process__intro">
          <p className="process__kicker">{processIntro.kicker}</p>
          <h2 className="process__title">{processIntro.title}</h2>
        </div>
        <ol className="process__list">
          {processSteps.map((step, index) => (
            <li key={step.id} className="process__step">
              <span className="process__index">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="process__name">{step.title}</h3>
              <p className="process__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
