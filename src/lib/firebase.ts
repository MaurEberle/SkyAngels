import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics'
import { initializeApp, type FirebaseApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? '',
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
