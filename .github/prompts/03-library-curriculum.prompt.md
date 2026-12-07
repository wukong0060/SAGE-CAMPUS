---
name: library-curriculum
description: Build course-linked document library and provenance-aware curriculum mapping.
agent: agent
---

Implement Building Blocks 4 and 5 from `docs/development/BUILDING-BLOCKS.md` after the academic registry is stable.

Create a course-linked library with document metadata, upload validation, clear progress/error states, private access boundaries and source provenance. Do not store large files in localStorage. Choose IndexedDB only for appropriate offline caches; use object/file storage for durable uploads once a real backend is configured. If file parsing is not integrated, state that clearly instead of showing fabricated extracted content.

Build a curriculum map linking course, learning outcomes, topics, subtopics and prerequisites. Every curriculum item must carry provenance and a trust state: official_verified, student_provided, pending_verification or ai_generated. Add conflict review instead of silently choosing between inconsistent source documents.

Add fixtures and tests for metadata, provenance, duplicate documents and conflicting curriculum sources. Do not invent institution-specific course requirements. Run quality gates and update documentation.
