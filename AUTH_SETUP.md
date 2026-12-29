# POITX 3D — Account setup

The public site includes an account page at /auth.html. Authentication is powered by the Supabase project named **POITX**.

## Included account flows

- Email/password registration and sign-in
- Email confirmation and resend
- Password reset and password update
- Persistent browser session
- Google OAuth UI (provider setup is still required)
- English/Persian UI and light/dark theme

Passwords are handled by Supabase Auth. POITX 3D does not store raw passwords.

## Supabase project

- Project ref: pluaxxyzpmwossdyoucp
- Project URL: https://pluaxxyzpmwossdyoucp.supabase.co
- The browser uses a Supabase publishable key. This key is designed for public clients; never use a service_role key or a secret key in frontend code.

## Required Supabase Dashboard settings

1. Open Supabase Dashboard → project **POITX** → Authentication → URL Configuration.
2. Set the Site URL to:
   https://bizercontact-png.github.io/poitx3d-site/
3. Add these Redirect URLs:
   - https://bizercontact-png.github.io/poitx3d-site/auth.html
   - https://bizercontact-png.github.io/poitx3d-site/**
4. Open Authentication → Providers → Email and confirm that email/password sign-up is enabled.
5. Email confirmation is expected to remain enabled. The site shows an email-verification state until the address is confirmed.

### Google sign-in (optional)

The Google button is wired to Supabase OAuth, but Google OAuth will not work until a Google OAuth web client is configured.

1. In Google Cloud Console, create an OAuth client ID for a Web application.
2. Add this exact Authorized redirect URI in Google Cloud:
   https://pluaxxyzpmwossdyoucp.supabase.co/auth/v1/callback
3. In Supabase Dashboard → Authentication → Providers → Google, enable Google and enter the Google Client ID and Client Secret.
4. Save the provider settings. Never put the Google Client Secret in this GitHub repository or browser code.

## Email delivery limits

The default Supabase email service is intended for testing and is currently rate-limited to 2 emails per hour on a best-effort basis. This applies to signup confirmations and password resets. A production launch should use a custom SMTP provider; check its pricing before choosing one.

## Deployment

- GitHub Actions builds the Vite site and deploys the dist/ directory to GitHub Pages on pushes to main.
- Supabase public URL and publishable key are configured in src/supabase.ts.
- No Firebase settings or Firebase SDK are required.

## Security boundaries

- Never commit Supabase service_role keys, secret API keys, Google OAuth client secrets, or database passwords.
- Do not store raw passwords in Postgres tables or browser storage.
- The current signed-in view is an account-status screen; the 3D workspace and protected application data are not implemented.
- Any future application tables exposed through the Data API must have Row Level Security enabled and policies reviewed. Hiding UI in the browser is not authorization.

## Cost

The browser integration uses the Supabase publishable key and is compatible with the project's free plan. Usage limits, project pausing rules, and email delivery restrictions still apply. Do not upgrade or enable paid services without reviewing their costs first.
