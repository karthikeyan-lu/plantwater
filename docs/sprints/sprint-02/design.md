---
gse:
  type: design
  sprint: 2
  branch: gse/sprint-02/feat/backend
  status: approved
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [TASK-002, TASK-003]
    implements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-101]
---

# Design — PlantWater MVP (sprint 2)

## Architecture Overview

Follows the TypeScript course stack (STACK.md): a React page (`src/`) built by Vite, an
Express JSON API (`server/app.ts`), and a SQLite database via `node:sqlite` (`server/db.ts`).
One container (ARM64, 512 MB). The client talks to the server **only** through `src/api.ts`.
"Today" is the **server's** date (DEC-003).

## Component Diagram

```mermaid
graph TD
  Page[src/App.tsx — PlantWater page] --> Api[src/api.ts]
  Api --> App[server/app.ts — JSON API]
  App --> Db[server/db.ts — schema + queries]
  Db --> Sqlite[(node:sqlite: plants)]
  App --> Due[server/due.ts — pure due derivation]
```

## Data Model

`plants` table (created with `CREATE TABLE IF NOT EXISTS` in `openDb`, `server/db.ts`):

| Column        | Type    | Rules |
|---------------|---------|-------|
| `id`          | INTEGER | PRIMARY KEY AUTOINCREMENT |
| `name`        | TEXT    | NOT NULL, 1–50 chars (validated in the API) |
| `interval_days` | INTEGER | NOT NULL, ≥ 1 (whole days) |
| `last_watered` | TEXT   | ISO `YYYY-MM-DD`, the server date when watered |

Never drop/rename a table that holds server data (STACK.md rule). The starter's demo `items`
table is replaced by `plants`.

## Interface Contracts

```
server.due.isDue(lastWatered: string, intervalDays: number, today: string): boolean
  - pure; due ⇔ (today − lastWatered) in whole days ≥ intervalDays   (REQ-002, DEC-003)

GET  /api/plants                      → 200 [{ id, name, intervalDays, lastWatered, due }]
POST /api/plants { name, intervalDays } → 201 { plant } | 400 { error }   (REQ-001)
POST /api/plants/:id/water            → 200 { plant } | 404 { error }     (REQ-003)
  - watering sets lastWatered = server today; idempotent (REQ-003 AC2)
  - load: never throws; corrupt DB → empty list (REQ-004)
```

`src/api.ts` is the only client module that calls these routes; the page imports it.

## Shared State

| Name | Scope | Mechanism | Traces |
|------|-------|-----------|--------|
| plants | API + page | SQLite `plants` table via `server/db.ts` | REQ-001..004 |
| today  | API + due | the server's calendar date | REQ-002, DEC-003 |

## Technology Choices

No new dependencies (React + Express + `node:sqlite` already in the stack). The due derivation
is a small pure module so it can be unit-tested (TST-003/004) and timed (TST-007).
