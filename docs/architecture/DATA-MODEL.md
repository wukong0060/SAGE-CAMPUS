# Initial data model (proposed)

## Identity and institution
- `profiles(id, display_name, timezone, created_at, updated_at)`
- `institutions(id, name, country_code, website, verification_status)`
- `faculties(id, institution_id, name)`
- `departments(id, faculty_id, name)`
- `programmes(id, department_id, name, award_level)`
- `student_programmes(id, profile_id, programme_id, entry_year, current_level)`

## Academic structure
- `academic_sessions(id, institution_id, label, start_date, end_date, source_document_id, verification_status)`
- `semesters(id, session_id, label, start_date, end_date)`
- `courses(id, programme_id, code, title, credit_units, level, description, source_document_id, verification_status)`
- `course_components(id, course_id, component_type, weight, attendance_required, description)`
- `enrolments(id, student_programme_id, semester_id, course_id, status, evidence_document_id, verified_at)`

## Learning and documents
- `learning_outcomes(id, course_id, code, description, source_reference)`
- `topics(id, course_id, parent_topic_id, title, sequence_number)`
- `documents(id, owner_profile_id, course_id, title, document_type, storage_path, source_url, version_date, verification_status)`
- `document_chunks(id, document_id, page_number, section_title, content, embedding)`
- `lessons(id, course_id, topic_id, title, objective, content_version, status)`
- `lesson_progress(id, profile_id, lesson_id, state, mastery_score, last_position, updated_at)`

## Assessments and tasks
- `assessments(id, course_id, assessment_type, origin, title, due_at, rubric_id, status)`
- `questions(id, assessment_id, question_type, prompt, options_json, answer_key_json, explanation, source_reference)`
- `submissions(id, assessment_id, profile_id, submitted_at, response_json, score, feedback, grading_status)`
- `tasks(id, profile_id, course_id, title, description, due_at, priority, state, source_type)`

## Trust and provenance
Every academic record should have a provenance state (`official_verified`, `student_provided`, `pending_verification`, `ai_generated`) or a linked evidence record. Official results, predicted grades and practice scores must remain separate domains.

All student-owned tables must include owner scoping and Row Level Security. This is a proposed schema; migrations must be reviewed and tested before production.
