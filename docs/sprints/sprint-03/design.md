---
gse:
  type: design
  sprint: 3
  branch: null
  carried_from: 2
  status: seeded
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-002, TASK-003]
    implements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-101]
    decided_by: [DEC-003]
---

# Design — PlantWater (sprint 3)

> **Seeded by `/gse:compound` Step 4.5 — Sprint Consolidation.** Carried over from sprint 2:
> only the six **system overview** sections below. **DES- decisions** are per sprint and are NOT
> carried — they stay in `docs/sprints/sprint-02/design.md`. The first activity that edits this
> file sets `status: draft`.

## Architecture Overview

_Carried over from sprint 2._

Follows the TypeScript course stack (STACK.md): a React page (`src/`) built by Vite, an
Express JSON API (`server/app.ts`), and a SQLite database via `node:sqlite` (`server/db.ts`).
One container (ARM64, 512 MB). The client talks to the server **only** through `src/api.ts`.
"Today" is the **server's** date (DEC-003).

## Component Diagram

_Carried over from sprint 2._

```mermaid
graph TD
  Page[src/App.tsx — PlantWater page] --> Api[src/api.ts]
  Api --> App[server/app.ts — JSON API]
  App --> Db[server/db.ts — schema + queries]
  Db --> Sqlite[(node:sqlite: plants)]
  App --> Due[server/due.ts — pure due derivation]
```

## Interface Contracts

_Carried over from sprint 2._

```
server.due.isDue(lastWatered: string, intervalDays: number, today: string): boolean
  - pure; due ⇔ (today − lastWatered) in whole days ≥ intervalDays   (REQ-002, DEC-003)

GET  /api/plants                      → 200 [{ id, name, intervalDays, lastWatered, due }]
POST /api/plants { name, intervalDays } → 201 { plant } | 400 { error }   (REQ-001)
POST /api/plants/:id/water            → 200 { plant } | 404 { error }     (REQ-003)
  - watering sets lastWatered = server today; idempotent (REQ-003 AC2)
  - load: never throws; corrupt DB → empty list (REQ-004) — implemented + tested (RVW-001)
```

`src/api.ts` is the only client module that calls these routes; the page imports it.

## Data Model

_Carried over from sprint 2._

`plants` table (created with `CREATE TABLE IF NOT EXISTS` in `openDb`, `server/db.ts`):

| Column        | Type    | Rules |
|---------------|---------|-------|
| `id`          | INTEGER | PRIMARY KEY AUTOINCREMENT |
| `name`        | TEXT    | NOT NULL, 1–50 chars (validated in the API) |
| `interval_days` | INTEGER | NOT NULL, ≥ 1 (whole days) |
| `last_watered` | TEXT   | ISO `YYYY-MM-DD`, the server date when watered |

Never drop/rename a table that holds server data (STACK.md rule). The starter's demo `items`
table is replaced by `plants`.

## Shared State

_Carried over from sprint 2._

| Name | Scope | Mechanism | Traces |
|------|-------|-----------|--------|
| plants | API + page | SQLite `plants` table via `server/db.ts` | REQ-001..004 |
| today  | API + due | the server's calendar date | REQ-002, DEC-003 |

## Technology Choices

_Carried over from sprint 2._

No new dependencies (React + Express + `node:sqlite` already in the stack). The due derivation
is a small pure module so it can be unit-tested (TST-003/004) and timed (TST-007).

## Open Questions

_Open **design** questions needing resolution. Structured entries auto-consumed by the **activity-entry scan** (spec P6); resolution fields stay empty until the question is resolved. On carry-over to the next sprint, only `status: pending` questions are kept._

_None pending._
