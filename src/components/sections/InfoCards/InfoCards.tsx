import { InfoCard } from '@/components/sections/InfoCards/InfoCard/InfoCard'
import { infoCardIntro, infoCards } from '@/data/content'
import './InfoCards.scss'

export function InfoCards() {
  return (
    <section className="info-cards" id="info">
      <div className="section-shell">
        <div className="info-cards__intro">
          <p className="info-cards__kicker">{infoCardIntro.kicker}</p>
          <h2 className="info-cards__title">{infoCardIntro.title}</h2>
          <p className="info-cards__lead">{infoCardIntro.lead}</p>
        </div>
        <div className="info-cards__grid">
          {infoCards.map((card) => (
            <InfoCard
              key={card.id}
              title={card.title}
              teaser={card.teaser}
              details={card.details}
              imageSrc={card.imageUrl}
              imageTone={card.imageTone}
              imagePosition={card.imagePosition}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
