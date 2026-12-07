# Product specification

## Product
SAGE CAMPUS is a personal AI university for one student at launch. It complements the student's real institution; it is not an accredited university, official student information system or replacement for the institution's portal.

## Product goals
1. Deliver coherent, syllabus-aligned teaching across the degree.
2. Convert verified course materials into lessons, assignments, practice tests and revision resources.
3. Maintain a trustworthy academic record with evidence and provenance.
4. Support research, coding, laboratory preparation and project work.
5. Work across desktop web, installable PWA and Android.
6. Help the student identify gaps and improve learning without fabricating official grades or requirements.

## Non-goals for Foundation 0.1.0
- No unofficial scraping or automation of the university portal.
- No claim that AI-generated tasks are lecturer-issued assignments.
- No automatic official grade submission.
- No AI answers for live graded work where assistance is prohibited.
- No public multi-tenant SaaS administration yet.

## Initial persona and context
- Institution: user-configured
- Programme: user-configured
- Level: user-configured
- Session and semester: pending confirmation from official documents
- Goal: First-Class performance

## Core learning lifecycle
1. Import the authoritative course outline and learning outcomes.
2. Build a versioned curriculum map with source provenance.
3. Diagnose prerequisites and prior knowledge.
4. Generate a structured lesson plan.
5. Deliver a lesson using text, visuals and optional audio.
6. Insert formative questions and wait for learner responses.
7. Assign practice work tagged by learning outcome.
8. Assess against a transparent rubric.
9. Identify misconceptions and schedule remediation.
10. Reassess with spaced and cumulative practice.

## Trust labels
- Officially verified: supported by a current institutional source.
- Student-provided: entered by the student, not independently checked.
- Pending verification: evidence is incomplete or conflicting.
- AI-generated: produced by the system and not an official academic instruction.

## Foundation acceptance criteria
- Campus dashboard loads at desktop and phone widths.
- Navigation works across all Foundation sections.
- Recovery tasks can be searched, added and moved through states.
- Recovery tasks persist in local browser storage.
- Course statuses visibly distinguish submitted-but-unverified from confirmed registration.
- No UI implies that AI faculty or external integrations are already connected.
- Static export produces the `out/` directory.
