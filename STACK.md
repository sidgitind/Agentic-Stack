# The Agentic Software Development Stack

## 1. Problem & Positioning
- [Copywriting Classic (Ogilvy)](https://github.com/sidgitind) `[Skill]` - Direct-response advertising principles for positioning, scroll-stopping headlines, and conversion copy
- [IDEO Human-Centered Design](https://github.com/sidgitind) `[Framework]` - Progressive disclosure, user constraint mapping, and emotional design hooks
- [Delta-4 Friction Model](https://github.com/sidgitind) `[Heuristic]` - Kunal Shah delta-4 irreversibility threshold: does change remove enough friction to prevent relapse?
- [Audience & Reader Persona Mapping](https://github.com/sidgitind) `[Skill]` - Segment-specific framing (Curious Reader, Novice PM, Seasoned PM, Enterprise Buyer)

## 2. Spec Engineering & Filing
- [OpenSpec](https://github.com/openspec/openspec) `[Framework]` - Standardized spec lifecycle: Proposal → Requirements → Design → Tasks → Implementation
- [PRD & Spec Schema Contracts](https://github.com/sidgitind) `[Standard]` - Machine-readable JSON/Markdown schemas preventing prompt evaporation
- [Reverse Spec Interrogation](https://github.com/sidgitind) `[Workflow]` - Extracting functional and boundary contracts from legacy code into living specs
- [Context Boundary Maps](https://github.com/sidgitind) `[Protocol]` - Mapping token blast radius and file dependencies before coding starts

## 3. Spec Interrogation & Sparring (The Missing Quality Gate)
- [The Sparring Persona Library](https://github.com/sidgitind) `[Suite]` - 10 adversarial personas stress-testing specs before agents write code
  - **Product Strategy Personas**
    - [Amazon PM](https://github.com/sidgitind) `[Persona]` - Working backwards, PR/FAQ structure, customer obsessiveness, explicit trade-offs
    - [Google PM](https://github.com/sidgitind) `[Persona]` - Scale, 10x thinking, latency limits, data-driven validation metrics
    - [Apple Narrative PM](https://github.com/sidgitind) `[Persona]` - Radical simplicity, zero configuration, end-to-end user friction elimination
    - [Meta MoveFast PM](https://github.com/sidgitind) `[Persona]` - Two-way door decisions, cycle time, telemetry instrumentation, reversibility gating
    - [Enterprise B2B PM](https://github.com/sidgitind) `[Persona]` - Procurement friction, RBAC, compliance, multi-stakeholder buying group dynamics
  - **Technical & Architecture Personas**
    - [System Architect](https://github.com/sidgitind) `[Persona]` - Blast radius analysis, schema migrations, concurrency, single points of failure
    - [UI/UX Interaction Critic](https://github.com/sidgitind) `[Persona]` - State transitions, temporal dead zones, micro-interactions, layout ergonomics
  - **Resilience & Non-Negotiable Contract Gates**
    - [QA Non-Functional Quality (NFQ)](https://github.com/sidgitind) `[Gate]` - Enforces 5 Non-Negotiables: Timeout budget, failure shape, state write policy, token boundary, error visibility
    - [Adversarial Critic](https://github.com/sidgitind) `[Persona]` - Zero-trust assumption checking, attack vectors, edge-case exploitation

## 4. Agent Orchestration & Execution
- **Multi-Agent Orchestrators**
  - [gstack](https://github.com/garrytan/gstack) `[Harness]` - Multi-agent engineering harness with phase progression and role isolation
  - [Superpower](https://github.com/sidgitind) `[Workflow]` - Structured autonomous loops: Brainstorming → Planning → TDD → Subagent Execution → Review
  - [Cavecrew](https://github.com/sidgitind) `[Subagents]` - Compressed subagent delegation: Investigator (find), Builder (edit), Reviewer (audit)
- **Context, Indexing & Retrieval**
  - [context-mode](https://github.com/sidgitind) `[MCP]` - Keeps large logs, terminal traces, and raw files outside the LLM context window
  - [codegraph](https://github.com/sidgitind) `[MCP]` - AST code indexing, call-graph navigation, blast radius exploration
  - [projectmem](https://github.com/sidgitind) `[Memory]` - Cross-session persistent ledger logging bugs, attempts, fixes, decisions, and gotchas

## 5. Verification, Guardrails & Quality Gating
- [Caveman Code Review](https://github.com/sidgitind) `[Skill]` - Terse one-line PR/diff review protocol: Location, Problem, Fix
- [Readability & WCAG Auditor](https://github.com/sidgitind) `[Tool]` - Headless Playwright automated WCAG 2.1 AA color contrast and DOM audit
- [JavaScript TDZ & Scope Enforcer](https://github.com/sidgitind) `[Linter]` - Catches variable hoisting and Temporal Dead Zone runtime crashes
- [Ponytail Build Discipline](https://github.com/sidgitind) `[Rule]` - Lazy senior engineer ladder: YAGNI → Reuse → Stdlib → Native Platform → Minimal Code

## 6. Distribution, Documentation & Local LLM Offload
- [Local LLM Engine (LM Studio / Ollama)](https://github.com/sidgitind) `[Infrastructure]` - Qwen 2.5 14B offload for video scripts, timestamps, and documentation
- [Multi-Platform Social Distribution Pack](https://github.com/sidgitind) `[Pipeline]` - Automated generation of LinkedIn PDF carousels, 1080x1350 infographics, and Shorts scripts
- [NotebookLM Source Pack Compiler](https://github.com/sidgitind) `[Pipeline]` - Synthesizes core thesis, source citations, and steering prompts for audio deep dives
- [Structured SEO Entity Schema Generator](https://github.com/sidgitind) `[Pipeline]` - Produces `@graph` JSON-LD schemas (Article, FAQPage, SearchDescription)
