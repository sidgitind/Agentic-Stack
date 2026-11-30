---
markmap:
  layout: org-chart
  initialExpandLevel: 2
---

<!-- 
================================================================================
THE AGENTIC SOFTWARE DEVELOPMENT STACK — CONTRIBUTOR & SCHEMA GUIDE
================================================================================

This document is both human-readable markdown and the single source-of-truth 
database consumed live by `app.js` at https://stack.evolvpm.com/.

To add or update stages, categories, tools, or repos, follow this schema contract:

1. STAGE LEVEL HEADINGS (`##`):
   Format:  ## <STAGE_NUM>. <STAGE_TITLE> (<INVARIANT_SUBTITLE>)
   Example: ## 1. Context & Blast Radius Audit (The Inspection Invariant)
   - <STAGE_NUM>: 1 to 6 (maps to D2 Stage filter chips).
   - <STAGE_TITLE>: Clean title displayed in header and tree.
   - <INVARIANT_SUBTITLE>: In parentheses; extracted automatically as an M3 badge.

2. STAGE BLUEPRINT BLOCK (`### Stage Blueprint & Invariants`):
   Must be placed immediately under the stage heading. Contains 5 mandatory bullet fields:
   - **Manual Mode:** The human anti-pattern before agentic tooling.
   - **AI Mode (Why Tooling Warranted):** Why unguided AI fails without guardrails.
   - **The Hand-Holder to AI:** Architectural mitigation strategy.
   - **Non-Negotiable Invariants:** Explicit engineering rules and invariants.
   - **Target Personas:** Roles affected (e.g. Principal Architect, QA Director).

3. CATEGORY LEVEL HEADINGS (`###`):
   Format:  ### <Category Name>
   Example: ### Code Graph & Blast Radius Navigation
   - Groups cards visually in Cards View and creates taxonomy branches in Tree View.

4. TOOL & CAPABILITY ITEMS (`- [Name](URL)`):
   Format (Single continuous line per tool):
   - [Tool Name](URL) `[Tag]` - **Repo:** `org/repo` - **Target Persona:** Persona - **When to Use:** Trigger sentence. Full description sentence.

   PARSER CONTRACT RULES:
   - Tool Name & URL: [Name](URL). Use `#` if no public URL exists.
   - Tag: Inside backticks with square brackets, e.g. `[MCP]`, `[Skill]`, `[CLI]`, `[Gate]`, `[Protocol]`.
   - Repo: Must match `- **Repo:** `org/repo`` or `- **Repo:** `None (Internal Rule)``.
     * If `None (...)` or URL is `#`, UI marks it as "Internal Protocol" (zero dead links).
     * If authentic repo slug exists (e.g. `tokless/codegraph`), UI marks it "Repo" with external link.
   - Persona: Must follow `- **Target Persona:** <Role>`.
   - When to Use: Must follow `- **When to Use:** <Trigger sentence>. <Description sentence>`.
     * Sentence 1 (up to first `. `) renders in electric blue as the trigger condition.
     * Remaining sentences render as the full body description.

5. INTENT / WORKFLOW FILTER KEYWORDS (FEATURE SPEC vs BUG FIX):
   Tools are dynamically classified into "Feature Spec" or "Bug Fix" flows via keyword matching:
   - Bug Fix keywords: debug, bug, root cause, risk, adversarial, qa, architect, re-entry, playwright, codegraph, memory, projectmem, consistency, change surface, stale.
   - Feature Spec keywords: spec, openspec, design, token, copywriting, ogilvy, persona, preview, gstack, superpower, tdd, protocol.
   Include relevant keywords in Name, Tag, When, or Description to route tools to the correct path.
================================================================================
-->

# The Agentic Software Development Stack

> **"AI coding agents do not interpret. They do not notice the gap between what you wrote and what you meant. They build what the spec says — completely, efficiently, and silently wrong."**  
> *A curated, executable SDLC pipeline, taxonomy, and invariant engine derived from the Single-Session Orchestrator and IDEO Human-Centered Design contracts.*

<!-- 
================================================================================
STAGE 1: CONTEXT & BLAST RADIUS AUDIT
Invariant: The Inspection Invariant
Focus: Minimum sufficient context, code indexing, token optimization, value framing
================================================================================
-->
## 1. Context & Blast Radius Audit (The Inspection Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Developers jump straight into editing files based on informal Slack chats, blindly creating duplicate helper functions and breaking unindexed callers.
- **AI Mode (Why Tooling Warranted):** AI coding agents blindly create redundant utility functions, miss shared input space contracts, and trigger massive cascading regressions because they lack a full-repo mental map.
- **The Hand-Holder to AI:** Enforce Minimum Sufficient Context: load only immutable core rules and project state; use AST symbol indexes before opening a single source file.
- **Non-Negotiable Invariants:** Minimum sufficient context; mandatory asset and pattern reuse audit; ban blind component creation.
- **Target Personas:** System Architects, Lead Engineers, Autonomous Agents.

<!-- Category 1.1: Core Rules & Context Ledger -->
### Context Minimum & Operating Protocols
<!-- Tool Template: - [Name](URL) `[Tag]` - **Repo:** `slug` - **Target Persona:** Persona - **When to Use:** Trigger. Desc. -->
- [Core Operating Protocol (00-Core)](#) `[Protocol]` - **Repo:** `None (Internal Rule)` - **Target Persona:** Autonomous Agent, Lead Engineer - **When to Use:** Initial turn of any session. Enforces minimum sufficient context, progressive disclosure, and single-task scoping (`ONE_TASK`).
- [Project State & Living Architecture](#) `[State]` - **Repo:** `None (Internal State Pattern)` - **Target Persona:** System Architect - **When to Use:** Before modifying architecture. Canonical project ledger tracking active capabilities, known technical debt, and journey contracts.

<!-- Category 1.2: Code Graph & Blast Radius -->
### Code Graph & Blast Radius Navigation
- [codegraph (AST Code Graph & Indexer)](https://github.com/tokless/codegraph) `[MCP]` - **Repo:** `tokless/codegraph` - **Target Persona:** Systems Architect, Codebase Explorer - **When to Use:** When navigating codebases. AST code indexing provides symbol definitions, call paths, dependency surfaces, and blast radius in a single call without broad grep.
- [RTK Token Optimizer](https://github.com/rtk-ai/rtk) `[CLI]` - **Repo:** `rtk-ai/rtk` - **Target Persona:** Cost-Conscious Architect - **When to Use:** Wrapping all terminal and git execution. Condenses command outputs, dropping costly noise while preserving decisive error lines.

<!-- Category 1.3: Value Framing & Ogilvy Principles -->
### Value & Messaging Clarity (Super-Skills)
- [Copywriting Classic (Ogilvy)](https://github.com/roohe/agentic-super-skills/tree/master/skills_library/copywriting) `[Skill]` - **Repo:** `roohe/agentic-super-skills` - **Target Persona:** Growth PM, Founder, Copywriter - **When to Use:** When framing feature goals. Applies David Ogilvy's 7 principles: facts sell, adjectives don't. Strips marketing fluff, writes scroll-stopping headlines, and grounds claims in verifiable numbers.
- [Audience & Reader Persona Mapping](https://github.com/roohe/agentic-super-skills/tree/master/skills_library) `[Skill]` - **Repo:** `roohe/agentic-super-skills` - **Target Persona:** Technical Writer, Marketing Lead - **When to Use:** When writing for multiple stakeholders. Splits voice and narrative framing across Curious Readers, Novice PMs, Seasoned Tech Leads, and Enterprise Buyers.

<!-- 
================================================================================
STAGE 2: INVESTIGATION & RISK CLASSIFICATION
Invariant: The Root-Cause Invariant
Focus: Defect reproduction, stale code audit, risk classification, spec progression
================================================================================
-->
## 2. Investigation & Risk Classification (The Root-Cause Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Developers apply quick symptom patches in code without understanding the underlying failure, leaving stale paths and conflicting implementations behind.
- **AI Mode (Why Tooling Warranted):** Handed a bug report, an AI agent immediately edits the first file mentioned, hallucinating quick fixes that break adjacent flows. Without root cause confidence, agents fix the symptom, not the bug.
- **The Hand-Holder to AI:** Require systematic debugger investigation before touching code: reproduce the defect, trace UI-backend-data flows, identify stale code, and classify risk.
- **Non-Negotiable Invariants:** Mandatory reproduction before code editing; audit stale code & conflicting paths; risk classification (LOW / MEDIUM / HIGH).
- **Target Personas:** Debugging Engineers, QA Architects, Tech Leads.

<!-- Category 2.1: Debugger Engine & BUGS.md -->
### Bug Investigation & Root Cause Engine
- [Debugger Specialist Engine](#) `[Skill]` - **Repo:** `None (Internal Specialist Skill)` - **Target Persona:** Debugging Engineer - **When to Use:** Mandatory for all BUG sessions. Read-only investigation: traces behavioral flow, audits shared service input spaces, uncovers stale/conflicting paths, and establishes root-cause confidence.
- [Bug Ledger & Retrospective (BUGS.md)](#) `[Memory]` - **Repo:** `None (Internal Protocol)` - **Target Persona:** QA Director, Tech Lead - **When to Use:** Across debugging sessions. Tracks reproduction steps, root cause analysis, change surfaces, and regression requirements.

<!-- Category 2.2: Risk & UI Impact Gates -->
### Risk & UI Impact Classification
- [Change Risk Classifier (LOW/MED/HIGH)](#) `[Protocol]` - **Repo:** `None (Internal Orchestrator Protocol)` - **Target Persona:** System Architect - **When to Use:** Prior to baseline testing. Evaluates affected capabilities and blast radius: LOW (localized), MEDIUM (cross-component), HIGH (auth, security, persistence, identity).
- [UI Impact Classification Gate](#) `[Gate]` - **Repo:** `None (Internal IDEO Contract)` - **Target Persona:** Frontend Lead, IDEO Designer - **When to Use:** On every task. Classifies visual, layout, interaction, or responsive impact. Any UI change mandatorily triggers design contract audit.

<!-- Category 2.3: OpenSpec Progression -->
### Spec Engineering & Lifecycle Filing
- [OpenSpec (Spec Lifecycle Engine)](https://github.com/openspec/openspec) `[Framework]` - **Repo:** `openspec/openspec` - **Target Persona:** Tech Lead, Solo Builder - **When to Use:** For SPEC / Feature tasks. Enforces strict file-based progression: proposal → requirements → design → tasks → implementation. Agent never codes without an active tasks checklist.
- [PRD & Spec Schema Contracts](#) `[Standard]` - **Repo:** `None (Architecture Pattern)` - **Target Persona:** System Architect, Backend Engineer - **When to Use:** When defining payloads or APIs. Enforces formal JSON/Markdown schema contracts upfront.

<!-- 
================================================================================
STAGE 3: DESIGN CONTRACT & PREVIEW
Invariant: The Ergonomic Invariant
Focus: IDEO cognitive ergonomics, Google Material tokens, 320px spatial budget, preview
================================================================================
-->
## 3. Design Contract & Preview (The Ergonomic Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Designers deliver high-fidelity Figma files with arbitrary hex codes, while developers approximate padding and break mobile breakpoints on 320px screens.
- **AI Mode (Why Tooling Warranted):** AI writes visually plausible CSS that breaks at 320px, hallucinates arbitrary hex codes, and nests containers inside containers creating unmaintainable box-in-box visual debt.
- **The Hand-Holder to AI:** Enforce formal canonical design token contracts, mandatory 320px spatial budgets, and headless prototype preview generation before writing production code.
- **Non-Negotiable Invariants:** Strict WCAG 2.1 AA color contrast; 320px spatial budget; zero invented hex tokens; ban box-in-box nesting.
- **Target Personas:** IDEO Designers, Design Technologists, Frontend Leads.

<!-- Category 3.1: Ergonomic Design & M3 Tokens -->
### IDEO Ergonomic Design Contract
- [IDEO Human-Centered Design Contract](#) `[Skill]` - **Repo:** `None (Internal IDEO Skill)` - **Target Persona:** Product Designer, UX Lead - **When to Use:** Enforces cognitive ergonomics: 8pt spatial grid, anti-halation floor, 44x44px touch hit targets, and progressive disclosure.
- [Google Material Web (Canonical Tokens)](https://github.com/material-components/material-web) `[Rule]` - **Repo:** `material-components/material-web` - **Target Persona:** UI Designer, Frontend Lead - **When to Use:** For all styling. Forces AI to consume formal CSS token contracts (`design-contract.json`). Prohibits arbitrary hex values and unverified inline styles.

<!-- Category 3.2: Standalone Previews & Cache Buster -->
### Visual Prototype & Preview Generation
- [Design Preview Generator](#) `[Tool]` - **Repo:** `None (Project Chassis Script)` - **Target Persona:** Frontend Engineer - **When to Use:** Mandatory for high-risk or new UI surfaces. Compiles standalone prototype screens in `scratch/design-preview.html` referencing canonical CSS before touching live routes.
- [Cache Buster & Chassis Registrar](#) `[Pipeline]` - **Repo:** `None (Project Chassis Script)` - **Target Persona:** Release Engineer - **When to Use:** When modifying pages or styles. Automatically updates cache-busting hashes (`?v=hash`) across all HTML chassis references.

<!-- 
================================================================================
STAGE 4: ADVERSARIAL QA & SPARRING GATES
Invariant: The Quality Invariant
Focus: 8-persona adversarial sparring, 5 NFQ non-negotiables, BDD Gherkin specs
================================================================================
-->
## 4. Adversarial QA & Sparring Gates (The Quality Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Specs and bug fixes pass through casual 15-minute peer reviews where silent assumptions, missing edge cases, and architectural vetoes are ignored.
- **AI Mode (Why Tooling Warranted):** 50–60% of software defects originate in ambiguous requirements. An agent given an unexamined spec generates 1,000 lines of bug-free code that fails in production under load or edge conditions.
- **The Hand-Holder to AI:** Run independent adversarial QA: challenge root causes, verify failure modes, and enforce non-negotiable engineering contracts before build starts.
- **Non-Negotiable Invariants:** 5 NFQ Non-Negotiables (Timeout, failure shape, write policy, token boundary, error visibility); 0 unanswered architectural vetoes.
- **Target Personas:** Principal Architects, QA Directors, Security Engineers.

<!-- Category 4.1: Product Strategy Sparring Personas -->
### Product Strategy Sparring Personas
- [Amazon PM (PR/FAQ & Obsession)](https://github.com/sparring-ai/sparring) `[Persona]` - **Repo:** `sparring-ai/sparring` - **Target Persona:** Senior PM - **When to Use:** Working backwards from PR/FAQ. Forces customer obsession, audits telemetry, and kills speculative features.
- [Apple Narrative PM (Simplicity & Ergonomics)](https://github.com/sparring-ai/sparring) `[Persona]` - **Repo:** `sparring-ai/sparring` - **Target Persona:** Product Designer - **When to Use:** Radical simplicity, zero configuration, end-to-end user friction elimination.
- [Google PM (10x Scale & Latency)](https://github.com/sparring-ai/sparring) `[Persona]` - **Repo:** `sparring-ai/sparring` - **Target Persona:** Infrastructure Lead - **When to Use:** Latency budgets, distributed telemetry, and failure scalability under 10x load.
- [Meta MoveFast PM (Reversibility Gates)](https://github.com/sparring-ai/sparring) `[Persona]` - **Repo:** `sparring-ai/sparring` - **Target Persona:** Growth Lead - **When to Use:** Distinguishes one-way from two-way doors. Enforces instrumentation and reversibility gates.
- [System Architect Persona (Blast Radius)](https://github.com/sparring-ai/sparring) `[Persona]` - **Repo:** `sparring-ai/sparring` - **Target Persona:** Principal Architect - **When to Use:** Audits schema migrations, blast radius, concurrency locks, and single points of failure.

<!-- Category 4.2: Adversarial Quality & Contract Gates -->
### System Architecture & Adversarial Gates
- [Adversarial QA Critic](#) `[Gate]` - **Repo:** `None (Internal Specialist Skill)` - **Target Persona:** QA Architect, Security Engineer - **When to Use:** Mandatory before build. Independent adversarial challenge: surfaces failure modes, edge cases, regression surfaces, and UI-backend inconsistencies.
- [QA NFQ Enforcer](#) `[Gate]` - **Repo:** `None (Internal Engineering Gate)` - **Target Persona:** QA Director, SRE Lead - **When to Use:** Enforces the 5 Non-Negotiable engineering contracts (Timeout budget, failure shape, write policy, token boundary, error visibility).
- [Cucumber BDD (Gherkin Translator)](https://github.com/cucumber/cucumber-js) `[Skill]` - **Repo:** `cucumber/cucumber-js` - **Target Persona:** QA Engineer - **When to Use:** Translates requirements into machine-executable Given/When/Then scenarios (`specs/*.feature`).

<!-- 
================================================================================
STAGE 5: DISCIPLINED TDD BUILD HARNESS
Invariant: The Process Invariant
Focus: Test-Driven Development, Ponytail ladder, isolated subagents, memory tools
================================================================================
-->
## 5. Disciplined TDD Build Harness (The Process Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Senior developers hold the whole codebase in their head, juggling multi-file edits, unit tests, and terminal scripts in sprawling uncommitted sessions.
- **AI Mode (Why Tooling Warranted):** Handing an agent a monolithic 50-task prompt triggers context poisoning, hallucinated libraries, and half-implemented functions. Agents need strict phase gates and isolated tool boundaries.
- **The Hand-Holder to AI:** Enforce test-driven development (TDD), smallest coherent change, maximum 1-2 file edits per turn, and Ponytail Ladder build discipline.
- **Non-Negotiable Invariants:** TDD before code; smallest coherent change; maximum 1-2 file edits per turn; mandatory reuse first; no weakening tests.
- **Target Personas:** Full-Stack Engineers, AI Tooling Engineers, DevOps.

<!-- Category 5.1: Multi-Agent Harness & Subagents -->
### Multi-Agent Orchestration & Subagents
- [gstack (YC Engineering Harness)](https://github.com/garrytan/gstack) `[Harness]` - **Repo:** `garrytan/gstack` - **Target Persona:** Engineering Lead, Solo Founder - **When to Use:** For end-to-end multi-agent orchestration. Garry Tan / YC engineering harness with structured phase progression (`gstack browse`, `gstack ship`).
- [Superpower Feature Pipeline](https://github.com/sidgitind/Agentic-Stack) `[Workflow]` - **Repo:** `sidgitind/Agentic-Stack` - **Target Persona:** Software Engineer - **When to Use:** For disciplined feature development. Forces agent through rigid methodology: Brainstorming → Spec Plan → TDD → Subagent Execution → Review.
- [Cavecrew (Ultra-Compressed Subagents)](https://github.com/sidgitind/cavecrew) `[Subagents]` - **Repo:** `sidgitind/cavecrew` - **Target Persona:** Autonomous Agent Developer - **When to Use:** To preserve primary context. Delegates work to ultra-compressed subagents: Investigator (finds code), Builder (edits 1-2 files), Reviewer (audits diffs).

<!-- Category 5.2: Sandbox Execution & Memory Ledgers -->
### Context Indexing & Memory
- [context-mode (Sandbox Execution MCP)](https://github.com/mcp-servers/context-mode) `[MCP]` - **Repo:** `mcp-servers/context-mode` - **Target Persona:** Backend Engineer - **When to Use:** During debugging and test execution. Runs shell commands and log analysis in an external sandbox. Only stdout returns to the agent, saving thousands of context tokens.
- [projectmem (Memory Ledger MCP)](https://github.com/mcp-servers/projectmem) `[Memory]` - **Repo:** `mcp-servers/projectmem` - **Target Persona:** Lead Developer - **When to Use:** Across multi-session builds. Persistent ledger in .projectmem/ tracking bugs found, attempts made, fixes proven, decisions made, and gotchas.

<!-- Category 5.3: Scoping & Build Discipline -->
### Static Scoping & Scaffolding Linters
- [JavaScript TDZ & Scope Enforcer](https://github.com/eslint/eslint) `[Linter]` - **Repo:** `eslint/eslint` - **Target Persona:** JavaScript Developer - **When to Use:** For vanilla JS & PWA code. Enforces declaring block-scoped let/const variables at top level before functions run, preventing hoisting crashes.
- [Ponytail Build Discipline](#) `[Rule]` - **Repo:** `None (Internal Senior Dev Rule)` - **Target Persona:** Pragmatic Architect, Senior Engineer - **When to Use:** On every coding task. Senior developer ladder: YAGNI → Codebase Reuse → Stdlib → Native Platform → Minimal Code. Deletes speculation.

<!-- 
================================================================================
STAGE 6: VERIFICATION, DEFECT RE-ENTRY & ARCHITECT REVIEW
Invariant: The Leverage Invariant
Focus: Playwright visual contracts, Defect Re-entry, Architect DoD, Distribution pack
================================================================================
-->
## 6. Verification, Defect Re-entry & Architect Review (The Leverage Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Teams rely on "works on my machine" manual smoke tests, skip regression suites to meet sprint deadlines, and fail to document architectural decisions.
- **AI Mode (Why Tooling Warranted):** AI agents generate plausible code that passes happy-path unit tests but breaks mobile viewports at 320px, leaks state, or leaves obsolete conflicting paths in the codebase.
- **The Hand-Holder to AI:** Enforce automated Playwright visual contracts, change surface consistency audits, an explicit Defect Re-entry Protocol, and Architect Definition-of-Done (DoD) verification.
- **Non-Negotiable Invariants:** 320px mobile visual verification; change surface consistency; zero ignored conflicts; Architect DoD signoff; delta-only state updates.
- **Target Personas:** QA Architects, Principal Architects, Release Managers.

<!-- Category 6.1: Visual Contracts & Accessibility -->
### Focused Verification & Visual Contracts
- [Playwright Visual Contract Suite](https://github.com/microsoft/playwright) `[Tool]` - **Repo:** `microsoft/playwright` - **Target Persona:** QA Architect - **When to Use:** Mandatory on every UI change. Audits DOM contrast ratios, typography scale, 320px mobile viewport integrity, and visual contract compliance.
- [WCAG 2.1 AA Readability Auditor](https://github.com/pa11y/pa11y) `[Tool]` - **Repo:** `pa11y/pa11y` - **Target Persona:** Accessibility Specialist - **When to Use:** Automated headless contrast and WCAG AA verification script before code merge.
- [Change Surface Consistency Auditor](#) `[Gate]` - **Repo:** `None (Internal QA Architect Gate)` - **Target Persona:** QA Architect - **When to Use:** Mandatory for bugs. Compares expected change surface against actual git diff. Verifies UI-backend consistency and guarantees no stale paths remain.

<!-- Category 6.2: Defect Re-entry & Release DoD -->
### Defect Re-entry Protocol & Architect DoD
- [Defect Re-entry Protocol](#) `[Protocol]` - **Repo:** `None (Internal Orchestrator State Machine)` - **Target Persona:** Orchestrator, Debugger - **When to Use:** Triggered whenever a test or verification fails. Halts dependent stages, re-enters pipeline at `debug_investigation`, and mandates `design_contract` audit if UI is affected. Banned: applying blind patches.
- [Architect Definition-of-Done (verify-dod)](#) `[Workflow]` - **Repo:** `None (Internal Architect Workflow)` - **Target Persona:** Principal Architect - **When to Use:** Final release gate. Verifies scope, test integrity, contracts, and ensures no unexplained change-surface nodes exist before approving release.
- [State Ledger Delta Updater](#) `[Protocol]` - **Repo:** `None (Internal Orchestrator Protocol)` - **Target Persona:** Orchestrator - **When to Use:** Final pipeline step. Updates `docs/PROJECT_STATE.md`, `docs/BUGS.md`, and `docs/DECISIONS.md` with verified delta changes.

<!-- Category 6.3: Multi-Platform Distribution & Local LLM -->
### Multi-Platform Distribution & Local LLM Offload
- [Local LLM Engine (LM Studio / Ollama)](https://github.com/lmstudio-ai) `[Infrastructure]` - **Repo:** `lmstudio-ai` - **Target Persona:** Cost-Conscious Founder, DevRel - **When to Use:** For high-volume text tasks. Runs Qwen 2.5 14B locally at zero token cost for video script pacing, YouTube Shorts timestamps, and raw document parsing.
- [Multi-Platform Distribution Pack](#) `[Pipeline]` - **Repo:** `None (Internal Content Pipeline)` - **Target Persona:** Social Strategist, Creator - **When to Use:** Whenever shipping an article or release. Automatically compiles 6 synchronized assets: LinkedIn 7-slide PDF carousel, 1080x1350 vertical infographic, Instagram swipe cards, native post copy, and Shorts video scripts.
