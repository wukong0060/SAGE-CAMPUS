# ADR-0001: Modular monolith and portable frontend

- Status: Accepted for Foundation 0.1.0
- Date: 2026-12-07

## Context
SAGE CAMPUS is a personal academic platform initially maintained by one developer. It needs a responsive web frontend, an Android app, a persistent academic data model and AI-assisted learning. The developer machine has limited resources, so local model hosting and a microservice fleet are poor initial choices.

## Decision
- Use a modular monolith for the application.
- Use Next.js App Router, React and TypeScript for the frontend.
- Use Next.js static export so the same `out/` assets can be hosted on the web and packaged by Capacitor.
- Use Capacitor 8 for Android packaging.
- Plan Supabase/PostgreSQL for auth, data and file storage.
- Put privileged AI and database actions behind authenticated Edge Functions.

## Consequences
- Shared web/mobile frontend reduces duplicated UI work.
- Static export cannot run Next.js server actions or runtime API routes. Cloud backend functions are required for protected operations.
- Browser and Android clients must treat all local data as untrusted until synchronised and verified.
- Android device and ABI support must be tested physically.
