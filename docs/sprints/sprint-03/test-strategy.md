---
gse:
  type: test
  sprint: 3
  branch: null
  carried_from: 2
  status: seeded
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-001]
    implements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-101]
---

# Test Definitions — PlantWater (sprint 3)

> **Seeded by `/gse:compound` Step 4.5 — Sprint Consolidation.** Carried over from sprint 2:
> only the `## Test Strategy` and `## Test Data` sections. TST definitions stay in the sprint
> where they were written (`docs/sprints/sprint-01/test-strategy.md` for TST-001..TST-007); the
> first activity that edits this file sets `status: draft`.

## Test Strategy

Validation-first, test-driven. Each requirement's acceptance criteria become a named test.
Levels for this stack (Vitest):

- **unit** — pure derivations (the due computation) in `server/` or a shared module: fast, no I/O.
- **integration (API)** — the Express routes via supertest against an in-memory SQLite database.
- **integration (UI)** — React pages with `src/api` mocked.

No mocking of the database engine: the stack uses `node:sqlite`, and tests open a fresh
in-memory DB per suite (the starter already does this).

- **Framework:** Vitest.
- **Coverage target:** Statements ≥ 90 % on the code written (the stack starter's demo is replaced).
- **Rationale:** validation-first — the REQ acceptance criteria (Given/When/Then) are the
  future validation tests; the pure `due.ts` seam makes the boundary cases (REQ-002) cheap to test.
- **Revisit when:** the domain gains a security-sensitive or async/streaming path, or a HIGH
  quality gap appears (a new level or tool would be warranted).
- **Note:** a performance test must exercise the real derivation path, not an in-memory proxy (RVW-003).

## Test Data

| Dataset        | Purpose                              | Location |
|----------------|--------------------------------------|----------|
| in-memory DB   | per-suite isolated SQLite            | tests/api.test.ts |
| 100-plant set  | REQ-101 timing                       | tests/ (derivation) |
| fixed clock    | deterministic "today" (server date)  | tests/ (inject the date) |
