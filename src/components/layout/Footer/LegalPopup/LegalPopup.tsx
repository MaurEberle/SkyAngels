import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import './LegalPopup.scss'

type LegalSection = {
  heading: string
  body: string
}

type LegalPopupProps = {
  triggerLabel: string
  title: string
  intro: string
  sections: readonly LegalSection[]
}

export function LegalPopup({ triggerLabel, title, intro, sections }: LegalPopupProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" className="h-auto px-0 text-inherit">
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="legal-popup-content">
        <DialogClose className="legal-popup__close">
          <span className="legal-popup__close-label">Schließen</span>
          <span className="legal-popup__close-icon" aria-hidden="true">
            <X strokeWidth={1.75} />
          </span>
        </DialogClose>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="legal-popup__intro">{intro}</DialogDescription>
        </DialogHeader>
        {sections.map((section) => (
          <section key={section.heading} className="legal-popup__section">
            <h3>{section.heading}</h3>
            <p>{section.body}</p>
          </section>
        ))}
      </DialogContent>
    </Dialog>
  )
}
