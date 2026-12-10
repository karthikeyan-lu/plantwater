---
gse:
  type: release
  sprint: 2
  version: v0.1.0
  tag: v0.1.0
  commit: 6466d95
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    implements: [TASK-002, TASK-003]
---

# Release v0.1.0 — PlantWater MVP

## Overview

The first shippable increment: PlantWater lets you record houseplants with a watering
interval, see which are **due today**, and mark one as watered. It runs on the course
TypeScript stack (React + Express + `node:sqlite`), one container, no new dependencies.

## What's New

- **Plants API** — `GET /api/plants` (with a `due` flag), `POST /api/plants` (validated),
  `POST /api/plants/:id/water` (idempotent). (TASK-002)
- **PlantWater page** — a list with a "due today" highlight, an add form, and a Water button
  per plant. (TASK-003)
- **Due derivation** — a pure `isDue(lastWatered, intervalDays, today)` on the server's **local**
  date (DEC-003).

## Quality Summary

| Metric | Value |
|--------|-------|
| Tests | **15 / 15 passing** (api · due · App) |
| Build (`vite build` + `tsc`) | green |
| Review findings | 8 raised (1 HIGH) · **8 fixed** |
| New dependencies | none |

## Known Issues

- REQ-004 AC1 "page reloaded" is covered by an API/DB test plus a UI remount test (RVW-005).
- Duplicate plant names are allowed; the Water button disambiguates by id (RVW-008).

## Sprint History

- **Goal:** MVP. **Delivered:** TASK-002 (3) + TASK-003 (2) = 5 pts.
- **Commits:** `feat/mvp` (3 commits) merged `--no-ff` into `main` (`6466d95`); tagged **v0.1.0**.
