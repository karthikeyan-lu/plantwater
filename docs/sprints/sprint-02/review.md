---
gse:
  type: review
  sprint: 2
  branch: gse/sprint-02/feat/mvp
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-002, TASK-003]
    implements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-101]
---

# Review — PlantWater MVP (sprint 2)

## Method

Read-only review of the branch diff `main..gse/sprint-02/feat/mvp` (9 files), judged against
STACK.md, the card, sprint-01 `reqs.md`/`test-strategy.md` and sprint-02 `design.md`.
Perspectives: code-reviewer · test-strategist · architect · security · ux.

## Verdict

**Fix required.** 8 findings — 1 HIGH, 2 MEDIUM, 5 LOW. The implementation is largely faithful
to the requirements and design; two `[AI-INTEGRITY]` tags flag comments/test names that
overstate what the code/tests do. Security clean (parameterised SQL, no secrets).

### HIGH findings

- **RVW-001 [HIGH]** (architect/code-reviewer · server/app.ts:43-46) — the design contract
  "load: never throws; corrupt DB → empty list (REQ-004)" is not implemented: `GET /api/plants`
  has no `try/catch`, so a corrupt/absent `plants` table throws and Express returns an HTML 500.
  No test covers it. **Status:** fixed.

### MEDIUM findings

- **RVW-002 [MEDIUM] [AI-INTEGRITY]** (server/app.ts:17-19) — `today()` returns the **UTC** date
  while DEC-003/reqs say the **server's local** date, and the comment claims the latter.
  **Status:** fixed.
- **RVW-003 [MEDIUM]** (tests/due.test.ts:26-38) — TST-007 times a pure in-memory filter with a
  200 ms budget → tautological; does not exercise the real path or guard REQ-101. **Status:** fixed.

### LOW findings

- **RVW-004 [LOW] [AI-INTEGRITY]** (tests/api.test.ts:65-78) — TST-005's name claims idempotency
  but both water calls use the same pinned day, so it cannot discriminate idempotent from
  overwrite. **Status:** fixed (renamed to what is checked).
- **RVW-005 [LOW]** (tests/api.test.ts:86-108) — TST-006 covers DB reopen, not the REQ-004 AC1
  "page reloaded" clause (no UI remount test). **Status:** fixed.
- **RVW-006 [LOW]** (src/api.ts:22,29) — `res.json()` on a non-JSON body masks the real error.
  **Status:** fixed.
- **RVW-007 [LOW]** (tests/api.test.ts:47) — the 50-char upper bound of REQ-001 is only tested
  from the failing side. **Status:** fixed.
- **RVW-008 [LOW]** (src/App.tsx:66) — `Water ${name}` aria-label is not unique for duplicate
  names. **Status:** fixed.

## Process note

The feature branch predates `main`'s `7d11961` (sprint-02 design + PLN-002 state); they are
reconciled at DELIVER.
