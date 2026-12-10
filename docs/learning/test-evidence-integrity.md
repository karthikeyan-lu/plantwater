---
id: LRN-002
artefact_type: learning
title: "Test evidence integrity — when a green test guards nothing"
topic: test-evidence-integrity
sprint: 2
status: done
mode: contextual
trigger: reactive
related_activity: /gse:review
author: agent
created: "2026-12-10"
traces:
  triggered_by: [TASK-002]
  derives_from: [RVW-003]
---

# Test evidence integrity — how your project proves behaviour

## Key Concepts

A test only counts as evidence when it exercises the real code path. If a performance test times a
stand-in (an in-memory filter) instead of the real derivation, it stays green no matter how slow the
real path becomes — it is **tautological**: it asserts something that is true by construction. The
analogy: weighing a cardboard model of your luggage instead of the luggage itself.

## How This Applies to Your Project

In sprint 2, REQ-101's `< 200 ms` budget was first checked by timing a pure in-memory filter
(RVW-003) — the test always passed and guarded nothing. It was fixed to exercise the real due-list
derivation. The same sprint showed two more integrity traps: a design contract
("never throws; corrupt DB → empty") that was never implemented or tested (RVW-001), and comments
or test names that overstated behaviour (RVW-002, RVW-004). All are now review checklist items in
`review.custom_checks`.

## Quick Reference Card

| Concept | Summary |
|---------|---------|
| Real path | A test must run the code under test, not a proxy. |
| Contracts count | A documented contract is a testable obligation, not prose. |
| Names must match | A test name/comment may not claim more than the test checks. |
| Evidence | Green ≠ proven; ask "what would make this test fail?" |
