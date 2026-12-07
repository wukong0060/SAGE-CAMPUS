---
name: academic-registry
description: Build typed academic entities, course management and recovery workflows.
agent: agent
---

Implement Building Blocks 2 and 3 in `docs/development/BUILDING-BLOCKS.md` only after Block 0 is green.

First inspect existing domain code and tests. Design typed entities and a repository boundary for institution, programme, academic session, semester, course, course component, enrolment and recovery tasks. Use stable IDs, ISO timestamps, explicit provenance/status labels and versioned local persistence. Add runtime validation and migration behaviour. Keep course code, credits, grades, semester dates and assessment weights nullable until supported by user evidence or official documents.

Build course list/detail views and a usable recovery workflow with create, edit, filter, search and state transitions. Preserve the distinction between submitted registration, portal-unreflected registration, pending verification and officially confirmed registration. Do not infer a carryover or exam eligibility from missing practical registration.

Add unit tests for domain validation, persistence migration and academic status transitions. Do not connect a backend or add AI in this task. Run all quality gates and update docs.
