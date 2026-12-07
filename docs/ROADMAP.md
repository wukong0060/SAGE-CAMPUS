# Roadmap

## Foundation 0.1.0 stabilization status

The starter UI and project documentation exist. Foundation stabilization is **in progress**, not complete.

- [x] Inspect starter source, configuration and architecture constraints.
- [x] Remove misleading inactive notification/help affordances from the shell.
- [x] Add visible keyboard focus styles and a narrow-phone layout refinement.
- [x] Add schema-versioned recovery-board persistence with validation and a safe legacy migration.
- [x] Preserve unsupported/corrupt saved data and require an explicit backup-and-replace action.
- [x] Strict-compile the academic and local-persistence modules with the available TypeScript compiler.
- [x] Smoke-test default state, save/load, validated legacy migration and preservation of corrupt/newer schemas.
- [ ] Generate and commit the npm lockfile (blocked in the current execution environment because `registry.npmjs.org` cannot be resolved).
- [ ] Run dependency-backed typecheck, lint and production build.
- [ ] Verify the desktop and 360px mobile experience in a browser.

The source-only academic utilities can be checked with the globally available TypeScript compiler, but that does not replace the full application quality gates.

## 0.1.0 — Foundation (current)
- Responsive campus shell and design system.
- Profile context and initial course registry.
- Recovery board with local persistence.
- PWA manifest and offline shell cache.
- Project architecture and research documentation.

## 0.2.0 — Academic intelligence and library
- Supabase project and migrations.
- Auth, profile, institutions, programmes, sessions, semesters and courses.
- File upload, document metadata, extraction jobs and source/page provenance.
- Curriculum outline import and manual verification workflow.

## 0.3.0 — AI faculty and lecture studio
- Server-side AI gateway / Edge Function.
- Specialist teaching profiles.
- Course-aware retrieval with citations.
- Lecture plans, lesson player, formative checks and lesson progress.
- Text-to-speech and speech input behind provider adapters.

## 0.4.0 — Assessment centre
- Question bank and versioned question schemas.
- Practice assignment generator.
- Timed mock exams, rubric-based marking and feedback.
- Clear separation of practice work and official coursework.

## 0.5.0 — Research and laboratories
- Research source discovery and citation manager.
- Literature review workspace.
- Physics, hardware and Data Science practical preparation.
- Experiment logs that distinguish real observations from simulations.
- Sandboxed coding / notebook integration evaluation.

## 0.6.0 — Academic intelligence
- Configurable grading rules from verified handbook.
- GPA/CGPA calculations with test coverage.
- Study planner, mastery and revision scheduling.
- Academic risk and workload dashboards.

## 0.7.0 — Android and offline hardening
- Capacitor Android project.
- Device testing on Android 11 / ARM32.
- Offline lessons, flashcards and read-only course materials.
- Background audio and notification capabilities where supported.
- Sync queue, conflict handling and backup/restore.

## 1.0.0 — Personal university release
- End-to-end security, data export and restore tests.
- Accessibility and performance review.
- Verified onboarding and course import.
- Stable release checklist and documented limitations.
