# Architecture

## System shape
Use a modular monolith for the application and a small set of managed backend services. Avoid microservices until there is a demonstrated scaling or team boundary that justifies them.

## Client surfaces
- Next.js App Router frontend.
- Static export for the browser/PWA and Capacitor web asset bundle.
- Capacitor 8 Android wrapper.
- IndexedDB for structured offline data in later milestones; localStorage is currently limited to the small recovery-board prototype.

## Backend boundaries
- Supabase Auth: identity and sessions.
- PostgreSQL: academic records and metadata.
- Supabase Storage: private student documents.
- Supabase Edge Functions: authenticated AI orchestration and privileged actions.
- AI provider adapter: model-independent interface for tutoring, embeddings, speech and evaluation.

The static client must not contain model API keys, service-role keys or privileged database credentials. Do not implement protected actions as client-side-only trust decisions.

## Domain modules
1. Identity and student profile
2. Institution and curriculum registry
3. Academic calendar and enrolment
4. Course learning and curriculum map
5. Digital library and document ingestion
6. AI faculty and conversations
7. Lectures and lesson progress
8. Assessments and rubrics
9. Laboratories and experiment logs
10. Planner and tasks
11. Research projects and citations
12. Academic records and analytics

## AI orchestration
- Resolve the user's course and current topic.
- Retrieve only documents the user is allowed to access.
- Prefer authoritative course materials over general web material.
- Carry citation metadata (document, page, section, URL, publication/version date).
- Label unsupported answers and missing sources.
- Use allowlisted tools with explicit schemas.
- Require user confirmation for academic-record mutations.
- Log model, prompt version, retrieved sources and tool actions where appropriate.

## Platform compatibility
Next.js static export writes to `out/`; Capacitor uses `out/` as `webDir`. Static export cannot provide Next.js server actions or runtime server routes. All authenticated AI and privileged operations must therefore call a separate backend such as Supabase Edge Functions.

Capacitor 8 supports Android API 24+. SAGE must still verify 32-bit ABI packaging and WebView behaviour on the target Android 11 phone before promising device compatibility.
