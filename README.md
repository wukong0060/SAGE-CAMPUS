# SAGE CAMPUS

**The Personal AI University** — a school-aware academic workspace for structured lectures, assessments, research, practical preparation and degree progress.

> Foundation 0.1.0 is an early interactive frontend. AI providers, cloud authentication, official university integrations and authoritative academic records are not connected yet. Institution, programme and course records are intentionally left unconfigured in the public starter.

## Foundation features

- Responsive desktop and mobile campus shell.
- Installable-web-app manifest and basic offline app-shell caching.
- Configurable institution, programme and academic level profile.
- Course registry with explicit unverified statuses.
- Academic recovery board with local task persistence.
- Clearly labelled planned modules for AI faculty, research, labs, assignments and records.

## Stack

- Next.js 16.5 / React 19.3.1 / TypeScript
- Capacitor 8.6.3 for Android packaging
- CSS design system (no UI framework dependency)
- Supabase/PostgreSQL and server-side AI integration are planned, not yet connected.

## Requirements

- Node.js 22+
- npm 10+
- For Android builds: Android Studio and Android SDK. Capacitor 8 supports Android API 24+.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Type-check and production build

```bash
npm run typecheck
npm run lint
npm run build
```

The production build uses Next.js static export and writes the site to `out/` for web hosting and Capacitor packaging.

## Create the dedicated GitHub repository

1. Create a new **private** repository named `SAGE-CAMPUS` under your account. Leave it empty (do not add a README, license or `.gitignore`).
2. Extract this archive on your Windows PC.
3. Open PowerShell in the extracted `SAGE-CAMPUS` folder.
4. Run `./PUSH-TO-GITHUB.ps1` and paste the new repository URL when prompted.

## Android setup

After installing dependencies and the Android SDK:

```bash
npx cap add android
npm run cap:sync
npm run cap:android
```

Do not commit signing keys, local SDK paths or secrets. Android builds must be tested on a physical Android 11 device before calling device support verified.

## Security boundaries

- Never put model provider API keys or Supabase service-role keys in browser code, `.env` files prefixed with `NEXT_PUBLIC_`, or the Android bundle.
- AI requests and privileged database operations must go through authenticated server-side endpoints or Supabase Edge Functions.
- Apply Row Level Security to every student-owned table.
- Keep official results separate from AI estimates and practice scores.
- Keep student-entered data separate from information verified against university sources.

## Project status

See `docs/ROADMAP.md`, `docs/architecture/ARCHITECTURE.md` and `docs/research/COMPETITIVE-RESEARCH.md`.

## GitHub Copilot development

Project-wide agent rules are in `.github/copilot-instructions.md`. Run the prompts in `.github/prompts/` sequentially, beginning with `01-foundation-stabilization.prompt.md`. See `docs/development/BUILDING-BLOCKS.md` and `docs/development/COPILOT-WORKFLOW.md`.
