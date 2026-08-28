import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { company, type NavItem } from '@/data/content'
import './BurgerMenu.scss'

type BurgerMenuProps = {
  items: readonly NavItem[]
  cta?: { href: string; label: string }
}

export function BurgerMenu({ items, cta }: BurgerMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="burger-menu__trigger"
          aria-label="Menü öffnen"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="burger-menu__sheet w-[min(100%,20rem)]"
      >
        <SheetClose className="burger-menu__close">
          <span className="burger-menu__close-label">Schließen</span>
          <span className="burger-menu__close-icon" aria-hidden="true">
            <X strokeWidth={1.75} />
          </span>
        </SheetClose>
        <SheetHeader>
          <SheetTitle className="burger-menu__brand">{company.name}</SheetTitle>
        </SheetHeader>
        <nav className="burger-menu__panel" aria-label="Mobiles Menü">
          <div className="burger-menu__list">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="burger-menu__link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {cta ? (
              <a
                href={cta.href}
                className="burger-menu__cta"
                onClick={() => setOpen(false)}
              >
                {cta.label}
              </a>
            ) : null}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
