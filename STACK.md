---
markmap:
  layout: org-chart
  initialExpandLevel: 2
---

# The Agentic Software Development Stack

> **"AI coding agents do not interpret. They do not notice the gap between what you wrote and what you meant. They build what the spec says — completely, efficiently, and silently wrong."**  
> *A curated, opinionated playbook and taxonomy of git repositories, tools, frameworks, and invariants across every stage of AI-agent software engineering.*

## 1. Positioning & Problem Framing (The Value Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Founders and PMs brainstorm ad-hoc slogans in Google Docs. Value propositions depend on intuition, subjective debates, and endless revisions.
- **AI Mode (Why Tooling Warranted):** AI enthusiastically hallucinates complex features and marketing copy for imaginary problems using generic corporate buzzwords. Without factual anchors and friction thresholds, agents optimize for the wrong product entirely.
- **The Hand-Holder to AI:** Anchor the customer promise with verifiable numbers, progressive disclosure, and irreversibility thresholds before writing a single line of spec.
- **Non-Negotiable Invariants:** 1 core customer promise; 1 verifiable proof metric; 0 speculative feature creep.
- **Target Personas:** Founders, Product Strategists, Growth Leads.

### Conversion & Messaging Frameworks
- [Copywriting Classic (Ogilvy)](https://github.com/sidgitind) `[Skill]` - **Target Persona:** Growth PM, Founder, Copywriter - **When to Use:** When defining value propositions. Applies David Ogilvy's 7 principles: facts sell, adjectives don't. Strips fluff, crafts scroll-stopping headlines, and grounds claims in real numbers.
- [Audience & Reader Persona Mapping](https://github.com/sidgitind) `[Skill]` - **Target Persona:** Technical Writer, Marketing Lead - **When to Use:** When writing for multiple stakeholders. Explicitly splits tone and framing across Curious Readers, Novice PMs, Seasoned Tech Leads, and Enterprise Buyers.

### Product Feasibility & Friction Filters
- [IDEO Human-Centered Design](https://github.com/sidgitind) `[Framework]` - **Target Persona:** Product Designer, UX Lead - **When to Use:** When structuring user workflows. Enforces progressive disclosure: show only what the user needs at each step, preventing AI from dumping all complexity onto one screen.
- [Delta-4 Friction Model](https://github.com/sidgitind) `[Heuristic]` - **Target Persona:** Head of Product, Founder - **When to Use:** When deciding whether to build a feature. Kunal Shah's threshold: does this change create an irreversible 4+ point improvement? If the user can easily relapse to the old habit, kill the feature.

## 2. Spec Engineering & Filing (The Context Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Specs written in Notion or Jira tickets. Developers read them once, remember the gist, and ask clarifying questions on Slack during sprint execution.
- **AI Mode (Why Tooling Warranted):** AI agents suffer from prompt evaporation. Chat prompts scrolling off-screen are dead memory. Un-scaffolded agents hallucinate missing requirements, invent APIs, and drift after 3 turns. The spec is the compiled binary of intent.
- **The Hand-Holder to AI:** Replace conversational prompts with version-controlled, file-based lifecycle artifacts (proposal → requirements → design → tasks). The agent never codes without an active tasks checklist.
- **Non-Negotiable Invariants:** Machine-readable markdown lifecycle; immutable requirements; explicit dependencies; zero unfiled chat tasks.
- **Target Personas:** Technical PMs, System Architects, Lead Engineers.

### Lifecycle & Task Filing
- [OpenSpec](https://github.com/openspec/openspec) `[Framework]` - **Target Persona:** Tech Lead, Solo Builder - **When to Use:** For any multi-file or multi-step feature. Enforces strict file-based progression: proposal → requirements → design → tasks → implementation. The agent never writes code without an active tasks checklist.
- [Context Boundary Maps](https://github.com/sidgitind) `[Protocol]` - **Target Persona:** Multi-Agent Architect - **When to Use:** Before spawning agent swarms. Maps file blast radius and token boundaries so agents touch only what they must and never leak state.

### Boundary Contracts & Legacy Reverse-Engineering
- [PRD & Spec Schema Contracts](https://github.com/sidgitind) `[Standard]` - **Target Persona:** System Architect, Backend Engineer - **When to Use:** When integrating services or database models. Enforces formal JSON/Markdown schema contracts upfront. Prevents the agent from inventing ad-hoc payload shapes mid-build.
- [Reverse Spec Interrogation](https://github.com/sidgitind) `[Workflow]` - **Target Persona:** Refactoring Engineer, Tech Lead - **When to Use:** When touching existing or legacy codebases. Extracts implicit invariants, boundary contracts, and edge cases from code into a fresh spec before permitting modifications.

## 3. Spec Interrogation & Sparring (The Quality Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Specs reviewed casually in 30-minute meetings where silent assumptions pass unchallenged because participants avoid conflict or lack cross-functional expertise.
- **AI Mode (Why Tooling Warranted):** 50–60% of all software defects originate in requirements. An agent handed an unexamined spec generates 1,000 lines of bug-free code that solves the wrong problem. Fixing defects in production costs 60–100x more than at spec stage.
- **The Hand-Holder to AI:** Run adversarial multi-perspective sparring across product strategy, system architecture, and non-negotiable quality contracts before code generation.
- **Non-Negotiable Invariants:** 5 NFQ Non-Negotiables (Timeout budget, failure shape, state write policy, token boundary, error visibility); 0 unanswered architectural vetoes.
- **Target Personas:** Engineering Directors, Principal Architects, Senior PMs.

### Product Strategy Personas
- [Amazon PM](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Senior PM - **When to Use:** Working backwards from PR/FAQ. Forces customer obsession and kills unrequested abstractions.
- [Google PM](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Infrastructure Lead - **When to Use:** 10x thinking, latency budgets, data-driven telemetry, and failure scalability.
- [Apple Narrative PM](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Product Designer - **When to Use:** Radical simplicity, zero configuration, end-to-end user friction elimination.
- [Meta MoveFast PM](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Growth Lead - **When to Use:** Distinguishes one-way from two-way doors. Enforces instrumentation and reversibility gates.
- [Enterprise B2B PM](https://github.com/sidgitind) `[Persona]` - **Target Persona:** B2B Product Lead - **When to Use:** Audits procurement friction, RBAC, compliance, and multi-stakeholder buying dynamics.

### System Architecture Personas
- [System Architect](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Principal Architect - **When to Use:** Audits schema migrations, blast radius, concurrency locks, and single points of failure.
- [UI/UX Interaction Critic](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Design Technologist - **When to Use:** Checks state transitions, layout ergonomics, and temporal dead zones.

### Resilience & Contract Gates
- [QA NFQ Enforcer](https://github.com/sidgitind) `[Gate]` - **Target Persona:** QA Director, SRE Lead - **When to Use:** Enforces the 5 Non-Negotiable engineering contracts before build starts.
- [Adversarial Critic](https://github.com/sidgitind) `[Persona]` - **Target Persona:** Security Engineer - **When to Use:** Zero-trust assumption checking, attack vectors, and edge-case exploitation.

## 4. Agent Orchestration & Execution (The Process Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** A single senior developer holds the entire mental model, manually running git commits, unit tests, and terminal scripts in sequence over days.
- **AI Mode (Why Tooling Warranted):** Handing an AI agent a monolithic 50-task prompt triggers context poisoning, hallucinated npm packages, and half-implemented functions. Agents need strict phase gates and isolated tool boundaries.
- **The Hand-Holder to AI:** Enforce test-driven development (TDD), maximum 1-2 file edits per turn, and AST symbol navigation instead of brute-force grep.
- **Non-Negotiable Invariants:** TDD before code; maximum 1-2 file edits per turn; AST code indexing over brute-force grep.
- **Target Personas:** Full-Stack Engineers, AI Tooling Engineers, DevOps.

### Multi-Agent Orchestration & Subagents
- [gstack](https://github.com/garrytan/gstack) `[Harness]` - **Target Persona:** Engineering Lead, Solo Founder - **When to Use:** For end-to-end multi-agent orchestration. Garry Tan / YC engineering harness with structured phase progression and role isolation.
- [Superpower](https://github.com/sidgitind) `[Workflow]` - **Target Persona:** Software Engineer - **When to Use:** For disciplined feature development. Forces agent through rigid methodology: Brainstorming → Spec Plan → TDD → Subagent Execution → Review.
- [Cavecrew](https://github.com/sidgitind) `[Subagents]` - **Target Persona:** Autonomous Agent Developer - **When to Use:** To preserve primary context. Delegates work to ultra-compressed subagents: Investigator (finds code), Builder (edits 1-2 files), Reviewer (audits diffs). Injects ~60% fewer tokens back into main thread.

### Context Indexing & Sandbox Isolation
- [context-mode](https://github.com/sidgitind) `[MCP]` - **Target Persona:** Backend Engineer - **When to Use:** During debugging and test execution. Runs bash/powershell commands and log analysis in an external sandbox. Only stdout returns to the agent, saving thousands of context tokens.
- [codegraph](https://github.com/sidgitind) `[MCP]` - **Target Persona:** Systems Architect, Codebase Explorer - **When to Use:** When navigating large codebases. AST code indexing provides symbol definitions, call paths, and blast radius in a single call without re-reading files.
- [projectmem](https://github.com/sidgitind) `[Memory]` - **Target Persona:** Lead Developer - **When to Use:** Across multi-session builds. Persistent ledger in .projectmem/ tracking bugs found, attempts made, fixes proven, decisions made, and gotchas.

## 5. UI, Verification & Guardrails (The Structural Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Humans visually inspect responsive CSS, instinctively test mobile breakpoints, and intuitively remember variable scopes and accessibility contrast.
- **AI Mode (Why Tooling Warranted):** AI writes visually plausible CSS that breaks at 768px, hallucinates arbitrary hex codes, and leaves unhoisted JavaScript variables that trigger runtime ReferenceError crashes.
- **The Hand-Holder to AI:** Restrict AI to formal design token contracts, automated Playwright WCAG audits, and strict hoisting linters.
- **Non-Negotiable Invariants:** Strict WCAG 2.1 AA color contrast; zero Temporal Dead Zone (TDZ) violations; Ponytail Ladder build discipline.
- **Target Personas:** Frontend Leads, QA Engineers, Design Technologists.

### Static Scoping & Design Token Contracts
- [Design Token Contract & CSS Linter](https://github.com/sidgitind) `[Rule]` - **Target Persona:** UI Designer, Frontend Lead - **When to Use:** For all frontend styling. Forces AI to consume formal CSS token contracts. Prohibits arbitrary hex codes and unverified inline styles.
- [JavaScript TDZ & Scope Enforcer](https://github.com/sidgitind) `[Linter]` - **Target Persona:** JavaScript Developer - **When to Use:** For vanilla JS & PWA code. Enforces declaring block-scoped let/const variables at the top of the file before functions run, preventing hoisting crashes.
- [Ponytail Build Discipline](https://github.com/sidgitind) `[Rule]` - **Target Persona:** Pragmatic Architect, Senior Engineer - **When to Use:** On every coding task. Senior developer ladder: YAGNI → Codebase Reuse → Stdlib → Native Platform → Minimal Code. Deletes speculation.

### Automated Testing & Review Gates
- [Readability & WCAG Auditor](https://github.com/sidgitind) `[Tool]` - **Target Persona:** Accessibility Specialist, QA Engineer - **When to Use:** Before merging any web UI. Headless Playwright script that automatically audits DOM contrast ratios, typography scale, and WCAG 2.1 AA accessibility.
- [Caveman Code Review](https://github.com/sidgitind) `[Skill]` - **Target Persona:** Senior Reviewer, Tech Lead - **When to Use:** For reviewing pull requests and diffs. Ultra-compressed, actionable review format: Location, Problem, Fix. Cuts filler, leaves zero ambiguous comments.

## 6. Distribution, Local LLM Offload & Release (The Leverage Invariant)

### Stage Blueprint & Invariants
- **Manual Mode:** Marketing, video scriptwriting, and social distribution handled manually across days by multiple agency copywriters and social managers.
- **AI Mode (Why Tooling Warranted):** Cloud LLM tokens are expensive. Burning Claude 3.5 Sonnet or Gemini 1.5 Pro budgets on repetitive video timestamps, carousel slides, and release notes is financially irresponsible.
- **The Hand-Holder to AI:** Offload deterministic formatting and media scriptwriting to local LM Studio instances with automated zero-downtime cloud fallback.
- **Non-Negotiable Invariants:** Automated fallback between local LM Studio and cloud Gemini; 1-click multi-platform asset compilation.
- **Target Personas:** Content Strategists, DevRel, Solo Founders.

### Local LLM Infrastructure
- [Local LLM Engine (LM Studio / Ollama)](https://github.com/sidgitind) `[Infrastructure]` - **Target Persona:** Cost-Conscious Founder, DevRel - **When to Use:** For high-volume text tasks. Runs Qwen 2.5 14B locally at zero token cost for video script pacing, YouTube Shorts timestamps, and raw document parsing.

### Content & Entity Distribution Compilers
- [Multi-Platform Distribution Pack](https://github.com/sidgitind) `[Pipeline]` - **Target Persona:** Social Strategist, Creator - **When to Use:** Whenever shipping an article or release. Automatically compiles 6 synchronized assets: LinkedIn 7-slide PDF carousel, 1080x1350 vertical infographic, Instagram swipe cards, native post copy, and Shorts video scripts.
- [NotebookLM Source Pack Compiler](https://github.com/sidgitind) `[Pipeline]` - **Target Persona:** Executive, Podcast Producer - **When to Use:** For executive briefing & podcast generation. Synthesizes core thesis, evidence citations, and audio steering prompts for deep-dive discussions.
- [Structured SEO Entity Schema Generator](https://github.com/sidgitind) `[Pipeline]` - **Target Persona:** Technical SEO Lead, Founder - **When to Use:** For maximum search engine authority. Produces validated @graph JSON-LD schemas linking Person, WebSite, and Article entities.

