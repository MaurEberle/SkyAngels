# Sky Angels Web

Landingpage für Sky Angels: Vite, React, TypeScript, SCSS, shadcn/ui und Firebase Hosting.

## Entwicklung

```bash
npm install
npm run dev
```

Die App läuft lokal unter `http://localhost:5173`.

## Umgebungsvariablen

Kopiere `.env.example` nach `.env` und ersetze die Platzhalter:

- Firebase-Web-Config (`VITE_FIREBASE_*`)
- Cloud-Function-URL (`VITE_FIREBASE_FUNCTIONS_URL`)
- Empfänger-Adresse (`VITE_CONTACT_EMAIL`)

Ohne echte Keys bleibt das Kontaktformular im Platzhalter-Modus (Validierung + Toast, kein Versand).

## Deployment (Firebase Hosting)

1. Firebase-Projekt anlegen und Hosting aktivieren.
2. In `.firebaserc` `YOUR_FIREBASE_PROJECT_ID` ersetzen.
3. Einmalig anmelden:

```bash
npx firebase login
npx firebase use YOUR_FIREBASE_PROJECT_ID
```

4. Bauen und ausrollen:

```bash
npm run deploy
```

Das entspricht `npm run build` plus `firebase deploy --only hosting`.

### Optional: E-Mail-Function

```bash
cd functions
npm install
```

SMTP-Platzhalter in der Function-Umgebung setzen (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `CONTACT_EMAIL`) und danach:

```bash
npm run deploy:functions
```

### CI

`.github/workflows/firebase-hosting.yml` deployt bei Push auf `main`. Secrets:

- `FIREBASE_SERVICE_ACCOUNT`
- `FIREBASE_PROJECT_ID`
