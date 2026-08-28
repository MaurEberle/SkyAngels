import { getFirebaseApp, isFirebaseConfigured } from '@/lib/firebase'

export type ContactPayload = {
  email: string
  phone: string
  location: string
  dateFrom: string
  dateTo: string
  service: string
  message?: string
}

const functionsUrl = import.meta.env.VITE_FIREBASE_FUNCTIONS_URL ?? ''
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL ?? 'YOUR_CONTACT_EMAIL'

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const endpoint = functionsUrl.replace(/\/$/, '')
  const canCallFunction =
    endpoint.length > 0 &&
    !endpoint.includes('YOUR_') &&
    isFirebaseConfigured() &&
    Boolean(getFirebaseApp())

  if (!canCallFunction) {
    await new Promise((resolve) => setTimeout(resolve, 700))
    console.info('[Sky Angels] Kontaktanfrage (Platzhalter, noch nicht versendet)', {
      to: contactEmail,
      payload,
    })
    return
  }

  const response = await fetch(`${endpoint}/sendContactEmail`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      to: contactEmail,
      ...payload,
    }),
  })

  if (!response.ok) {
    throw new Error('Die Nachricht konnte nicht gesendet werden.')
  }
}
