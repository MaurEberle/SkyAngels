import { trustItems } from '@/data/content'
import './TrustBar.scss'

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Vertrauen">
      <div className="section-shell">
        <ul className="trust-bar__list">
          {trustItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
