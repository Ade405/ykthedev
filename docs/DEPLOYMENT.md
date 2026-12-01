# Deployment and Release

## Hosting

Production is hosted on Vercel at `https://ykthedev.vercel.app`. Vercel's Git integration creates preview deployments for pull requests and deploys `main` to production when the project is connected to this repository.

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Vite
- SPA routing/rewrite rules: `vercel.json`

Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_ADMIN_EMAIL` in the Vercel project's environment settings for Production and Preview as appropriate. These are frontend values; Vite includes `VITE_` variables in browser output. Do not put server secrets there.

GitHub Environment variables are not automatically passed to Vercel. The GitHub Actions workflow currently performs CI only and does not deploy to Vercel; Vercel's Git integration owns deployment.

## Continuous Integration

`.github/workflows/ci.yml` runs for pull requests targeting `main` and pushes to `main`. It installs with `npm ci`, then runs `npm run lint` and `npm run build`. PRs also receive a Vercel preview check when the Vercel Git integration is active.

The `main` branch is protected: the **Lint and build** status check is required, pull requests are required, and force-pushes/deletion are blocked. No second-person approval is required for the single-maintainer workflow.

## Release Process

1. Create a short-lived branch from `main`, such as `feat/new-case-study` or `fix/admin-redirect`.
2. Make a focused change and run `npm run lint` and `npm run build` locally.
3. Push the branch and open a pull request against `main`.
4. Wait for GitHub Actions and Vercel preview checks. Review the preview for UI/routing changes.
5. Merge the pull request. Vercel deploys the updated `main` branch to production.

## Supabase Release Order

For a new Supabase project, apply `001_initial_schema.sql`, `002_seed_data.sql`, `003_admin_user_uid.sql`, `004_education_certificates.sql`, and `005_admin_login_rate_limit.sql` in numeric order. Provision the owner in Supabase Auth before applying migration 003; it requires a matching Auth user. Migration 004 adds certificate PDF links and seeds the Strategic Planning in the AI Age record. Do not merge/deploy code that requires migrations 003 or 004 until the production Supabase migrations have been applied.

Keep Edge Function secrets such as `RESEND_API_KEY` in Supabase Function secrets. Do not put them in GitHub variables, Vercel frontend variables, or committed env files.

## Local Build

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

Fill the optional public Supabase variables in `.env` only if local auth/CMS connectivity is needed. `.env` is ignored by Git. Run `npm run lint` and `npm run build` before opening a PR.
