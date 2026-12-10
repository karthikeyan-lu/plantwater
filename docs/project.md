# PlantWater — someone with houseplants sees which plant to water today

A person who keeps a few houseplants records when each was last watered and gets a
short "water these today" list, so no plant is forgotten.

## User

A person who keeps a handful (3–10) of houseplants at home and is not a plant expert.

## Problem

She forgets which plants are due for watering, so some dry out and others get
over-watered. There is no single place that says "what needs water today".

## Requirements

2 to 4 requirements, each with one concrete example a test can check.

- **Add a plant** — name required (1–50 characters) and interval in days must be a
  positive whole number. Example: `("Fern", 7)` → accepted; `("", 7)` → refused;
  `("Fern", 0)` → refused.
- **Due list** — a plant is *due* when the days since its last watering is at least its
  interval. Example: watered 8 days ago with interval 7 → due; watered 1 day ago with
  interval 7 → not due.
- **Water a plant** — watering sets its last-watered date to today, so it leaves the due
  list. Example: water Fern (due) → Fern no longer due.
- **Survives a reload** — plants, their intervals and their last-watered dates persist.
  Example: add 2 plants and water one, reload → the same state is shown.

## Out of scope

The ideas I do not build now (they go to the backlog): accounts / multiple users,
photos, push notifications or e-mail reminders, a watering history with charts, a plant
species database, optimal seasonal watering rules.

## Open questions

Questions I cannot answer yet; answer them during the sprints:

- Is "today" the browser's local date, or the server's date?
- Is the interval in whole days only (not hours/weeks)?
- Can a plant be watered more than once in the same day (should it matter)?

## Technology

The TypeScript course stack (Vite + React + Node/Express + SQLite, `node:sqlite`) —
guide: `~/ai4se/ai4se-kit/starters/webapp-ts/STACK.md`. Chosen to reuse the React skills
practised on CalcApp.

## Demo

About 6 minutes: add two plants (one watered long ago → due, one watered today → not due),
show the due list, water the due one and show it leaves the list, reload the page to prove
persistence, show one GSE-One Gate decision, and tell one lesson learned.

## Milestones

Card ready before the stack · on days 5 and 6, short sprints of about 3 complexity points,
each delivered and pushed · day review at the end of day 5 · last delivery at the closure
of day 6.
