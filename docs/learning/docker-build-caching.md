---
id: LRN-003
artefact_type: learning
title: "Docker build caching — why an unreferenced ARG warns"
topic: docker-build-caching
sprint: 2
status: done
mode: contextual
trigger: contextual
related_activity: /gse:deliver
author: agent
created: "2026-12-10"
traces:
  triggered_by: [TASK-002, TASK-003]
  derives_from: []
---

# Docker build caching — how your project keeps the image fresh

## Key Concepts

Docker rebuilds a layer only when its inputs change. A build argument (`ARG SOURCE_COMMIT`) that is
declared but never *used* inside a `RUN` step does not change any layer input — so the cache-hit
stands and the warning fires. The analogy: renaming a folder does not change the files inside it, so
the photocopier just reuses yesterday's copy.

## How This Applies to Your Project

Your deploy image is built from the Dockerfile in this repo. The recurring
`ARG SOURCE_COMMIT` cache-bust warning in sprint 2 signals that the commit id is not referenced in a
build step, so a new commit can silently reuse a stale layer. The fix is to reference
`ARG SOURCE_COMMIT` inside the build `RUN` (or expose a dedicated cache-bust env var) so the layer
invalidates deterministically. This is captured as a review check so a silent cache-hit cannot ship.

## Quick Reference Card

| Concept | Summary |
|---------|---------|
| Layer cache | A rebuild happens only when a layer's inputs change. |
| ARG must be used | An `ARG` only busts the cache if a `RUN` references it. |
| Symptom | "Unused build ARG" warning on every deploy. |
| Fix | Reference the ARG (or a cache-bust env) in the build step. |
