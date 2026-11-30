# PROJECT_STATE: The Agentic Software Development Stack

> **Status:** Active / Production Ready  
> **Production URL:** [https://stack.evolvpm.com](https://stack.evolvpm.com)  
> **Repository:** `agentic-stack` (standalone submodule / repo hosted at `sidgitind/Agentic-Stack`)  
> **Last Updated:** 2026-11-28  

---

## 1. System Architecture & Deployment Topology

- **Delivery Mechanism:** Pure zero-build static site hosted via GitHub Pages with a custom domain `stack.evolvpm.com` configured via `CNAME`.
- **Runtime Dependencies:** Zero build steps, zero npm/Vite/Webpack bundlers.
  - `d3@7` via CDN (`https://cdn.jsdelivr.net/npm/d3@7`)
  - `markmap-view@0.18` & `markmap-lib@0.18` via CDN (`https://cdn.jsdelivr.net/npm/markmap-view@0.18`)
  - Typography: Google Fonts `Inter`, `JetBrains Mono`.
- **Single Source of Truth:** `STACK.md` is both the documentation ledger and the live runtime database parsed dynamically by `app.js`.

---

## 2. The 3-Dimensional Operating Model

The stack models the software engineering process as an executable 6-stage DAG work tree derived from `FoldMarker_Antigravity_SingleSession_Orchestrator` (`orchestrator.json` v3.2):

### Dimension 1: Engineering Workflow Path (M3 Segmented Control)
1. **All Flows (DAG):** Comprehensive pipeline showing all 6 stages and 39 tools.
2. **Feature / SPEC Flow:** Greenfield development path focused on positioning, requirements, canonical design tokens, adversarial sparring, and disciplined TDD build.
3. **BUG Fix & Re-entry Path:** Brownfield defect investigation path prioritizing AST blast radius auditing (`codegraph`), root cause isolation, change surface verification, and defect re-entry protocols.

### Dimension 2: Lifecycle Stages (M3 Filter Chips)
| # | Stage Name | Invariant Subtitle | Capability Count | Core Invariant |
|---|------------|--------------------|------------------|----------------|
| **1** | Context & Blast Radius Audit | *The Inspection Invariant* | 6 | Minimum sufficient context, mandatory AST symbol indexing before opening source files. |
| **2** | Investigation & Risk Classification | *The Root-Cause Invariant* | 6 | Mandatory defect reproduction before editing, stale code audits, LOW/MED/HIGH risk categorization. |
| **3** | Design Contract & Preview | *The Ergonomic Invariant* | 4 | WCAG 2.1 AA contrast floor, 320px mobile viewport budget, zero invented hex tokens. |
| **4** | Adversarial QA & Sparring Gates | *The Quality Invariant* | 8 | 5 NFQ non-negotiables (timeout, failure shape, write policy, token boundary, error visibility), 0 unanswered architectural vetoes. |
| **5** | Disciplined TDD Build Harness | *The Process Invariant* | 7 | TDD before code, Ponytail Ladder build discipline, smallest coherent change (max 1-2 files per turn). |
| **6** | Verification, Defect Re-entry & Architect DoD | *The Leverage Invariant* | 8 | Automated Playwright contracts, 320px visual tests, change surface consistency, Architect DoD signoff. |

### Dimension 3: Capabilities, Invariants & Authentic Repos
- **Total Capabilities:** 39 active tools, guardrails, and specialist personas.
- **Public Open-Source Repositories (21 tools):** Verified repositories with active links (e.g. `openspec/openspec`, `sparring-ai/sparring`, `garrytan/gstack`, `tokless/codegraph`, `microsoft/playwright`, `cucumber/cucumber-js`, `roohe/agentic-super-skills`, `pa11y/pa11y`, `eslint/eslint`, `mcp-servers/context-mode`, `projectmem`, `lmstudio-ai`).
- **Internal Protocols & Chassis Scripts (18 tools):** Clearly marked as `Internal Protocol` or `Project Chassis Script` with `#` fallback to prevent dead links.

---

## 3. Ergonomics & Google Material 3 Design Contract

The interface adheres strictly to IDEO Human-Centered Design principles and Google Material Design 3 (M3) specifications:

1. **Full-Width M3 Segmented Control:**
   - Spans edge-to-edge with 3 equal touch targets (`All Flows`, `Feature Spec`, `Bug Fix`).
   - Clean Material 3 typography with zero non-Material clutter (no geometric dot/diamond/triangle icons).
   - Resilient on 320px viewports with zero clipping or text truncation.
2. **Auto-Centering M3 Filter Chips Track:**
   - 100% full-width horizontal scrolling track (`All Stages (6)` and Stages 1–6).
   - Smooth auto-centering on tap: `chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })`.
   - Right-side gradient fade hint signaling scrollability on mobile devices.
3. **M3 Eyebrow Section Headers:**
   - Replaced fragile floating circular number badges with clean M3 Eyebrows:
     `[STAGE 01] [The Inspection Invariant] [6 capabilities]`
   - Followed by clean, semantic bold `<h2>` titles that wrap naturally on small screens without text collisions.
4. **Resilient Blueprint Drawer:**
   - Constrained to `max-height: 48vh; overflow-y: auto; overflow-x: hidden;`.
   - Collapses to a single-column layout on mobile screens (`<= 640px`) to prevent viewport overflow.
5. **Living Proof & Case in Point:**
   - Features a Hero Guidance card explaining that this web application itself was built following this exact 6-stage lifecycle (Blast Radius Audit → IDEO M3 Contract → Adversarial Sparring → TDD Verification).

---

## 4. File Layout & Component Roles

```
agentic-stack/
├── CNAME           # Custom domain mapping: stack.evolvpm.com
├── STACK.md        # Living database & contributor schema guide (39 capabilities)
├── index.html      # Shell markup, M3 control rail, dual view layout (Cards vs Tree)
├── style.css       # EvolvPM Light Theme, M3 tokens, responsive rules (down to 320px)
├── app.js          # App controller: Markdown parser, Markmap D3 auto-collapse, search, HUD
├── README.md       # Public repository overview
├── SETUP.md        # Local development instructions (e.g. npx serve .)
└── PROJECT_STATE.md# Canonical system state & continuity ledger
```

---

## 5. STACK.md Parser Schema Contracts

`app.js` parses `STACK.md` using the following regex contracts:
- **Stage Level:** `## <num>. <title> (<invariant>)`
- **Stage Blueprint Block:** `### Stage Blueprint & Invariants` followed by 5 mandatory fields:
  - `- **Manual Mode:**`
  - `- **AI Mode (Why Tooling Warranted):**`
  - `- **The Hand-Holder to AI:**`
  - `- **Non-Negotiable Invariants:**`
  - `- **Target Personas:**`
- **Category Level:** `### <Category Name>`
- **Tool Item:** `- [<Name>](<URL>) `[<Tag>]` - **Repo:** `<repo-slug>` - **Target Persona:** <Persona> - **When to Use:** <Trigger Sentence>. <Description Sentence>`
  - If `<repo-slug>` starts with `None`, `hasRepo` is set to `false`.
  - Sentence 1 of `When to Use` renders in accent blue as the trigger condition.
- **Workflow Keywords:**
  - `Bug Fix`: `debug`, `bug`, `root cause`, `risk`, `adversarial`, `qa`, `architect`, `re-entry`, `playwright`, `codegraph`, `memory`, `projectmem`, `consistency`, `change surface`, `stale`.
  - `Feature Spec`: `spec`, `openspec`, `design`, `token`, `copywriting`, `ogilvy`, `persona`, `preview`, `gstack`, `superpower`, `tdd`, `protocol`.

---

## 6. Operational Rules & Gotchas for Future Sessions

1. **NO AUTOMATIC GIT PUSH:** Agents are strictly prohibited from executing `git push`. The user reviews git diffs and pushes manually.
2. **Zero-Build Requirement:** Do not introduce build dependencies, bundlers, or package.json requirements that would break static GitHub Pages deployment.
3. **TDZ Scope Safety:** In `app.js`, declare all state variables (`let`, `const`) at the top of scope before any functional block or DOM hook runs.
4. **HTML Comments Safe in STACK.md:** Any comment block formatted as `<!-- ... -->` is safely bypassed by `app.js` and ignored by Markmap D3.
