---
gse:
  type: release
  sprint: 1
  version: none
  tag: none
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    implements: [TASK-001]
---

# Sprint 1 — requirements delivered (no version tag)

## Overview

Sprint 1 is a **requirements-only** sprint for the PlantWater mini-project. It delivers the
formal requirements and the test strategy; it changes no application code, so it produces
**no shippable increment** and is **not tagged**.

## Delivered

- **REQ-001..REQ-004** (must) and **REQ-101** (should) — `docs/sprints/sprint-01/reqs.md`.
- **TST-001..TST-007** — `docs/sprints/sprint-01/test-strategy.md`.
- Decision **DEC-003** — "today" is the server's calendar date.

## Known limits

- The stack starter's demo (`items`) is still what the container serves until sprint 2 builds
  the PlantWater feature.

## Sprint history

- **Goal:** formalise requirements. **Delivered:** TASK-001 (3 pts). **Tagged:** no.
- **Next:** sprint 2 — build the MVP (add plant · due list · water), tests TST-001..007.
