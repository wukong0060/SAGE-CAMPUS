# SAGE CAMPUS — Building Blocks and Delivery Order

The product is built as a modular monolith: one application, clear domain boundaries, shared data contracts and server-side integration points.

## Block 0 — Baseline and repository health

- Inspect every existing source and configuration file.
- Install dependencies and commit a lockfile.
- Run typecheck, lint and production build; record baseline failures before fixing them.
- Confirm static export and Capacitor configuration agree.
- Establish repeatable local setup instructions.

**Done when:** a clean checkout can install, type-check, lint and build using documented commands.

## Block 1 — Application shell and navigation

- Responsive campus shell, navigation and page structure.
- Consistent design tokens and accessible components.
- Real loading, empty and error states.
- No dead buttons or misleading connected-service indicators.

**Done when:** every visible navigation destination opens a real page/state, keyboard navigation works and phone/desktop layouts are usable.

## Block 2 — Academic domain and local repository

- Typed entities for institution, programme, academic session, semester, course, course component, enrolment and recovery item.
- Status/provenance enums.
- Repository interface with local implementation for the current development release.
- Versioned persistence, validation and migration handling.
- Seed only the explicitly known student context; mark unverified academic details as pending.

**Done when:** student can create/edit courses and registration states, reload and retain data, and the UI never treats a submitted/unreflected registration as confirmed.

## Block 3 — Academic registry and recovery workflow

- Course list, course detail and course component detail.
- Separate theory and practical components where the institution's actual structure confirms this.
- Recovery tasks with owner, evidence, next action, due date and status.
- Search, filtering and status transitions.

**Done when:** student-specific practical issues can be tracked without inventing official outcomes.

## Block 4 — Digital library

- Course-linked folders and document metadata.
- Upload validation, progress, file size/type limits and private access boundaries.
- Document viewer and page-level source references.
- Extraction pipeline interface; add actual PDF/DOCX/PPTX parsers only after evaluating library support and test fixtures.
- Large files must use object/file storage, not localStorage.

**Done when:** documents can be securely associated with courses and source provenance is retained. Parsing must be labelled unavailable until implemented.

## Block 5 — Curriculum intelligence

- Versioned curriculum map: course → learning outcomes → topics → subtopics → prerequisites.
- Link every imported fact to an official/student-provided source and verification status.
- Conflict review when sources disagree.
- Topic sequencing and student-visible coverage status.

**Done when:** a student can inspect the origin and verification state of every curriculum element.

## Block 6 — AI faculty and lecture studio

- Provider-neutral AI gateway interface.
- Authenticated backend/Edge Function contract; no secrets in frontend.
- Faculty roles: professor, teaching assistant, examiner, academic adviser and research supervisor.
- Course-aware lesson plans and structured lectures.
- Source-grounded retrieval with citations and clear uncertainty.
- Interactive checks for understanding and persisted lesson progress.
- Audio/TTS/STT adapters after text teaching is reliable.

**Done when:** with a real backend configured, a course-based lecture can be generated from verified materials, delivered in sections, checked and resumed. Without credentials, show an honest configuration state, not simulated AI.

## Block 7 — Assignments and assessment engine

- Practice assignment templates and transparent rubrics.
- Question bank with validated question types and answer keys.
- Timed practice quizzes and mock examinations.
- Marking, feedback, attempt history and remedial recommendations.
- Clear distinction between SAGE-generated practice and institution-issued work.

**Done when:** a complete practice cycle runs from assignment creation to submission, deterministic grading where possible and feedback.

## Block 8 — Research centre

- Research brief and question definition.
- Source discovery adapter and source register.
- Citation metadata and bibliography export.
- Literature comparison and evidence table.
- Draft workspace with claim-to-source traceability.
- Data Science notebook integration evaluation.

**Done when:** every cited source is traceable and no reference is invented when search fails.

## Block 9 — Practical laboratories

- Experiment catalogue mapped to course outcomes.
- Equipment and concept preparation.
- Simulations with explicit simulated-data labels.
- Observation records for real lab sessions.
- Report builder based on actual observations.

**Done when:** simulated values cannot be mistaken for measurements from a real experiment.

## Block 10 — Academic intelligence

- Configurable grading scale from verified regulations.
- GPA/CGPA engine with unit tests and documented formula.
- Official results separate from estimates and practice marks.
- Learning mastery, revision plan and workload/risk indicators.

**Done when:** calculations are tested against hand-worked cases and rule provenance is visible.

## Block 11 — Android and offline reliability

- Capacitor Android project and repeatable build steps.
- ARM32/ARM64 compatibility review.
- Offline saved notes, lessons and flashcards.
- Conflict-safe sync and explicit sync status.
- Notification, background audio and file access tests on the actual phone.

**Done when:** physical-device test evidence exists for the supported Android configuration.

## Delivery rule

Work on one block or one clearly scoped sub-block at a time. Do not start the next block until the current block's acceptance criteria and quality gates are documented.
