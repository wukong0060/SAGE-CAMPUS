# Supabase migrations

No production schema is installed yet. The first migration should define profiles, institutions, programmes, sessions, semesters, courses, course components, enrolments and document provenance. Add RLS policies in the same change as each student-owned table. Never create a table that stores student data without an owner-scoping policy and tests.
