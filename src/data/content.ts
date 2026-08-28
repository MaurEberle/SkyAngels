export const company = {
  name: 'Sky Angels',
  legalName: 'Sky Angels GmbH',
  tagline: 'Zwei Welten. Ein Himmel.',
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

export const loaderCaption = 'Bereite den Shot vor'

export const navItems = [
  { href: '#start', label: 'Start' },
  { href: '#welten', label: 'Welten' },
  // { href: '#arbeiten', label: 'Arbeiten' },
  { href: '#kontakt', label: 'Kontakt' },
] as const

export type NavItem = (typeof navItems)[number]

export const headerCta = {
  href: '#kontakt',
  label: 'Anfragen',
} as const

export const dualWorlds = {
  kicker: 'Zwei Welten',
  title: 'Action oder Cinema.',
  lead: 'Dieselbe Crew. Zwei Sprachen in der Luft.',
  panels: [
    {
      id: 'action',
      kicker: 'FPV Action',
      title: 'Action',
      lead: 'Nah. Schnell. Im Flow.',
      text: 'FPV Action sitzt mitten im Take — nicht darüber. Motorsport, Sport, Bühne, Werbung: wir fliegen die Linie, die keine Kamerafahrt legt. Verfolgung über Asphalt, Reveal durchs Feld, Nähe zu Maschine und Körper. Tempo, das man sieht. Shots, die man nicht nachstellt.',
      uses: ['Motorsport', 'Sport', 'Events', 'Werbung'],
      arrow: 'left' as const,
      imageUrl:
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'Action-Motorrad auf Asphalt, Platzhalter bis eigenes Footage liegt',
    },
    {
      id: 'cinema',
      kicker: 'FPV Cinema & DJI',
      title: 'Cinema',
      lead: 'Flüssig. Weit. Klar.',
      text: 'Cinema spricht leise und groß. FPV-Priele gleiten durch Häuser, Säle, Locations — wie eine Kamerafahrt, die fliegen kann. DJI hält den ruhigen Frame: Hochzeit, Landschaft, der erste Blick auf den Ort. Beides in einem Film. Der Moment bleibt der Moment.',
      uses: ['Hochzeit', 'Location', 'Imagefilm', 'Landschaft'],
      arrow: 'right' as const,
      imageUrl:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
      imageAlt: 'Weite Landschaft im Gegenlicht, Platzhalter bis eigenes Footage liegt',
    },
  ],
} as const

export const showreelCopy = {
  kicker: 'Arbeiten',
  title: 'Sehen, bevor ihr bucht.',
  lead: 'Action, FPV-Cinema, DJI. Echte Flüge, sobald die Rigs landen.',
  empty: 'Reel folgt — Anfrage geht trotzdem.',
  emptyCta: 'Projekt anfragen',
  filters: [
    { value: 'all', label: 'Alle' },
    { value: 'action', label: 'Action' },
    { value: 'cinema', label: 'Cinema' },
  ],
} as const

export const craftLabels = {
  'fpv-action': 'FPV Action',
  'fpv-cinema': 'FPV Cinema',
  dji: 'DJI',
  mix: 'Mix',
} as const

export const infoCardIntro = {
  kicker: 'Warum wir',
  title: 'FPV. DJI. Ein Film.',
  lead: 'Zwei Tempi in der Luft. Ein Schnitt, der beides trägt.',
} as const

export const infoCards = [
  {
    id: 'fpv',
    title: 'FPV',
    teaser: 'Action-Takes und Cinema-Priele. Dieselbe Brille.',
    details:
      'Eine Brille, zwei Tempi. Action nah am Asphalt, Cinema durch den Raum. Was kein Gimbal fliegt, holen wir mit FPV. Indoor oder Outdoor, schnell oder weich. Shots, die man nicht nachstellt.',
    imageUrl:
      'https://images.pexels.com/photos/14828474/pexels-photo-14828474.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageTone: 'default' as const,
    imagePosition: '72% 82%',
  },
  {
    id: 'dji',
    title: 'DJI',
    teaser: 'Der ruhige, weite Frame.',
    details:
      'Der ruhige, weite Frame. Hochzeit, Location, Landschaft — stabil, diskret, geplant. DJI trägt den Tag, ohne ihn zu stören. Kein Spektakel. Nur der Blick dazu.',
    imageUrl:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    imageTone: 'bright' as const,
    imagePosition: 'center 32%',
  },
  {
    id: 'film',
    title: 'Film',
    teaser: 'Nicht nur fliegen. Einen Film abliefern.',
    details:
      'Briefing, Dreh, Schnitt, Color — ein Clip, den man zeigen will. Action bleibt Action, Cinema bleibt ruhig. Rohmaterial auf Wunsch. Kein Puzzle, ein Film.',
    imageUrl:
      'https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageTone: 'default' as const,
    imagePosition: 'center 45%',
  },
] as const

export const useCaseIntro = {
  kicker: 'Anlässe',
  title: 'Wofür wir fliegen.',
} as const

export const useCases = [
  {
    id: 'motorsport',
    track: 'action' as const,
    title: 'Motorsport',
    text: 'Mitfliegen, nicht nur überholen.',
  },
  {
    id: 'sport',
    track: 'action' as const,
    title: 'Sport & Action',
    text: 'Tempo, Nähe, der eine Take.',
  },
  {
    id: 'events',
    track: 'action' as const,
    title: 'Events',
    text: 'Aftermovie, der sich anfühlt wie der Abend.',
  },
  {
    id: 'wedding',
    track: 'cinema' as const,
    title: 'Hochzeit',
    text: 'Der Ort, der Ja-Moment, der weite Blick.',
  },
  {
    id: 'location',
    track: 'cinema' as const,
    title: 'Location',
    text: 'Durchs Haus, über den Ort.',
  },
  {
    id: 'commercial',
    track: 'cinema' as const,
    title: 'Werbung',
    text: 'Ein Shot, den man nicht nachstellt.',
  },
] as const

export const processIntro = {
  kicker: 'Ablauf',
  title: 'Vom Briefing bis zum Export.',
} as const

export const processSteps = [
  {
    id: 'anfrage',
    title: 'Anfrage',
    text: 'Ort, Datum, Action oder Cinema, grober Look.',
  },
  {
    id: 'planung',
    title: 'Planung',
    text: 'Luftraum, Wetterfenster, Shotlist. Genehmigungen holen wir.',
  },
  {
    id: 'dreh',
    title: 'Dreh',
    text: 'FPV Action, FPV Cinema, DJI — oder alles in einem Film.',
  },
  {
    id: 'film',
    title: 'Film',
    text: 'Schnitt, Color, Übergabe. Rohmaterial auf Wunsch dazu.',
  },
] as const

export const trustItems = [
  'EU-zertifiziert',
  'Versichert',
  'Genehmigungen inkl.',
  'Deutschlandweit',
] as const

export const faqIntro = {
  kicker: 'FAQ',
  title: 'Kurz und klar.',
} as const

export const faq = [
  {
    id: 'crafts',
    question: 'FPV Action, FPV Cinema oder DJI?',
    answer:
      'FPV Action: nah, schnell, im Event. FPV Cinema: weiche Priele durch Räume, wie eine Kamerafahrt die fliegen kann. DJI: ruhige, stabile Luftbilder — der große Frame. Alles kann in einem Film zusammenlaufen.',
  },
  {
    id: 'range',
    question: 'Fliegt ihr deutschlandweit?',
    answer:
      'Ja. Der Drehort steht im Formular, Anfahrt ist Teil des Angebots.',
  },
  {
    id: 'price',
    question: 'Was kostet ein Dreh?',
    answer:
      'Kein Festpreis von der Stange. Nach Ort, Dauer, Craft und Lieferumfang bekommt ihr ein konkretes Angebot.',
  },
  {
    id: 'weather',
    question: 'Was ist mit Wetter und Genehmigungen?',
    answer:
      'Kein Flug gegen Sicherheit oder Luftraum. Wir prüfen vorab, holen Freigaben und legen bei Wetter einen Ersatztermin.',
  },
  {
    id: 'delivery',
    question: 'Liefert ihr nur die Flüge oder auch den Film?',
    answer:
      'Beides. Standard ist ein geschnittener Clip. Rohmaterial auf Wunsch.',
  },
  {
    id: 'crowds',
    question: 'Filmt ihr über Gäste und in Städten?',
    answer:
      'Nur wo es erlaubt und sinnvoll ist. Über Menschenmengen fliegen wir nicht einfach so. Hochzeit und Event planen wir mit Abstand und klaren Fenstern.',
  },
] as const

export const contactCopy = {
  kicker: 'Kontakt',
  title: 'Startet euren Shot.',
  lead: 'Ort, Datum, Action oder Cinema. FPV, DJI oder beides. Wir kommen mit einem Angebot zurück.',
  serviceLabel: 'Worum geht’s?',
  locationPlaceholder: 'Stadt oder Location',
  messageLabel: 'Nachricht (optional)',
  messagePlaceholder: 'Look, Referenzen, besondere Wünsche …',
  submit: 'Anfrage senden',
  submitting: 'Wird gesendet …',
  toastOkTitle: 'Anfrage gesendet',
  toastOkBody: 'Wir melden uns mit einem Angebot für euren Dreh.',
  toastErrorTitle: 'Senden fehlgeschlagen',
  toastErrorBody: 'Bitte versuche es später erneut oder schreib uns direkt.',
} as const

export const infoBanners: readonly {
  id: string
  title: string
  text: string
  imageUrl: string
  imageAlt: string
  arrow: 'left' | 'right'
}[] = []

export const services = [
  { value: 'action', label: 'FPV Action' },
  { value: 'fpv-cinema', label: 'FPV Cinema' },
  { value: 'dji', label: 'DJI Cinema' },
  { value: 'wedding', label: 'Hochzeit' },
  { value: 'event', label: 'Event & Aftermovie' },
  { value: 'commercial', label: 'Werbung & Imagefilm' },
  { value: 'mix', label: 'Mix / noch offen' },
] as const
