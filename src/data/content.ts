export const company = {
  name: 'Sky Angels',
  legalName: 'Sky Angels GmbH',
  tagline: 'Premium Flugerlebnisse',
  email: 'kontakt@skyangels.example',
  phone: '+49 (0) 30 0000 0000',
  address: {
    street: 'Musterstraße 12',
    zip: '10115',
    city: 'Berlin',
    country: 'Deutschland',
  },
  register: 'HRB 000000 B, Amtsgericht Berlin (Platzhalter)',
  vatId: 'DE000000000',
  managingDirector: 'Max Mustermann',
}

export const navItems = [
  { href: '#start', label: 'Start' },
  { href: '#info', label: 'Über uns' },
  { href: '#leistungen', label: 'Leistungen' },
  { href: '#kontakt', label: 'Kontakt' },
] as const

export type NavItem = (typeof navItems)[number]

export const infoCards = [
  {
    id: 'praezision',
    title: 'Präzision',
    teaser: 'Jeder Flug folgt einem klaren Plan.',
    details:
      'Von der Route bis zur Minute: Wir koordinieren Crew, Wetterfenster und Logistik so, dass dein Erlebnis ruhig und zuverlässig bleibt. Platzhaltertext für eine detaillierte Leistungsbeschreibung.',
  },
  {
    id: 'freiheit',
    title: 'Freiheit',
    teaser: 'Der Horizont ist nur der Anfang.',
    details:
      'Ob Panorama, Transfer oder Event: Wir öffnen den Luftraum für Momente, die am Boden nicht möglich sind. Platzhaltertext für individuelle Charter-Optionen und flexible Zeitfenster.',
  },
  {
    id: 'exzellenz',
    title: 'Exzellenz',
    teaser: 'Details, die man spürt.',
    details:
      'Diskrete Betreuung, durchdachte Abläufe und ein Team, das den Unterschied macht. Platzhaltertext für Serviceversprechen, Sicherheit und die Qualität hinter Sky Angels.',
  },
] as const

export const infoBanners = [
  {
    id: 'erlebnis',
    title: 'Das Erlebnis in der Luft',
    text: 'Steige auf, atme durch und sieh die Stadt in einem neuen Maßstab. Platzhaltertext für das Kernversprechen des Flugerlebnisses.',
    imageUrl:
      'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Platzhalterbild: Blick über Wolken aus dem Flugzeug',
    arrow: 'left' as const,
  },
  {
    id: 'crew',
    title: 'Crew, der du vertrauen kannst',
    text: 'Erfahrene Pilotinnen und Piloten, klare Kommunikation, ruhige Abläufe. Platzhaltertext für Team, Sicherheit und Betreuung am Boden und in der Luft.',
    imageUrl:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Platzhalterbild: Flugzeugflügel über der Landschaft',
    arrow: 'right' as const,
  },
  {
    id: 'anlaesse',
    title: 'Für Anlässe, die zählen',
    text: 'Anträge, Firmen-Events, Transfers, Luftaufnahmen. Platzhaltertext für Anlässe, Pakete und die Möglichkeit, den Flug vollständig zu personalisieren.',
    imageUrl:
      'https://images.pexels.com/photos/912110/pexels-photo-912110.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Platzhalterbild: Sonnenuntergang am Himmel',
    arrow: 'left' as const,
  },
] as const

export const services = [
  { value: 'panorama', label: 'Panoramaflug (Platzhalter)' },
  { value: 'charter', label: 'Private Charter (Platzhalter)' },
  { value: 'event', label: 'Event & Transfer (Platzhalter)' },
  { value: 'foto', label: 'Luftaufnahmen (Platzhalter)' },
  { value: 'training', label: 'Schulung & Coaching (Platzhalter)' },
] as const
