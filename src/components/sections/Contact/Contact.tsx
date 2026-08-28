import { ContactForm } from '@/components/sections/Contact/ContactForm/ContactForm'
import { Card, CardContent } from '@/components/ui/card'
import { contactCopy } from '@/data/content'
import './Contact.scss'

export function Contact() {
  return (
    <section className="contact" id="kontakt">
      <div className="section-shell contact__layout">
        <div className="contact__intro">
          <p className="contact__kicker">{contactCopy.kicker}</p>
          <h2 className="contact__title">{contactCopy.title}</h2>
          <p className="contact__lead">{contactCopy.lead}</p>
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
