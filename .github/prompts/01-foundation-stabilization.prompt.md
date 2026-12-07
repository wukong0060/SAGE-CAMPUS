---
name: foundation-stabilization
description: Inspect and stabilise the SAGE CAMPUS 0.1.0 starter before adding new features.
agent: agent
---

You are working in the SAGE CAMPUS repository. Read `.github/copilot-instructions.md`, `README.md`, `docs/PRODUCT-SPEC.md`, `docs/architecture/ARCHITECTURE.md`, `docs/ROADMAP.md` and `docs/development/BUILDING-BLOCKS.md` before editing.

## Objective
Complete Building Block 0 and the smallest safe part of Block 1. Do not attempt to build the entire product in one pass.

## Required workflow
1. Inspect the complete project tree and important configuration/source files. Report any conflict between docs, package scripts, Next.js configuration, static export and Capacitor configuration.
2. Check the installed Node/npm versions. Install dependencies with the package manager already selected by the repository; create and commit its lockfile. Do not change framework versions unless a real compatibility/security reason is verified.
3. Run the existing typecheck, lint and production build before editing. Record baseline results.
4. Fix the actual baseline problems without suppressing TypeScript/ESLint errors or weakening build checks.
5. Review the existing dashboard implementation. Preserve its visual direction and working recovery-board behaviour. Improve only clear accessibility, responsive and navigation defects.
6. Confirm every visible navigation item leads to a real page or clearly labelled available/planned state. Remove inert controls or wire them to actual behaviour.
7. Add/update tests for important local academic data utilities if a test setup is present. If none exists, propose the lightest suitable setup before adding dependencies.
8. Update README and `docs/ROADMAP.md` with truthful status.
9. Run typecheck, lint and build again. Report exact command results.

## Hard constraints
- Do not integrate Supabase, OpenAI or other paid services in this task.
- Do not fabricate course codes, credit units, semester dates, grades, official institutional regulations or student records.
- Do not create fake AI replies or pretend an integration is connected.
- Do not create a public multi-user product.
- Do not add a 3D campus, animation-heavy landing page or unnecessary dependencies.
- Do not change static export architecture without documenting an ADR and explaining the Android impact.

## Acceptance criteria
- Clean install works from the lockfile.
- Typecheck, lint and production build pass.
- The application starts locally using documented commands.
- Dashboard and academic recovery board work at desktop and 360px mobile widths.
- Persistent data is not silently lost on reload.
- All unknown academic values remain explicitly unverified.

When complete, stop and provide the final report required by `.github/copilot-instructions.md`. Do not silently continue to later blocks.
