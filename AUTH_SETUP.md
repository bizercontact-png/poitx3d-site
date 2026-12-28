# POITX 3D — Account setup

The public site includes an account page at `/auth.html`.

## Included account flows
- Email/password registration and sign-in
- Google sign-in (popup with redirect fallback)
- Email verification and resend
- Password reset
- Persistent browser session
- English/Persian UI and light/dark theme

Passwords are handled by Firebase Authentication. POITX 3D does not store raw passwords.

## Connect Firebase (free Spark plan)
1. Create a Firebase project and keep it on the no-cost Spark plan. Do not attach billing or upgrade.
2. Add a Web App and copy its web configuration.
3. In Firebase Console → Authentication → Sign-in method, enable Email/Password and Google.
4. In Authentication → Settings → Authorized domains, add `bizercontact-png.github.io`.
5. In GitHub, open this repository → Settings → Secrets and variables → Actions → Variables.
6. Add these four **repository variables** (they are public browser configuration values, not private server secrets):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_APP_ID`
7. Re-run the “Deploy POITX 3D to GitHub Pages” workflow, or push a commit to main.

Until these values are supplied, the registration interface is present but Firebase account actions remain disabled.

## Security boundaries
- Never put a Firebase service-account JSON file or private key in this public repository.
- Do not store passwords in Firestore or browser storage.
- The current signed-in view is an account-status screen; the 3D workspace and protected backend are not implemented.
- Any future protected backend/API must verify Firebase ID tokens server-side. Hiding UI in the browser is not authorization.

## Cost
This integration is designed for Firebase Spark. Do not enable billing. Firebase quotas and anti-abuse limits still apply.
