import { useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import './InfoCard.scss'

type InfoCardProps = {
  title: string
  teaser: string
  details: string
  imageSrc: string
  imageTone?: 'default' | 'bright'
  imagePosition?: string
}

export function InfoCard({
  title,
  teaser,
  details,
  imageSrc,
  imageTone = 'default',
  imagePosition,
}: InfoCardProps) {
  const [open, setOpen] = useState(false)
  const isCoarse = useMediaQuery('(hover: none), (pointer: coarse)')

  return (
    <article
      className={`info-card${open ? ' is-open' : ''}`}
      tabIndex={0}
      onClick={() => {
        if (isCoarse) setOpen((value) => !value)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setOpen((value) => !value)
        }
      }}
    >
      <div className="info-card__faces">
        <div className="info-card__face info-card__face--front">
          <div
            className={`info-card__art${imageTone === 'bright' ? ' info-card__art--bright' : ''}`}
            aria-hidden="true"
          >
            <img
              src={imageSrc}
              alt=""
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
          <span className="info-card__kicker">Kurzinfo</span>
          <h3 className="info-card__title">{title}</h3>
          <p className="info-card__text">{teaser}</p>
          <span className="info-card__hint">
            {isCoarse ? 'Tippen zum Umdrehen' : 'Hover zum Umdrehen'}
          </span>
        </div>
        <div className="info-card__face info-card__face--back">
          <span className="info-card__kicker">Im Detail</span>
          <h3 className="info-card__title">{title}</h3>
          <p className="info-card__text">{details}</p>
        </div>
      </div>
    </article>
  )
}
