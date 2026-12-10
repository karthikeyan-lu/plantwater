---
gse:
  type: capitalize
  sprint: 1
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Capitalization — Sprint 1 (PlantWater, requirements)

## Axe 1: Project Capitalization

### What went well
- The project card (`docs/project.md`) gave a clean source for REQ-001..004; the requirements
  were written straight from its examples, so each REQ had a concrete testable case.
- Open questions were resolved early (DEC-003: server date), removing the biggest ambiguity
  before any code.

### What could be improved
- The first sprint hit the **must-REQ coverage guardrail** at DELIVER because the test strategy
  had not been written yet. Lesson: for a requirements sprint, run TESTS `--strategy` in the
  same sprint so the acceptance criteria become TST artefacts before delivery.

### Lessons learned
- **Guardrail discovery is real:** GSE-One's protect-main hook blocks direct commits to `main`.
  Route documentation and similar small changes through a short branch + `--no-ff` merge.

### Patterns / best practices
- Card → REQs with Given/When/Then → TST strategy is a cheap, high-value first sprint for a new
  project.

### Technical debt
- None yet (no code written).

## Axe 2: Methodology Capitalization

- One observation: the DELIVER coverage guardrail fires on a requirements-only sprint unless the
  test strategy is included. Suggest the course's "first sprint = plan + requirements" wording
  pair with "…+ test strategy" explicitly. (local export)

## Axe 3: Competency Capitalization

- Practised: starting a project from a course stack, adopting it into Full mode, REQS elicitation,
  and the branch+merge guardrail workflow.
