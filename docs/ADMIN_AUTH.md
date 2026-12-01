# Admin and Google Sign-In

This portfolio's admin area is available at `/admin`; sign-in is at `/admin/login`. Production currently uses `https://ykthedev.vercel.app/admin/login`.

## Authorization Model

- `VITE_ADMIN_EMAIL` is the only permitted admin email. It is a public frontend setting, not a password or secret.
- Supabase Auth authenticates the user. Database access is granted only when the authenticated Supabase user ID is present in `public.admin_users`.
- Migration 001 creates the email allowlist. Migration 003 binds that row to the provisioned Supabase Auth user ID.
- Public self-registration should remain disabled. Provision the owner account directly in Supabase Auth.

## Provision the Admin User

1. In Supabase Dashboard, open **Authentication → Users** and invite or create the owner account matching `VITE_ADMIN_EMAIL`.
2. Confirm the account exists before applying migration 003. That migration intentionally stops if an allowlisted email has no matching Auth user.
3. Apply migrations in order: `001_initial_schema.sql`, `002_seed_data.sql`, `003_admin_user_uid.sql`, `004_education_certificates.sql`, then `005_admin_login_rate_limit.sql`.
4. Set the same `VITE_ADMIN_EMAIL`, Supabase project URL, and publishable/anon key in local `.env` and Vercel's environment settings. Never use a service-role key in the browser.

## Configure Google OAuth in Google Cloud

1. Select or create a project in Google Cloud Console. Configure Google Auth Platform branding and audience. While the app is in testing, add the owner Gmail address as a test user.
2. Create an OAuth client ID with application type **Web application**.
3. Add these **Authorized JavaScript origins**:
   - `http://127.0.0.1:5173`
   - `http://127.0.0.1:5174` (alternate local Vite port)
   - `https://ykthedev.vercel.app`
   - The production custom-domain origin, if one is connected
4. In Supabase Dashboard, open **Authentication → Sign In / Providers → Google**. Copy the callback URL shown by Supabase. Add that exact value to Google's **Authorized redirect URIs**. It normally resembles `https://<project-ref>.supabase.co/auth/v1/callback`.
5. Enable Google in Supabase and enter the Google client ID and client secret there. The client secret belongs only in Supabase; never commit it, put it in `.env`, or create a `VITE_` variable for it.

## Configure Supabase Redirects

In **Authentication → URL Configuration**:

- Set the Site URL to `https://ykthedev.vercel.app` (or the chosen production origin).
- Allow `https://ykthedev.vercel.app/admin`.
- Allow `http://127.0.0.1:5173/admin` and `http://127.0.0.1:5174/admin` for local work.
- Add the exact custom-domain `/admin` redirect if applicable.

Use the Gmail account whose email exactly matches `VITE_ADMIN_EMAIL`, then visit `/admin/login`. The callback target is built from the current origin and `/admin`. Email/password and Google sign-in are limited to five recorded attempts per rolling hour. A verified successful sign-in clears the server and local attempt windows.

## Certificates

Open the protected admin dashboard and select **Certificates**. Use **Add Certificate** to create an education record, then upload a PDF of up to 5 MB. The uploaded file is stored in the public `portfolio-assets` bucket under `certificates/`, linked to the education record, and shown through the public Education section.

## Troubleshooting

- `redirect_uri_mismatch`: use the exact callback URL displayed in Supabase as Google's authorized redirect URI.
- Supabase reports a redirect URL is not allowed: add the app's exact `/admin` URL to Supabase URL Configuration.
- Google sign-in succeeds but the dashboard denies access: confirm the Google email matches `VITE_ADMIN_EMAIL`, provision that user in Supabase Auth, then apply migration 003.
- A missing `auth_user_id` column indicates migration 003 has not been applied to that Supabase project.
- Never share OAuth client secrets, passwords, access tokens, or service-role keys in chat, issues, or commits.
