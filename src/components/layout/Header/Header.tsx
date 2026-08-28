import { useEffect, useState } from 'react'
import { BurgerMenu } from '@/components/layout/Header/BurgerMenu/BurgerMenu'
import { company, headerCta, navItems } from '@/data/content'
import './Header.scss'

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="section-shell site-header__bar">
        <a className="site-header__brand" href="#start">
          {company.name}
        </a>
        <nav className="site-header__nav" aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <a key={item.href} className="site-header__link" href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="site-header__cta" href={headerCta.href}>
            {headerCta.label}
          </a>
        </nav>
        <div className="site-header__burger">
          <BurgerMenu items={navItems} cta={headerCta} />
        </div>
      </div>
    </header>
  )
}
