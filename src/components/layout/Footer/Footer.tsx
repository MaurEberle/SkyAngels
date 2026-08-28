import { LegalPopup } from '@/components/layout/Footer/LegalPopup/LegalPopup'
import { company } from '@/data/content'
import { agbContent, dsgvoContent } from '@/data/legal'
import './Footer.scss'

export function Footer() {
  return (
    <footer className="site-footer" id="impressum">
      <div className="section-shell">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__brand">{company.name}</p>
            <p className="site-footer__muted">{company.tagline}</p>
          </div>
          <div>
            <h2 className="site-footer__heading">Firmensitz</h2>
            <ul className="site-footer__list">
              <li>{company.legalName}</li>
              <li>{company.address.street}</li>
              <li>
                {company.address.zip} {company.address.city}
              </li>
              <li>{company.address.country}</li>
            </ul>
          </div>
          <div>
            <h2 className="site-footer__heading">Kontakt</h2>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="site-footer__heading">Impressum</h2>
            <ul className="site-footer__list">
              <li>Geschäftsführung: {company.managingDirector}</li>
              <li>{company.register}</li>
              <li>USt-IdNr.: {company.vatId}</li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <div className="site-footer__legal-actions">
            <LegalPopup
              triggerLabel="AGB"
              title={agbContent.title}
              intro={agbContent.intro}
              sections={agbContent.sections}
            />
            <LegalPopup
              triggerLabel="Datenschutz (DSGVO)"
              title={dsgvoContent.title}
              intro={dsgvoContent.intro}
              sections={dsgvoContent.sections}
            />
          </div>
          <p>Platzhalter für rechtliche Angaben · © {new Date().getFullYear()} {company.name}</p>
        </div>
      </div>
    </footer>
  )
}
