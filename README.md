# Adebowale Adeyinka Portfolio

Personal portfolio for Adebowale Adeyinka, built with React 19, TypeScript, Vite 8, Tailwind CSS 4, Framer Motion, and Supabase.

- Production: https://ykthedev.vercel.app
- Admin sign-in: https://ykthedev.vercel.app/admin/login
- Admin dashboard: https://ykthedev.vercel.app/admin
- Repository: https://github.com/Ade405/ykthedev

## Local Setup

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

Open `http://127.0.0.1:5173`. Copying `.env.example` creates an optional public frontend configuration. If no Supabase values are set, the portfolio uses bundled content and direct email/WhatsApp enquiry fallbacks.

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_EMAIL=
```

Never place passwords, OAuth client secrets, Supabase service-role keys, or email-provider keys in `VITE_` variables or commit `.env`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite locally |
| `npm run lint` | Run Oxlint |
| `npm run build` | Type-check and create `dist/` |
| `npm run preview` | Preview the production build |

## Reference Guides

- [Admin and Google sign-in](docs/ADMIN_AUTH.md)
- [Deployment and releases](docs/DEPLOYMENT.md)

## Cloud Setup

Supabase migrations live in `supabase/migrations/` and must be applied in numeric order. Migration `003_admin_user_uid.sql` requires the owner account to already exist in Supabase Auth. Migration `004_education_certificates.sql` adds certificate URL fields and seeds the Strategic Planning in the AI Age certificate. Migration `005_admin_login_rate_limit.sql` adds the server-backed five-attempt-per-hour admin login throttle.

The `send-enquiry` Edge Function is deployed from `supabase/functions/send-enquiry/`. Configure `RESEND_API_KEY`, `ENQUIRY_RECIPIENT_EMAIL`, `ENQUIRY_SENDER_EMAIL`, and `ALLOWED_ORIGIN` only in Supabase Edge Function secrets.

Vercel owns production and preview deployments. GitHub Actions performs lint and build checks. Configure public `VITE_` values in Vercel for each environment; GitHub Environment variables are not passed to Vercel automatically.

## Security and Version Control

- `.env`, `.env.*`, `node_modules/`, and `dist/` are excluded from Git.
- `main` is the production branch and requires the **Lint and build** status check.
- Work on short-lived feature branches and open pull requests into `main`.
- If a real secret was committed or shared, rotate it with the provider rather than relying only on deletion.
