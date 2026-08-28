import { ContactForm } from '@/components/sections/Contact/ContactForm/ContactForm'
import { Card, CardContent } from '@/components/ui/card'
import './Contact.scss'

export function Contact() {
  return (
    <section className="contact" id="kontakt">
      <div className="section-shell contact__layout">
        <div className="contact__intro">
          <p className="contact__kicker">Kontakt</p>
          <h2 className="contact__title">Sag uns, wann du abheben willst</h2>
          <p className="contact__lead">
            Hinterlasse deine Eckdaten. Wir senden die Anfrage an unser Team und
            kommen mit einem konkreten Vorschlag zurück.
          </p>
        </div>
        <Card className="contact__panel">
          <CardContent className="p-0">
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
