# Decision Journal

<!-- Append DEC-NNN entries below. Gate/Inform: full format. Auto-tier: logged in decisions-auto.log. -->
<!-- Target: .gse/decisions.md -->
<!-- This is the AUTHORITATIVE format — spec §11 and activities reference this template. -->

## Format

Each DEC-NNN entry follows this canonical structure — the single DEC format; activities and spec §11.2 — Format follow it. The `sprint:` field is REQUIRED — it lets `/gse:compound` Axe 2 filter entries by sprint.

### DEC-NNN — <Short title>

- **Sprint:** {NN}                           <!-- integer sprint number; `null` for pre-sprint-1 decisions (e.g., Intent Capture, Adopt Mode choices) -->
- **Type:** scope-shaping | architectural | methodology-deviation | behavioral | cosmetic
- **Tier:** Gate | Inform | Auto             <!-- per spec §P7 — Risk-Based Decision Classification -->
- **Date:** YYYY-MM-DD
- **Activity:** /gse:<activity>                <!-- the activity that raised the decision -->
- **Branch:** <branch name>                  <!-- optional -->
- **Decision:** <what was decided, one sentence>
- **Context:** <why this decision was needed — the situation that prompted it>
- **Options considered:** <if Tier=Gate: list the options presented to the user; otherwise: "not applicable (Inform/Auto tier)">
- **Chosen:** <the selected option>          <!-- Tier=Gate only -->
- **Excluded alternative:** <choice-Gates with P8 consequence analysis only: the credible option deliberately NOT offered + exclusion reason (spec §P8 — anti-framing rule); omit this line otherwise>
- **Rationale:** <why this option was chosen — link to requirements, constraints, or trade-offs>
- **Consequence horizon:**                   <!-- choice-Gates with P8 analysis: the CHOSEN option's horizons only; omit otherwise -->
  - **Now:** <immediate effect>
  - **3 months:** <medium-term effect>
  - **1 year:** <long-term effect>
- **Reversibility:** High cost | Medium cost | Low cost   <!-- Tier=Gate; omit otherwise -->
- **Review trigger:** <when to revisit this decision>     <!-- optional -->
- **Traces:**                                <!-- optional, lists of related artefact IDs -->
  - derives_from: [OQ-NNN | REQ-NNN | DES-NNN | ...]
  - impacts: [DES-NNN | TASK-NNN | ...]
  - supersedes: [DEC-NNN]
- **Status:** draft | accepted | superseded
- **Decided by:** user | agent

<!-- Begin DEC entries below this line. Entries are appended chronologically. -->

### DEC-001 — Adopt annotation: new artefacts only

- **Sprint:** null
- **Type:** methodology-deviation
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:go (adopt)
- **Decision:** Annotate only GSE-One-created artefacts; leave the course starter files untouched.
- **Context:** The project starts from the TypeScript course stack (starter code, README, STACK.md) plus the project card. Adding frontmatter to the starter would create noise and diverge from the template.
- **Options considered:** Annotate all existing .md · New artefacts only · Skip entirely
- **Chosen:** New artefacts only
- **Rationale:** same choice as on CalcApp (DEC-001 there); the starter stays pristine and re-pullable.
- **Reversibility:** Low cost
- **Status:** accepted
- **Decided by:** user

### DEC-002 — Mode = Full

- **Sprint:** null
- **Type:** methodological
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:go (mode selection)
- **Decision:** Run the mini-project in **Full** mode.
- **Context:** Complexity signals: persistence (node:sqlite), CI/CD (Dockerfile), existing tests, React+Express dependencies → Full is the methodology's recommendation.
- **Options considered:** Full (recommended) · Lightweight · Discuss
- **Chosen:** Full
- **Rationale:** matches the signals and the course ("the cycle you ran on CalcApp"); gives REQS/REVIEW/COMPOUND.
- **Reversibility:** Low cost
- **Status:** accepted
- **Decided by:** user

### DEC-003 — "Today" is the server's calendar date

- **Sprint:** 1
- **Type:** architectural
- **Tier:** Inform
- **Date:** 2026-12-10
- **Activity:** /gse:reqs
- **Decision:** The reference "today" for the due computation is the **server's** calendar date (ISO, day granularity).
- **Context:** REQ-002 needs a single definition of "today"; the app is server-backed (SQLite) and single-user, so one clock suffices and avoids client-timezone ambiguity.
- **Rationale:** one source of time; deterministic and easily tested. The alternative (the browser's local date) would make tests environment-dependent.
- **Reversibility:** Medium cost — would move the comparison to the client
- **Traces:**
  - derives_from: [REQ-002]
- **Status:** accepted
- **Decided by:** user
