# The Agentic Software Development Stack (Agentic SDLC)

> **"AI coding agents do not interpret. They do not notice the gap between what you wrote and what you meant. They build what the spec says — completely, efficiently, and silently wrong."**  
> *A curated, opinionated playbook and taxonomy of git repositories, tools, frameworks, and invariants across every stage of AI-agent software engineering.*  
> Live visualizer at [stack.evolvpm.com](https://stack.evolvpm.com)

---

## The Big Idea: The Hand-Holder to AI

The bottleneck in agentic engineering is not model intelligence. It is the lack of **invariants and hand-holders**:
* **In UI:** Without CSS token contracts and layout invariants, AI hallucinates conflicting hex codes, breaks responsive layouts at 768px, and creates micro-friction.
* **In Spec:** Without structured templates like `OpenSpec`, conversational prompts evaporate. 50–60% of all software defects originate in the spec.
* **In Process:** Without phased execution harnesses like `gstack` or `Superpower`, agents suffer from context poisoning and skip edge cases.
* **In Quality:** Without adversarial spec sparring (Amazon PM, System Architect, QA NFQ), bugs escape into production where they cost 60–100x more to fix.

This repository maps the **tools, non-negotiable invariants, and decision rules** across all 6 lifecycle stages.

---

## The 6 Lifecycle Stages & Invariants

### 1. Positioning & Problem Framing (The Value Invariant)
* **The Hand-Holder:** AI will enthusiastically build complex software for problems that don't exist. Before writing a spec, anchor the customer promise with facts, verifiable metrics, and friction thresholds.
* **Invariants:** 1 core customer promise; 1 verifiable proof metric; 0 speculative feature creep.
* **When to Use What:**
  - `Copywriting Classic (Ogilvy)` `[Skill]`: Use when defining value props. Applies David Ogilvy's 7 principles: facts sell, adjectives don't.
  - `IDEO Human-Centered Design` `[Framework]`: Use when structuring user workflows. Enforces progressive disclosure.
  - `Delta-4 Friction Model` `[Heuristic]`: Kunal Shah threshold: does this change create an irreversible 4+ point improvement? If not, kill it.

### 2. Spec Engineering & Filing (The Context Invariant)
* **The Hand-Holder:** Conversational prompts that scroll off-screen are dead memory. The spec is the compiled binary of intent.
* **Invariants:** Machine-readable markdown lifecycle; immutable requirements; explicit dependencies; zero unfiled chat tasks.
* **When to Use What:**
  - `OpenSpec` `[Framework]`: Use for any multi-file feature (`proposal` → `requirements` → `design` → `tasks` → `implementation`).
  - `PRD & Spec Schema Contracts` `[Standard]`: Enforces formal JSON/Markdown schemas upfront before coding begins.
  - `Reverse Spec Interrogation` `[Workflow]`: Extracts implicit invariants from existing code before permitting edits.

### 3. Spec Interrogation & Sparring (The Quality Invariant)
* **The Hand-Holder:** 50–60% of defects start in requirements. Interrogate the spec before the build starts.
* **Invariants:** 5 NFQ Non-Negotiables (Timeout budget, failure shape, state write policy, token boundary, error visibility).
* **When to Use What:**
  - `The Sparring Persona Library (10 Personas)` `[Suite]`: Stress-tests specs across product, architecture, and quality:
    - *Amazon PM:* Working backwards from PR/FAQ. Kills unrequested abstractions.
    - *System Architect:* Audits schema migrations, blast radius, and single points of failure.
    - *QA NFQ Enforcer:* Rejects specs missing timeout budgets or error state definitions.

### 4. Agent Orchestration & Execution (The Process Invariant)
* **The Hand-Holder:** Giving an agent a 50-task prompt triggers context drift. Agents must be throttled into discrete, test-driven phases.
* **Invariants:** TDD before code; maximum 1-2 file edits per turn; AST code indexing over brute-force grep.
* **When to Use What:**
  - `gstack` `[Harness]`: Garry Tan / YC engineering harness with structured phase progression and role isolation.
  - `Superpower` `[Workflow]`: Structured autonomous loops: Brainstorming → Spec Plan → TDD → Subagent Execution → Review.
  - `Cavecrew` `[Subagents]`: Ultra-compressed subagent delegation: Investigator (finds), Builder (edits), Reviewer (audits).
  - `context-mode` `[MCP]`: Keeps large terminal outputs and logs outside the LLM context window.
  - `codegraph` `[MCP]`: AST symbol definition, call paths, and blast radius navigation in a single call.

### 5. UI, Verification & Guardrails (The Structural Invariant)
* **The Hand-Holder:** AI writes plausible CSS with hardcoded hex codes and unhoisted JS variables that crash with `ReferenceError`.
* **Invariants:** Strict WCAG 2.1 AA color contrast; zero Temporal Dead Zone (TDZ) violations; Ponytail Ladder build discipline.
* **When to Use What:**
  - `Design Token Contract & CSS Linter` `[Rule]`: Forces AI to consume formal CSS token contracts (`var(--bg)`, `var(--text)`).
  - `JavaScript TDZ & Scope Enforcer` `[Linter]`: Enforces declaring block-scoped `let`/`const` variables at the top of scope.
  - `Readability & WCAG Auditor` `[Tool]`: Automated headless Playwright WCAG 2.1 AA contrast audit.
  - `Caveman Code Review` `[Skill]`: Terse one-line PR/diff review protocol: Location, Problem, Fix.
  - `Ponytail Build Discipline` `[Rule]`: Senior developer ladder: YAGNI → Codebase Reuse → Stdlib → Native Platform → Minimal Code.

### 6. Distribution, Local LLM Offload & Release (The Leverage Invariant)
* **The Hand-Holder:** Cloud LLM tokens are expensive. Offload repetitive formatting and media packs to local hardware.
* **Invariants:** Automated fallback between local LM Studio and cloud Gemini; 1-click multi-platform asset compilation.
* **When to Use What:**
  - `Local LLM Engine` `[Infrastructure]`: Runs `Qwen 2.5 14B` locally for video scripts, timestamps, and deep-dive packs at zero token cost.
  - `Multi-Platform Distribution Pack` `[Pipeline]`: Automated generation of LinkedIn PDF carousels, 1080x1350 infographics, and Shorts scripts.
  - `NotebookLM Source Pack Compiler` `[Pipeline]`: Synthesizes core thesis and source citations for podcast discussions.
  - `Structured SEO Entity Schema` `[Pipeline]`: Produces `@graph` JSON-LD schemas linking Person, WebSite, and Article entities.

---

## How to Edit and Contribute

All tools, guardrails, and descriptions are maintained in **[`STACK.md`](./STACK.md)**.  
The interactive visualizer at `stack.evolvpm.com` dynamically updates on git push.

---

*Curated by [Siddharth](https://linkedin.com/in/siddjosh) — Founder of [EvolvPM](https://www.evolvpm.com).*
