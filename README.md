# POITX 3D — Website

Public landing page and account access for POITX 3D.

- Built with Vite and TypeScript.
- English and Persian interface.
- Hosted with GitHub Pages.
- Supabase Auth handles email/password registration, sign-in, email verification, and password recovery.
- Google OAuth requires provider credentials to be configured in Supabase.
- The interactive 3D workspace is still in development; the visual preview is conceptual.

## Local development

npm install
npm run dev

## Production build

npm run build

The build output is generated in dist/. See AUTH_SETUP.md for the Supabase configuration required for production authentication.
