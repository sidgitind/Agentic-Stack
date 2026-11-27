# The Agentic Software Development Stack (Agentic SDLC)

> **A curated, living taxonomy of git repositories, tools, frameworks, and cognitive skills across every stage of AI-agent software engineering.**  
> Live visualizer at [stack.evolvpm.com](https://stack.evolvpm.com)

---

## Why This Stack Exists

Traditional software engineering tools focus on syntax, linting, and human code review.  
In **agentic software development**, the bottleneck has moved upstream and downstream:

1. **Spec Gaps (Upstream):** 50–60% of all software defects originate in the spec. AI coding agents build exactly what you write — including omissions, undefined timeouts, and missed error states. Fixing them after release costs 60–100x more.
2. **Context Evaporation (Midstream):** Raw conversational prompts disappear across turns. Agents need version-controlled, machine-readable task files (`OpenSpec`) and AST call-graphs (`codegraph`).
3. **Execution Brittle (Downstream):** Agents generate code quickly, but without non-functional quality gates (NFQ contracts, WCAG contrast audits, hoisting rules), runtime defects escape to production.

This repository maps the entire lifecycle into 6 distinct phases.

---

## The 6 Lifecycle Stages

```
[1. Problem & Positioning]
        │
[2. Spec Engineering & Filing]
        │
[3. Spec Interrogation & Sparring]  <-- The Quality Gate
        │
[4. Agent Orchestration & Execution]
        │
[5. Verification & Guardrails]
        │
[6. Distribution & Local LLM Offload]
```

### 1. Problem & Positioning
* **Copywriting Classic (Ogilvy):** Direct-response advertising principles for positioning and headlines.
* **IDEO Human-Centered Design:** Progressive disclosure and user constraint mapping.
* **Delta-4 Friction Model:** Kunal Shah threshold: does the change create an irreversible 4+ point improvement?

### 2. Spec Engineering & Filing
* **OpenSpec:** Standardized spec lifecycle (`proposal` → `requirements` → `design` → `tasks` → `implementation`).
* **PRD & Spec Schema Contracts:** Machine-readable JSON/Markdown specifications preventing prompt loss.
* **Context Boundary Maps:** Mapping token blast radius and file dependencies before coding begins.

### 3. Spec Interrogation & Sparring (The Missing Quality Gate)
* **The Sparring Persona Library (10 Personas):**
  * *Product Strategy:* Amazon PM (PR/FAQ, Working Backwards), Google PM (Scale, 10x metrics), Apple Narrative PM (Radical simplicity), Meta MoveFast PM (Two-way doors, reversibility), Enterprise B2B PM (Procurement, buying group dynamics).
  * *Architecture:* System Architect (Blast radius, schemas, concurrency), UI/UX Interaction Critic (State transitions, TDZ, layout).
  * *Resilience & Contracts:* QA NFQ Enforcer (Timeout budget, failure shape, state write policy, token boundary, error visibility), Adversarial Critic (Zero-trust checks).

### 4. Agent Orchestration & Execution
* **Multi-Agent Orchestrators:** `gstack` (Multi-agent engineering harness), `Superpower` (TDD, subagents, review loops), `Cavecrew` (Investigator, Builder, Reviewer).
* **Context & Indexing:** `context-mode` (Keeps terminal traces and logs out of LLM tokens), `codegraph` (AST graph navigation), `projectmem` (Cross-session memory ledger).

### 5. Verification & Guardrails
* **Caveman Code Review:** Terse one-line PR/diff reviews: Location, Problem, Fix.
* **Readability & WCAG Auditor:** Headless Playwright automated WCAG 2.1 AA accessibility audits.
* **JavaScript TDZ & Scope Enforcer:** Static hoisting guard preventing runtime `ReferenceError` crashes.
* **Ponytail Build Discipline:** Lazy senior engineer ladder: YAGNI → Reuse → Stdlib → Native Platform → Minimal Code.

### 6. Distribution & Local LLM Offload
* **Local LLM Engine:** LM Studio / Ollama (`Qwen 2.5 14B`) offload for video scripts, timestamps, and deep-dive packs.
* **Multi-Platform Distribution:** Automated generation of LinkedIn PDF carousels, 1080x1350 infographics, and Shorts scripts.
* **Structured SEO Entity Schema:** Generates `@graph` JSON-LD schemas for high-authority indexing.

---

## How to Edit and Contribute

1. All tools, repos, and descriptions are maintained in **[`STACK.md`](./STACK.md)**.
2. Edit `STACK.md` directly.
3. The interactive Markmap at `stack.evolvpm.com` dynamically updates on push.

---

## Running Locally

Simply open `index.html` in any modern web browser, or serve with:

```bash
npx serve .
```

---

*Curated by [Siddharth](https://linkedin.com/in/siddjosh) — Founder of [EvolvPM](https://evolvpm.com).*
