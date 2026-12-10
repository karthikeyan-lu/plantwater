---
id: LRN-001
artefact_type: learning
title: "Protected main — why your commits ride a branch"
topic: git-guardrails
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

# Git guardrails — how your project protects `main`

## Key Concepts

`main` is the project's reference branch — the version that is always meant to work. GSE-One's
**protect-main** guardrail refuses commits made *directly* on `main`, so every change is made on a
short branch and then merged. This is the same idea as proofreading on a draft before printing the
final copy: the branch is the draft, `main` is the printed copy.

## How This Applies to Your Project

In sprint 2 a docs/rename change could not be committed directly to `main` — the hook blocked it.
It was routed through a short `gse/sprint-02/...` branch and merged with `--no-ff`. Your feature
branches follow the same rule: `gse/sprint-02/feat/mvp` was merged `--no-ff` into `main`
(`6466d95`) and tagged `v0.1.0`. When the change is genuinely tiny (≤ 1 point, nothing
security-sensitive), `/gse:task --quick` is the sanctioned shortcut — it still lands via a merge,
never a direct commit on `main`.

## Quick Reference Card

| Concept | Summary |
|---------|---------|
| protect-main | Direct commits to `main` are blocked by a hook. |
| The workflow | Any change → short branch → `--no-ff` merge into `main`. |
| Small change? | Use `/gse:task --quick`; still merges, never commits on `main`. |
