import { InfoCard } from '@/components/sections/InfoCards/InfoCard/InfoCard'
import exzellenzArt from '@/assets/info-cards/exzellenz.jpg'
import freiheitArt from '@/assets/info-cards/freiheit.jpg'
import praezisionArt from '@/assets/info-cards/praezision.jpg'
import { infoCards } from '@/data/content'
import './InfoCards.scss'

const cardArt = {
  praezision: { src: praezisionArt, tone: 'default' as const },
  freiheit: { src: freiheitArt, tone: 'bright' as const },
  exzellenz: { src: exzellenzArt, tone: 'default' as const },
}

export function InfoCards() {
  return (
    <section className="info-cards" id="info">
      <div className="section-shell">
        <div className="info-cards__intro">
          <p className="info-cards__kicker">Über uns</p>
          <h2 className="info-cards__title">Drei Gedanken, die uns tragen</h2>
          <p className="info-cards__lead">
            Kurze Einblicke – wische oder tippe, um die Rückseite zu lesen.
            Platzhaltertexte, bis die finalen Inhalte stehen.
          </p>
        </div>
        <div className="info-cards__grid">
          {infoCards.map((card) => {
            const art = cardArt[card.id]
            return (
              <InfoCard
                key={card.id}
                title={card.title}
                teaser={card.teaser}
                details={card.details}
                imageSrc={art.src}
                imageTone={art.tone}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
