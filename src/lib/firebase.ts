import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics'
import { initializeApp, type FirebaseApp } from 'firebase/app'

function envValue(value: string | undefined, fallback: string): string {
  if (!value || value.startsWith('YOUR_')) {
    return fallback
  }

  return value
}

const firebaseConfig = {
  apiKey: envValue(
    import.meta.env.VITE_FIREBASE_API_KEY,
    'AIzaSyCWglc9BxRhj9zSlFFzkNi7c8PF2-QzPWM',
  ),
  authDomain: envValue(
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    'skyangels-dde16.firebaseapp.com',
  ),
  projectId: envValue(import.meta.env.VITE_FIREBASE_PROJECT_ID, 'skyangels-dde16'),
  storageBucket: envValue(
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    'skyangels-dde16.firebasestorage.app',
  ),
  messagingSenderId: envValue(
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    '991469626813',
  ),
  appId: envValue(
    import.meta.env.VITE_FIREBASE_APP_ID,
    '1:991469626813:web:5765c8025a55063bb0ded4',
  ),
  measurementId: envValue(
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
    'G-5QY2J0WMEW',
  ),
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      !firebaseConfig.apiKey.startsWith('YOUR_') &&
      firebaseConfig.projectId &&
      !firebaseConfig.projectId.startsWith('YOUR_'),
  )
}

let app: FirebaseApp | undefined
let analytics: Analytics | undefined
let analyticsPromise: Promise<Analytics | undefined> | undefined

export function getFirebaseApp(): FirebaseApp | undefined {
  if (!isFirebaseConfigured()) {
    return undefined
  }

  if (!app) {
    app = initializeApp(firebaseConfig)
  }

  return app
}

export function getFirebaseAnalytics(): Promise<Analytics | undefined> {
  if (analytics) {
    return Promise.resolve(analytics)
  }

  if (analyticsPromise) {
    return analyticsPromise
  }

  const firebaseApp = getFirebaseApp()
  if (!firebaseApp || !firebaseConfig.measurementId) {
    return Promise.resolve(undefined)
  }

  analyticsPromise = isSupported()
    .then((supported) => {
      if (!supported) {
        return undefined
      }

      analytics = getAnalytics(firebaseApp)
      return analytics
    })
    .catch(() => undefined)

  return analyticsPromise
}

export function initFirebase(): FirebaseApp | undefined {
  const firebaseApp = getFirebaseApp()

  if (firebaseApp && import.meta.env.PROD) {
    void getFirebaseAnalytics()
  }

  return firebaseApp
}

export { firebaseConfig }
