import { useCaseIntro, useCases } from '@/data/content'
import './UseCases.scss'

export function UseCases() {
  return (
    <section className="use-cases" id="anlaesse">
      <div className="section-shell">
        <div className="use-cases__intro">
          <p className="use-cases__kicker">{useCaseIntro.kicker}</p>
          <h2 className="use-cases__title">{useCaseIntro.title}</h2>
        </div>
        <ul className="use-cases__grid">
          {useCases.map((item) => (
            <li key={item.id} className="use-cases__item">
              <span className="use-cases__track">
                {item.track === 'action' ? 'Action' : 'Cinema'}
              </span>
              <h3 className="use-cases__name">{item.title}</h3>
              <p className="use-cases__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
