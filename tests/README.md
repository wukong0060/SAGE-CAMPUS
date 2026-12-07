# Test plan

No test framework is installed in Foundation 0.1.0. Do not add a dependency until the test-runner approach is approved.

## Lightweight proposal

Use Node.js built-in `node:test` and `node:assert/strict` for pure academic domain and persistence-adapter tests. Compile the focused TypeScript modules to a temporary test output directory with TypeScript, then run the compiled tests with `node --test`. This avoids introducing Jest/Vitest into the initial application solely for a small set of deterministic domain tests.

Before implementing that harness, confirm the chosen TypeScript module output and import extensions work with the repository's Node 22 baseline. Browser-only behaviour (localStorage, download flow and responsive navigation) still requires browser-level tests and manual viewport inspection.

## Foundation checks

- TypeScript compiles with strict mode.
- Desktop and mobile navigation works.
- Recovery task add/search/status changes work.
- Recovery task state survives refresh.
- Invalid or newer persisted data is preserved rather than silently overwritten.
- Legacy recovery data migrates only after schema validation.
- Pending registration is never displayed as officially confirmed.
- Course records show `TBC` rather than invented course codes or credit units.
- Static export succeeds and emits `out/`.

## Later integration checks

- RLS prevents cross-profile access.
- AI retrieval returns source and page provenance.
- AI tools cannot modify official academic records without confirmation.
- Offline sync is idempotent and conflict-safe.
