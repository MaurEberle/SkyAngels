import './InfoBanner.scss'

type InfoBannerProps = {
  title: string
  text: string
  imageUrl: string
  imageAlt: string
  arrow: 'left' | 'right'
}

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

export function InfoBanner({
  title,
  text,
  imageUrl,
  imageAlt,
  arrow,
}: InfoBannerProps) {
  const flipped = arrow === 'right'

  return (
    <article className={`info-banner${flipped ? ' is-flipped' : ''}`}>
      <div className="info-banner__media">
        <img src={imageUrl} alt={imageAlt} />
      </div>
      <div className={`info-banner__graphic info-banner__graphic--${arrow}`}>
        <HalfArrow side={arrow} />
      </div>
      <div className="info-banner__copy">
        <h3 className="info-banner__title">{title}</h3>
        <p className="info-banner__text">{text}</p>
      </div>
    </article>
  )
}
