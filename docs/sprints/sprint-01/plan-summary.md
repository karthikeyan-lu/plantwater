---
gse:
  id: PLN-001
  type: plan-summary
  sprint: 1
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Sprint 1 — plan summary (archived at delivery)

## Goal

Formalise the PlantWater requirements (plan + requirements only, per the course's typical
first sprint).

## Mode and budget

- **Mode:** Full
- **Budget:** total 3 · consumed 3 · remaining 0 pts

## Tasks delivered

| Task | Type | Pts | Status |
|------|------|-----|--------|
| TASK-001 | requirement | 3 | done |

## Activity flow

completed: collect · assess · plan · reqs · tests · deliver
skipped: design · preview · produce · review · fix (requirements-only sprint)

## Outcome

- `docs/sprints/sprint-01/reqs.md`: REQ-001..REQ-004 (must) + REQ-101 (should), each with
  testable Given/When/Then acceptance criteria; the card's open questions resolved (DEC-003:
  server date).
- `docs/sprints/sprint-01/test-strategy.md`: TST-001..TST-007 (validates REQ-001..004/101).
- **No shippable code increment** — the app still runs the stack starter; no version tag.

## Carry-forward

- Sprint 2 builds the PlantWater MVP (schema + API + page + the TST-001..007 tests) and is the
  first shippable increment.
