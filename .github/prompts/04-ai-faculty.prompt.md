---
name: ai-faculty
description: Implement a secure, course-aware AI faculty and structured lecture experience.
agent: agent
---

Implement Building Block 6 from `docs/development/BUILDING-BLOCKS.md` only after library and curriculum provenance are working.

Design a provider-neutral AI gateway. Frontend components must call an authenticated backend contract; never include provider secrets in static web assets or the Android package. Because this frontend is configured for static export, use a separately deployed authenticated backend or Supabase Edge Functions rather than adding Next.js server routes/actions without an explicit architecture decision.

Implement faculty role profiles for professor, teaching assistant, examiner, academic adviser and research supervisor. Build structured lesson plans, lecture sections, citations to retrieved material, interactive comprehension checks, saved progress and resume support. Start with text. Add voice adapters only after text teaching and source grounding are reliable.

The AI must distinguish official material from student notes and its own explanations, cite page/section when available, state uncertainty and refuse to invent syllabus facts or citations. When credentials/backend are absent, display an honest unavailable/configuration state; do not simulate a live AI response.

Add tests for request validation, source attribution rendering, permissions and lesson state. Run quality gates and update docs.
