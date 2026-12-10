---
gse:
  type: requirement
  sprint: 1
  branch: null
  status: approved
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-001]
    implements: []
    decided_by: [DEC-001, DEC-002]
---

# Requirements — PlantWater (sprint 1)

> Source: the project card `docs/project.md` (one user, one problem). Full mode.
> ID convention: REQ-001..REQ-099 functional, REQ-101..REQ-199 non-functional.

## Functional Requirements

### REQ-001 — Add a plant

- **Feature:** plantcare
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Type:** functional
- **Actor:** the plant owner
- **Capability:** record a plant with a name and a watering interval (in days)
- **Rationale:** the app needs the plants it tracks
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given name "Fern" and interval 7, when I add the plant, then it appears in the list.
  2. Given an empty name, when I add the plant, then it is refused with an error and nothing is stored.
  3. Given interval 0 (or negative, or not a whole number), when I add the plant, then it is refused with an error.
- **Traces:** derives_from (TASK-001) | tested_by (TST-001, TST-002) | supersedes (—) | superseded_by (—)

### REQ-002 — See which plants are due

- **Feature:** plantcare
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Type:** functional
- **Actor:** the plant owner
- **Capability:** see the plants that are due for watering today
- **Rationale:** "what needs water today" is the whole point of the app
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given a plant watered 8 days ago with interval 7, when I open the app, then it appears in the due list.
  2. Given a plant watered today with interval 7, when I open the app, then it is not in the due list.
  3. Given a plant watered 6 days ago with interval 7, when I open the app, then it is not yet due (boundary: days-since < interval).
- **Traces:** derives_from (TASK-001) | tested_by (TST-003, TST-004) | supersedes (—) | superseded_by (—)

### REQ-003 — Water a plant

- **Feature:** plantcare
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Type:** functional
- **Actor:** the plant owner
- **Capability:** mark a plant as watered today
- **Rationale:** clear the plant from the due list until its next interval
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given a due plant, when I water it, then its last-watered date becomes today and it leaves the due list.
  2. Given a plant already watered today, when I water it again, then the date stays today (idempotent — no error).
- **Traces:** derives_from (TASK-001) | tested_by (TST-005) | supersedes (—) | superseded_by (—)

### REQ-004 — PlantWater state survives a reload

- **Feature:** plantcare
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Type:** functional
- **Actor:** the plant owner
- **Capability:** find the same plants, intervals and last-watered dates after reopening the app
- **Rationale:** a tracker that forgets is useless
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given 2 plants with one watered, when the page is reloaded, then the same plants and due list are shown.
  2. Given the server restarts, when I reopen the app, then the state is unchanged (data lives in SQLite, not the browser).
- **Traces:** derives_from (TASK-001) | tested_by (TST-006) | supersedes (—) | superseded_by (—)

## Non-Functional Requirements

### REQ-101 — The list and due computation are fast

- **Feature:** plantcare
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Type:** non-functional
- **Category:** performance
- **Metric:** time to compute the due list for 100 plants
- **Target:** < 200 ms
- **Measurement:** automated timing of the due-list derivation over 100 seeded plants
- **Priority:** Should
- **Traces:** derives_from (TASK-001) | tested_by (TST-007) | supersedes (—) | superseded_by (—)

## Open questions (resolved at REQS)

- **Which "today"?** → the **server's** current calendar date (the app is server-backed and single-user; one clock, no client timezone ambiguity). Recorded as DEC-003.
- **Interval granularity?** → **whole days only** (integer ≥ 1). No hours/weeks.
- **Watering twice in one day?** → allowed and **idempotent**: watering sets the date to today; a second watering the same day changes nothing.

## Retired Requirements

_None yet._

## Traceability Matrix

| Req ID  | Feature   | Since    | Design | Tests        | Status | Superseded by |
|---------|-----------|----------|--------|--------------|--------|---------------|
| REQ-001 | plantcare | sprint 1 |        | TST-001..002 | draft  | —             |
| REQ-002 | plantcare | sprint 1 |        | TST-003..004 | draft  | —             |
| REQ-003 | plantcare | sprint 1 |        | TST-005      | draft  | —             |
| REQ-004 | plantcare | sprint 1 |        | TST-006      | draft  | —             |
| REQ-101 | plantcare | sprint 1 |        | TST-007      | draft  | —             |

## Quality Coverage Matrix

| Quality Dimension | Covered? | Requirements | Gaps / Deferred |
|-------------------|----------|--------------|-----------------|
| Functional        | yes      | REQ-001..004 | — |
| Performance       | yes      | REQ-101      | Only the due-list derivation is bounded |
| Reliability       | yes      | REQ-004      | Server restart covered by SQLite persistence |
| Usability         | partial  | REQ-001..003 | Error-message wording not specified |
| Security          | no       | —            | Single-user, one server, no accounts — accepted |
| Accessibility     | no       | —            | Deferred to a later sprint |
