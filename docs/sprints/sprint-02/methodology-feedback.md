---
gse:
  type: methodology-feedback
  sprint: 2
  created: "2026-12-10"
  status: exported
---

# Sprint 2 — Methodology Feedback

<!-- Target: docs/sprints/sprint-02/methodology-feedback.md -->
<!-- Created by /gse:compound Axe 2 (Step 2.4, option 1). -->
<!-- This is the AUTHORITATIVE format — compound.md references this template. -->

## Summary

_PlantWater sprint 2 shipped the MVP (v0.1.0, deployed live) with 6 methodology observations
grouped into 3 themes. The two headline frictions were the **protect-main guardrail vs. the
course's direct-commit habit** and a **tautological performance test** that a green suite could
not catch. Route: **local export only** — `github.enabled: false`, so ticket options were hidden._

## Observations grouped by theme

### Theme 1: git-guardrail ergonomics

**Observation:** The GSE-One protect-main hook blocked a direct commit to `main`. The course
material describes small documentation/rename changes as direct commits, but the guardrail
required routing them through a short branch merged with `--no-ff`. The methodology and the
course narrative conflict on this point for small, low-risk edits.

**Source:** conversation during /gse:deliver; `docs/sprints/sprint-02/plan-summary.md`
(activity flow); `docs/sprints/sprint-01/compound.md` (same lesson first surfaced in sprint 1).

**User quote** (if relevant): *(paraphrase)* "the course says commit the rename directly, but the
hook won't let me."

**Proposed improvement:** Document — in the method and in course-facing material — that *any*
change touching `main`, including documentation, rides a short branch + `--no-ff` merge (or
`/gse:task --quick`). Turn the guardrail from a surprise into the expected workflow.

---

### Theme 2: build reproducibility (Dockerfile cache-bust)

**Observation:** The Dockerfile `ARG SOURCE_COMMIT` cache-bust warning recurred across deploy
builds. The build arg is declared but never referenced in a `RUN` step, so the image layer cache
does not invalidate deterministically — a silent stale-image risk that is easy to ignore because
it is only a warning.

**Source:** conversation / activity_history during /gse:deliver; `docs/sprints/sprint-02/release.md`.

**Proposed improvement:** Ship a recipe (reference `ARG SOURCE_COMMIT` inside the build `RUN`, or
expose a dedicated cache-bust env var) and add a review check so an unreferenced ARG warning is
treated as an actionable finding rather than noise.

---

### Theme 3: test-evidence & verification rigour

**Observation:** A green suite can still guard nothing. RVW-003 showed REQ-101's `< 200 ms`
budget was timed on a pure in-memory filter (tautological); RVW-001 showed a design contract line
("never throws; corrupt DB → empty") was neither implemented nor tested; RVW-002/004 showed
comments and test names that overstated what the code/tests actually did (`[AI-INTEGRITY]`).

**Source:** `docs/sprints/sprint-02/review.md` (RVW-001, RVW-002, RVW-003, RVW-004).

**Proposed improvement:** Add explicit review checklist items: (a) a performance test must
exercise the real path, not a proxy; (b) a documented "never throws / corrupt input → empty"
contract must be implemented **and** covered by a test; (c) time/date computations must name and
use one clock; (d) comments and test names must not overstate behaviour.

## Totals

- **Observations collected:** 6
- **Themes produced:** 3
- **Severity split:** 1 HIGH / 3 MEDIUM / 2 LOW
- **Route chosen:** local export
- **Tickets proposed to upstream** (if applicable): none — `github.enabled: false`; ticket options hidden per compound §2.3.

## Next steps

- `/gse:integrate` Axe 1 — route the lessons into `review.custom_checks` and the two pool backlog items.
- Re-run `/gse:compound Axe 2` after a few sprints to check whether the git-guardrail and
  build-reproducibility themes repeat; if `github.enabled` is turned on, re-propose the themes
  upstream.
