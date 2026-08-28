import { InfoBanner } from '@/components/sections/InfoBanners/InfoBanner/InfoBanner'
import { infoBanners } from '@/data/content'
import './InfoBanners.scss'

export function InfoBanners() {
  return (
    <section className="info-banners" id="leistungen">
      <div className="section-shell">
        <div className="info-banners__intro">
          <p className="info-banners__kicker">Leistungen</p>
          <h2 className="info-banners__title">Drei Einblicke. Ein Aufstieg.</h2>
        </div>
        <div className="info-banners__stack">
          {infoBanners.map((banner) => (
            <InfoBanner
              key={banner.id}
              title={banner.title}
              text={banner.text}
              imageUrl={banner.imageUrl}
              imageAlt={banner.imageAlt}
              arrow={banner.arrow}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
