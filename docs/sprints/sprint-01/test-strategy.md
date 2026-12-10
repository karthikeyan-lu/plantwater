---
gse:
  type: test
  sprint: 1
  branch: null
  status: approved
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-001]
    implements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-101]
---

# Test strategy — PlantWater (sprint 1)

## Approach

Validation-first, test-driven. Each requirement's acceptance criteria become a named test.
Levels for this stack (Vitest):

- **unit** — pure derivations (the due computation) in `server/` or a shared module: fast, no I/O.
- **integration (API)** — the Express routes via supertest against an in-memory SQLite database.
- **integration (UI)** — React pages with `src/api` mocked.

No mocking of the database engine: the stack uses `node:sqlite`, and tests open a fresh
in-memory DB per suite (the starter already does this).

## Tests

### TST-001 — a valid plant is accepted (REQ-001 AC1)
- **Validates:** REQ-001 · **Given:** name "Fern", interval 7 · **When:** POST /api/plants · **Then:** 201 and the plant is returned/listed. · **Level:** integration (API)

### TST-002 — an invalid plant is refused (REQ-001 AC2/AC3)
- **Validates:** REQ-001 · **Given:** empty name, or interval 0 / -1 / 1.5 · **When:** POST /api/plants · **Then:** 400 with `{error}` and nothing is stored. · **Level:** integration (API)

### TST-003 — due when days-since ≥ interval (REQ-002 AC1)
- **Validates:** REQ-002 · **Given:** last watered 8 days ago, interval 7 · **When:** the due list is computed · **Then:** the plant is due. · **Level:** unit

### TST-004 — boundary and not-due cases (REQ-002 AC2/AC3)
- **Validates:** REQ-002 · **Given:** watered today (interval 7) and watered 6 days ago (interval 7) · **When:** computed · **Then:** neither is due (days-since < interval). · **Level:** unit

### TST-005 — watering clears the plant and is idempotent (REQ-003 AC1/AC2)
- **Validates:** REQ-003 · **Given:** a due plant · **When:** POST /api/plants/:id/water (twice) · **Then:** last-watered = today after the first call, unchanged after the second; the plant is no longer due. · **Level:** integration (API)

### TST-006 — state survives (REQ-004 AC1/AC2)
- **Validates:** REQ-004 · **Given:** 2 plants, one watered · **When:** the app is reopened / the DB is reopened · **Then:** the same plants and due list are shown. · **Level:** integration (API, reopen the DB)

### TST-007 — due list is fast (REQ-101)
- **Validates:** REQ-101 · **Given:** 100 seeded plants · **When:** the due-list derivation is timed · **Then:** elapsed < 200 ms. · **Level:** performance (unit)

## Test Data

| Dataset        | Purpose                              | Location |
|----------------|--------------------------------------|----------|
| in-memory DB   | per-suite isolated SQLite            | tests/api.test.ts |
| 100-plant set  | REQ-101 timing                       | tests/ (derivation) |
| fixed clock    | deterministic "today" (server date)  | tests/ (inject the date) |

## Coverage target

Statements ≥ 90 % on the code written this sprint (the stack starter's demo is replaced).
