import antigravityA1 from '@/assets/drones/antigravity-a1.jpg'
import mavic4Pro from '@/assets/drones/mavic-4-pro.jpg'

export const company = {
  name: 'Sky Angels',
  legalName: 'Sky Angels GmbH',
  tagline: 'Drei Blickwinkel. Ein Himmel.',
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
  kicker: 'Drei Crafts',
  title: 'Nah, ruhig, rundum.',
  lead: 'Selbstgebautes FPV, DJI plus 3D-Kamera. Ein Dreh darf sämtliche Rigs kombinieren.',
  panels: [
    {
      id: 'fpv',
      kicker: '5-Zoll FPV',
      title: 'Spezial',
      lead: 'Sportlich, kunstvoll, messerscharf.',
      text: 'Eigenbauten für Anlässe, die Tempo und Nähe verlangen. Asphalt, Arena, Open-Air: eine Linie mit Präzision, die sich anfühlt wie Choreografie. Kein Beobachter von oben — Bewegung mitten im Geschehen.',
      uses: ['Motorsport', 'Sport', 'Events', 'Bühne'],
      arrow: 'left' as const,
      videoUrl: 'https://www.pexels.com/download/video/18326010/',
      imageUrl:
        'https://images.pexels.com/videos/18326010/drone-fpv-fpv-drone-fpv-drone-footage-18326010.jpeg?auto=compress&cs=tinysrgb&w=1600',
      imageAlt: 'FPV-Verfolgung eines Motocross-Fahrers auf der Strecke',
    },
    {
      id: 'dji',
      kicker: 'Mavic 4 Pro',
      title: 'Fokus',
      lead: 'Stabil, klar, ohne Eile.',
      text: 'Hasselblad trägt Trauung, Gelände und den ersten Eindruck vom Ort. Geplant, diskret, mit Reserve in der Luft. Kein Spektakel — der Moment bleibt unangetastet.',
      uses: ['Hochzeit', 'Location', 'Imagefilm', 'Landschaft'],
      arrow: 'right' as const,
      videoUrl: 'https://assets.mixkit.co/videos/52444/52444-720.mp4',
      imageUrl: 'https://assets.mixkit.co/videos/52444/52444-thumb-720-0.jpg',
      imageAlt: 'Drohnenflug über Berglandschaft und Serpentinen im Morgenlicht',
    },
    {
      id: 'a1',
      kicker: 'Antigravity A1',
      title: 'Rundum',
      lead: 'Ein Flug. Jeder Winkel danach.',
      text: '8K holt die komplette Sphäre. Nach der Landung wählt ihr Vorderseite, Vogelperspektive oder den seitlichen Schwenk. Die Drohne verschwindet im Stitch — übrig bleibt der Raum. Für Produktionen, die mehr wollen als vorne.',
      uses: ['360', 'Reveal', 'Immersion', 'Werbung'],
      arrow: 'left' as const,
      videoUrl: 'https://www.pexels.com/download/video/36277766/',
      imageUrl:
        'https://images.pexels.com/videos/36277766/pexels-photo-36277766.jpeg?auto=compress&cs=tinysrgb&w=1600',
      imageAlt: '360-Grad Tiny-Planet-Aufnahme urbaner Architektur',
    },
  ],
} as const

export const showreelCopy = {
  kicker: 'Arbeiten',
  title: 'Sehen, bevor ihr bucht.',
  lead: 'FPV, DJI, 3D. Echte Flüge, sobald die Geräte landen.',
  empty: 'Reel folgt — Anfrage geht trotzdem.',
  emptyCta: 'Projekt anfragen',
  filters: [
    { value: 'all', label: 'Alle' },
    { value: 'action', label: 'FPV' },
    { value: 'cinema', label: 'Ruhig' },
  ],
} as const

export const craftLabels = {
  'fpv-action': '5-Zoll FPV',
  'fpv-cinema': '3D',
  dji: 'DJI',
  mix: 'Mix',
} as const

export const infoCardIntro = {
  kicker: 'Warum wir',
  title: 'Jedes Rig eine Stimme.',
  lead: 'Zusammen tragen sie den Clip.',
} as const

export const infoCards = [
  {
    id: 'fpv',
    title: 'FPV',
    teaser: 'Athletik und Feingefühl im Eigenbau.',
    details:
      'Custom-Builds für Momente, in denen Körper und Maschine das Bild füllen. Verfolgung über Asphalt, Flug in die Menge, Schnitt übers Feld. Was fest montierte Kameras nicht schaffen, holen wir mit der Brille.',
    imageUrl:
      'https://images.pexels.com/photos/14828474/pexels-photo-14828474.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageTone: 'default' as const,
    imagePosition: '72% 82%',
  },
  {
    id: 'dji',
    title: 'DJI',
    teaser: 'Unaufgeregt gesetzt. Scharf gehalten.',
    details:
      'Anwesen, Horizont, der Ja-Augenblick: die Mavic 4 Pro hält still, während das Leben läuft. Unauffällig am Himmel, mit Triple-Optik für Porträt und Panorama. Ihr bekommt den weiten Frame, ohne dass jemand stört.',
    imageUrl: mavic4Pro,
    imageTone: 'default' as const,
    imagePosition: 'center 42%',
  },
  {
    id: 'a1',
    title: '3D',
    teaser: 'Erst fliegen, dann den Ausschnitt wählen.',
    details:
      'Die Antigravity A1 speichert die volle Kugel. Draufsicht, Rückflug, seitliches Vorbeiziehen — später im Schnitt. Für Clips, die sich drehen lassen, ohne neu zu starten.',
    imageUrl: antigravityA1,
    imageTone: 'default' as const,
    imagePosition: 'center 38%',
  },
] as const

export const useCaseIntro = {
  kicker: 'Anlässe',
  title: 'Wofür wir fliegen.',
} as const

export const useCases = [
  {
    id: 'motorsport',
    track: 'fpv' as const,
    trackLabel: 'FPV',
    title: 'Motorsport',
    text: 'Mitfliegen, nicht nur überholen.',
  },
  {
    id: 'sport',
    track: 'fpv' as const,
    trackLabel: 'FPV',
    title: 'Sport & Events',
    text: 'Kraft, Timing, der eine Take.',
  },
  {
    id: 'wedding',
    track: 'dji' as const,
    trackLabel: 'DJI',
    title: 'Hochzeit',
    text: 'Der Ort, der Ja-Moment, die Stille danach.',
  },
  {
    id: 'location',
    track: 'dji' as const,
    trackLabel: 'DJI',
    title: 'Location',
    text: 'Durchs Haus, über den Park.',
  },
  {
    id: 'immersive',
    track: 'spatial' as const,
    trackLabel: '3D',
    title: 'Werbung',
    text: 'Kugelblick für Kampagnen, die auffallen sollen.',
  },
  {
    id: 'mix',
    track: 'mix' as const,
    trackLabel: 'Mix',
    title: 'Ganze Produktion',
    text: 'Alle drei Crafts, eine Geschichte.',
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
    text: 'Ort, Datum, gewünschtes Rig, grober Look.',
  },
  {
    id: 'planung',
    title: 'Planung',
    text: 'Luftraum, Wetterfenster, Shotlist. Genehmigungen holen wir.',
  },
  {
    id: 'dreh',
    title: 'Dreh',
    text: 'Fünzoll, Mavic, A1 — oder die Kombination.',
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
    question: '5-Zoll, Mavic, A1 oder Mix?',
    answer:
      'Fünzoll-FPV sitzt im Getümmel. Mavic hält den ruhigen Himmel. A1 zeichnet ringsum auf, den Ausschnitt setzt ihr danach. Mix flicht alle drei in einen Clip.',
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
  lead: 'Ort, Datum, gewünschtes Rig. Fünzoll, Mavic, A1 oder die Kombination. Wir antworten mit einem Angebot.',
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
  { value: 'fpv', label: 'FPV 5-Zoll' },
  { value: 'dji', label: 'DJI Mavic' },
  { value: 'a1', label: '3D / 360' },
  { value: 'mix', label: 'Mix / alle drei' },
  { value: 'wedding', label: 'Hochzeit' },
  { value: 'event', label: 'Event & Aftermovie' },
  { value: 'commercial', label: 'Werbung & Imagefilm' },
] as const
