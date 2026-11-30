/**
 * THE AGENTIC SOFTWARE DEVELOPMENT STACK — APP CONTROLLER
 * Architecture: Progressive disclosure Markmap tree + Apple-editorial cards directory.
 * Rules: TDZ safe, variable declarations at top level.
 */

// Top-Level State Declarations
let rawMarkdown = "";
let stagesData = [];
let mmInstance = null;
let activeStage = "all";
let activeIntent = "all"; // "all", "spec", "bug"
let activeView = "grid"; // Cards view is default
let isTreeExpanded = false;

// Parse STACK.md dynamically into structured objects
function parseMarkdownToData(md) {
  const lines = md.split("\n");
  const stages = [];
  let curStage = null;
  let curCategory = "";

  lines.forEach(line => {
    const clean = line.trim();
    if (clean.startsWith("## ")) {
      const title = clean.replace("## ", "");
      const stageNum = title.split(".")[0];
      curStage = {
        num: stageNum,
        title: title,
        manualMode: "",
        aiMode: "",
        handHolder: "",
        invariants: "",
        personas: "",
        categories: {}
      };
      stages.push(curStage);
      curCategory = "General";
    } else if (clean.startsWith("### ")) {
      curCategory = clean.replace("### ", "").trim();
      if (curStage && curCategory !== "Stage Blueprint & Invariants" && !curStage.categories[curCategory]) {
        curStage.categories[curCategory] = [];
      }
    } else if ((clean.startsWith("* **Manual Mode:**") || clean.startsWith("- **Manual Mode:**")) && curStage) {
      curStage.manualMode = clean.replace(/^[\*\-]\s+\*\*Manual Mode:\*\*/, "").trim();
    } else if ((clean.startsWith("* **AI Mode (Why Tooling Warranted):**") || clean.startsWith("- **AI Mode (Why Tooling Warranted):**")) && curStage) {
      curStage.aiMode = clean.replace(/^[\*\-]\s+\*\*AI Mode \(Why Tooling Warranted\):\*\*/, "").trim();
    } else if ((clean.startsWith("* **The Hand-Holder to AI:**") || clean.startsWith("- **The Hand-Holder to AI:**")) && curStage) {
      curStage.handHolder = clean.replace(/^[\*\-]\s+\*\*The Hand-Holder to AI:\*\*/, "").trim();
    } else if ((clean.startsWith("* **Non-Negotiable Invariants:**") || clean.startsWith("- **Non-Negotiable Invariants:**")) && curStage) {
      curStage.invariants = clean.replace(/^[\*\-]\s+\*\*Non-Negotiable Invariants:\*\*/, "").trim();
    } else if ((clean.startsWith("* **Target Personas:**") || clean.startsWith("- **Target Personas:**")) && curStage) {
      curStage.personas = clean.replace(/^[\*\-]\s+\*\*Target Personas:\*\*/, "").trim();
    } else if (clean.startsWith("- ") && curStage) {
      const linkMatch = clean.match(/- \[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const name = linkMatch[1];
        const url = linkMatch[2];
        const tagMatch = clean.match(/`\[(.*?)\]`/);
        const tag = tagMatch ? tagMatch[1] : "Tool";
        
        let repo = "";
        let hasRepo = false;
        const repoMatch = clean.match(/\*\*Repo:\*\*\s*`?(.*?)`?\s*-\s*\*\*Target Persona:\*\*/);
        if (repoMatch) {
          repo = repoMatch[1].trim();
          hasRepo = !repo.toLowerCase().startsWith("none") && url !== "#";
        }

        let persona = "";
        let when = "";
        let desc = "";

        const personaMatch = clean.match(/\*\*Target Persona:\*\*\s*(.*?)\s*-\s*\*\*When to Use:\*\*/);
        if (personaMatch) {
          persona = personaMatch[1].trim();
        }

        const whenMatch = clean.match(/\*\*When to Use:\*\*\s*(.*)/);
        if (whenMatch) {
          const fullWhen = whenMatch[1].trim();
          const sentenceSplit = fullWhen.split(". ");
          when = sentenceSplit[0];
          desc = sentenceSplit.slice(1).join(". ");
        } else {
          desc = clean.split(" - ").slice(1).join(" - ");
        }

        const toolObj = { name, url, tag, repo, hasRepo, persona, when, desc, category: curCategory };
        
        if (!curStage.categories[curCategory]) {
          curStage.categories[curCategory] = [];
        }
        curStage.categories[curCategory].push(toolObj);
      }
    }
  });
  return stages;
}

// Intent Classification Helper for Pipeline Filtering
function isToolInIntent(tool, intent) {
  if (intent === "all") return true;
  const text = (tool.name + " " + tool.tag + " " + tool.desc + " " + tool.when + " " + tool.category).toLowerCase();
  if (intent === "bug") {
    return text.includes("debug") || text.includes("bug") || text.includes("root cause") ||
           text.includes("risk") || text.includes("adversarial") || text.includes("qa") ||
           text.includes("architect") || text.includes("re-entry") || text.includes("playwright") ||
           text.includes("codegraph") || text.includes("memory") || text.includes("projectmem") ||
           text.includes("consistency") || text.includes("change surface") || text.includes("stale");
  }
  if (intent === "spec") {
    return text.includes("spec") || text.includes("openspec") || text.includes("design") ||
           text.includes("token") || text.includes("copywriting") || text.includes("ogilvy") ||
           text.includes("persona") || text.includes("preview") || text.includes("gstack") ||
           text.includes("superpower") || text.includes("tdd") || text.includes("protocol");
  }
  return true;
}

// Render Grid Cards View
function renderGrid(filterStage = "all", searchQuery = "") {
  const wrap = document.getElementById("grid-wrap");
  if (!wrap) return;
  wrap.innerHTML = "";

  // Inject Material 3 Hero & Dimensional Guidance Banner
  if (filterStage === "all" && !searchQuery) {
    const heroCard = document.createElement("div");
    heroCard.className = "m3-hero-card";
    heroCard.innerHTML = `
      <div class="hero-eyebrow">
        <span class="hero-chip">MATERIAL 3 & IDEO ERGONOMIC CONTRACT</span>
        <span class="hero-status-pill">LIVE REFERENCE</span>
      </div>
      <h1 class="hero-title">The Agentic Software Development Stack</h1>
      <p class="hero-subtitle">
        An executable 6-stage DAG work tree mapping 39 capabilities, 21 open-source git repositories, and non-negotiable invariants for autonomous coding agents.
      </p>
      
      <div class="hero-proof-box">
        <div class="proof-icon">⚡</div>
        <div class="proof-content">
          <strong>Case in Point (Self-Referential Proof):</strong>
          <span>This web application was designed and built using this exact 6-stage flow — from Stage 1 Blast Radius Audit, Stage 3 IDEO M3 Design Tokens, to Stage 4 Sparring and Stage 5 TDD Verification.</span>
        </div>
      </div>

      <div class="hero-dimensions-grid">
        <div class="dimension-cell">
          <div class="dim-badge">PATH</div>
          <div class="dim-text">
            <strong>Engineering Journey:</strong>
            <span>Toggle between Greenfield <em>Feature Spec</em> flow and Brownfield <em>Bug Fix</em> path.</span>
          </div>
        </div>
        <div class="dimension-cell">
          <div class="dim-badge">STAGES</div>
          <div class="dim-text">
            <strong>Lifecycle Stages:</strong>
            <span>Filter across 6 sequential gates from Context Audit to DoD Verification.</span>
          </div>
        </div>
        <div class="dimension-cell">
          <div class="dim-badge">REPOS</div>
          <div class="dim-text">
            <strong>Capabilities & Repos:</strong>
            <span>Inspect 39 tools clearly labeled with authentic Git repos or Internal Protocols.</span>
          </div>
        </div>
      </div>
    `;
    wrap.appendChild(heroCard);
  }

  let totalTools = 0;

  stagesData.forEach(stage => {
    if (filterStage !== "all" && stage.num !== filterStage) return;

    // Gather all tools across categories for this stage
    const categoryEntries = Object.entries(stage.categories);
    let stageToolCount = 0;

    const filteredCategories = [];

    categoryEntries.forEach(([catName, tools]) => {
      const matched = tools.filter(t => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return t.name.toLowerCase().includes(q) ||
               t.desc.toLowerCase().includes(q) ||
               t.tag.toLowerCase().includes(q) ||
               t.when.toLowerCase().includes(q) ||
               t.persona.toLowerCase().includes(q) ||
               catName.toLowerCase().includes(q) ||
               stage.title.toLowerCase().includes(q);
      });

      if (matched.length > 0) {
        filteredCategories.push({ catName, tools: matched });
        stageToolCount += matched.length;
      }
    });

    if (filteredCategories.length === 0) return;
    totalTools += stageToolCount;

    // Extract clean title and invariant subtitle for Google M3 section typography
    const cleanRaw = stage.title.replace(/^\d+\.\s*/, '').trim();
    const invariantMatch = cleanRaw.match(/\((.*?)\)/);
    const invariantName = invariantMatch ? invariantMatch[1] : '';
    const displayTitle = cleanRaw.replace(/\s*\(.*?\)/, '').trim();

    const section = document.createElement("div");
    section.className = "stage-section";
    section.setAttribute("data-stage", stage.num);
    section.innerHTML = `
      <div class="m3-stage-header">
        <div class="stage-eyebrow-row">
          <span class="m3-step-chip">STAGE 0${stage.num}</span>
          ${invariantName ? `<span class="m3-invariant-badge">${invariantName}</span>` : ''}
          <span class="stage-count-badge">${stageToolCount} capabilities</span>
        </div>
        <h2 class="stage-main-title">${displayTitle}</h2>
      </div>

      ${(stage.manualMode || stage.aiMode) ? `
        <div class="mode-matrix">
          <div class="mode-box manual">
            <div class="mode-box-title">Manual Mode (Before)</div>
            <div>${stage.manualMode}</div>
          </div>
          <div class="mode-box ai">
            <div class="mode-box-title">AI Mode (Why Tooling Warranted)</div>
            <div>${stage.aiMode}</div>
          </div>
        </div>
      ` : ''}

      ${stage.invariants ? `
        <div class="invariants-bar">
          <strong>Non-Negotiable Invariants:</strong>
          <span class="invariants-tag">${stage.invariants}</span>
        </div>
      ` : ''}

      ${filteredCategories.map(({ catName, tools }) => `
        <div style="margin-top: 24px; margin-bottom: 12px;">
          ${catName !== 'General' ? `
            <div style="font-size: 0.82rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--mut); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
              <span>${catName}</span>
              <span style="height: 1px; flex: 1; background: #e5e5ea;"></span>
            </div>
          ` : ''}
          <div class="cards-grid">
            ${tools.map(tool => {
              const isMatch = isToolInIntent(tool, activeIntent);
              const intentClass = activeIntent === 'all' ? '' : (isMatch ? 'intent-highlight' : 'intent-dimmed');
              return `
                <div class="tool-card ${intentClass}">
                  <div>
                    <div class="tool-top">
                      ${tool.hasRepo ? `
                        <a href="${tool.url}" target="_blank" class="tool-name">${tool.name}</a>
                      ` : `
                        <span class="tool-name internal">${tool.name}</span>
                      `}
                      <div class="badge-cluster">
                        <span class="tool-tag">${tool.tag}</span>
                        <span class="repo-badge ${tool.hasRepo ? 'online' : 'internal'}">
                          ${tool.hasRepo ? 'Repo' : 'Internal'}
                        </span>
                      </div>
                    </div>

                    ${tool.persona ? `
                      <div class="persona-tag"><strong>Target:</strong> ${tool.persona}</div>
                    ` : ''}

                    ${tool.when ? `<div class="tool-when">When: ${tool.when}</div>` : ''}
                    <div class="tool-desc">${tool.desc}</div>
                  </div>

                  <div class="tool-bottom">
                    <span>Stage ${stage.num}</span>
                    ${tool.hasRepo ? `
                      <a href="${tool.url}" target="_blank" class="tool-link-btn has-repo" title="View Source Repository">
                        <span class="repo-name">${tool.repo}</span>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    ` : `
                      <span class="tool-link-btn no-repo" title="Internal Orchestrator Protocol / Chassis Script">
                        <span class="repo-name">${tool.repo || "Internal Protocol"}</span>
                      </span>
                    `}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}
    `;
    wrap.appendChild(section);
  });

  const countBadge = document.getElementById("tools-count");
  if (countBadge) {
    countBadge.textContent = `${totalTools} Tools & Guardrails`;
  }
}

// Filter Markdown by Stage for Progressive Tree View (Taxonomy-only for SVG ergonomics)
function getFilteredMarkdown(stageNum) {
  const lines = rawMarkdown.split("\n");
  let result = [
    "---",
    "markmap:",
    "  layout: org-chart",
    "  colorFreezeLevel: 2",
    "---",
    "",
    "# The Agentic SDLC Stack"
  ];
  
  let capturing = (stageNum === "all");
  let inBlueprint = false;

  lines.forEach(l => {
    const clean = l.trim();
    if (clean.startsWith("## ")) {
      inBlueprint = false;
      const curNum = clean.replace("## ", "").split(".")[0].trim();
      if (stageNum === "all" || curNum === stageNum) {
        capturing = true;
        result.push(clean);
      } else {
        capturing = false;
      }
    } else if (clean.startsWith("### Stage Blueprint & Invariants")) {
      inBlueprint = true; // Exclude heavy paragraph text from SVG tree nodes
    } else if (clean.startsWith("### ")) {
      inBlueprint = false;
      if (capturing) result.push(clean);
    } else if (capturing && !inBlueprint && clean.startsWith("- [")) {
      // Clean tool entry with repo badge for progressive tree
      const linkMatch = clean.match(/- \[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const name = linkMatch[1];
        const url = linkMatch[2];
        const tagMatch = clean.match(/`\[(.*?)\]`/);
        const tag = tagMatch ? ` \`[${tagMatch[1]}]\`` : "";
        
        const repoMatch = clean.match(/\*\*Repo:\*\*\s*`?(.*?)`?\s*-\s*\*\*Target Persona:\*\*/);
        const repoVal = repoMatch ? repoMatch[1].trim() : "";
        const hasRepo = repoVal && !repoVal.toLowerCase().startsWith("none") && url !== "#";
        const repoBadge = hasRepo ? ` \`[repo: ${repoVal}]\`` : ` \`[Internal]\``;
        
        if (hasRepo) {
          result.push(`- [${name}](${url})${tag}${repoBadge}`);
        } else {
          result.push(`- ${name}${tag}${repoBadge}`);
        }
      }
    }
  });

  return result.join("\n");
}

// Update Ergonomic Stage Blueprint Banner in Tree View (IDEO Utilitarian Banner)
function updateTreeBanner(stageNum) {
  const banner = document.getElementById("tree-stage-banner");
  if (!banner) return;

  if (stageNum === "all") {
    banner.innerHTML = `
      <div class="banner-header" onclick="this.parentElement.classList.toggle('collapsed')">
        <div class="banner-title">
          <span class="banner-stage-chip">OVERVIEW</span>
          <span class="banner-stage-name">The Agentic SDLC Operating Principle</span>
        </div>
        <button class="banner-toggle-btn" aria-label="Toggle Blueprint">
          <span>Blueprint</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
      </div>
      <div class="banner-body" style="grid-template-columns: 1fr;">
        <div class="banner-col-text" style="color: #4b5563; font-style: italic; line-height: 1.6;">
          "AI coding agents do not interpret. They do not notice the gap between what you wrote and what you meant. They build what the spec says — completely, efficiently, and silently wrong."
        </div>
      </div>
    `;
    banner.classList.add("collapsed");
    banner.classList.remove("hidden");
    return;
  }

  const stage = stagesData.find(s => s.num === stageNum);
  if (!stage) {
    banner.classList.add("hidden");
    return;
  }

  const cleanRaw = stage.title.replace(/^\d+\.\s*/, '').trim();
  const invariantMatch = cleanRaw.match(/\((.*?)\)/);
  const invariantName = invariantMatch ? invariantMatch[1] : '';
  const displayTitle = cleanRaw.replace(/\s*\(.*?\)/, '').trim();

  banner.innerHTML = `
    <div class="banner-header" onclick="this.parentElement.classList.toggle('collapsed')">
      <div class="banner-title">
        <span class="banner-stage-chip">STAGE 0${stage.num}</span>
        <span class="banner-stage-name">${displayTitle}</span>
      </div>
      <button class="banner-toggle-btn" aria-label="Toggle Blueprint">
        <span>Blueprint</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
    </div>
    <div class="banner-body">
      <div class="banner-col manual">
        <div class="banner-col-title">Manual Mode (Before)</div>
        <div class="banner-col-text">${stage.manualMode}</div>
      </div>
      <div class="banner-col ai">
        <div class="banner-col-title">AI Mode (Why Tooling Warranted)</div>
        <div class="banner-col-text">${stage.aiMode}</div>
      </div>
    </div>
    ${stage.invariants ? `
      <div class="banner-footer">
        <div class="banner-footer-label">Non-Negotiable Invariants:</div>
        <div class="banner-footer-text">${stage.invariants}</div>
      </div>
    ` : ''}
  `;
  banner.classList.add("collapsed");
  banner.classList.remove("hidden");
}

// Render Progressive Disclosure Tree (Markmap with top-down org-chart & context-aware expand depth)
async function renderProgressiveTree(md, filterStage = "all") {
  if (!window.markmap) return;
  const { Transformer } = window.markmap;
  const { Markmap, loadCSS, loadJS } = window.markmap;

  const transformer = new Transformer();
  const { root, features } = transformer.transform(md);
  const { styles, scripts } = transformer.getUsedAssets(features);

  if (styles) loadCSS(styles);
  if (scripts) await loadJS(scripts, { getMarkmap: () => window.markmap });

  const svg = document.querySelector("#mindmap");
  if (!svg) return;
  svg.innerHTML = "";

  const stageColors = {
    '1. Positioning': '#e07b2a',
    '2. Spec': '#4F8EF7',
    '3. Spec Sparring': '#b91c1c',
    'Quality Invariant': '#b91c1c',
    '4. Agent Orchestration': '#10b981',
    '5. UI, Verification': '#8b5cf6',
    '6. Distribution': '#64748b'
  };

  // Context-Aware Progressive Disclosure:
  // Level 2 when 'All Stages' selected: Root -> 6 Stages -> Subcategories (Tools remain folded)
  // Level 3 when a specific stage is selected: Root -> Stage -> Subcategories -> Individual Tools
  const targetLevel = (filterStage === "all") ? 2 : 3;

  mmInstance = Markmap.create(svg, {
    layout: 'org-chart',
    color: (node) => {
      let cur = node;
      while (cur) {
        const content = cur.content || "";
        for (const [key, color] of Object.entries(stageColors)) {
          if (content.includes(key)) return color;
        }
        cur = cur.parent;
      }
      return "#1d1d1f";
    },
    duration: 250,
    maxWidth: 240,
    spacingHorizontal: 50,
    spacingVertical: 18,
    initialExpandLevel: targetLevel,
    fitRatio: 0.95
  }, root);

  setTimeout(() => {
    if (mmInstance) mmInstance.fit();
  }, 120);

  // Accordion Auto-Collapse on Sibling Branches & Viewport Re-centering
  svg.onclick = (e) => {
    if (e.target.closest("a")) return; // Permit direct link navigation

    const g = e.target.closest("g.markmap-node");
    if (!g) return;

    const d = g.__data__;
    if (!d || !d.children || !d.children.length) return;

    // Collapse all sibling branches when this node is interacted with
    if (d.parent && d.parent.children) {
      d.parent.children.forEach(sibling => {
        if (sibling !== d && sibling.children && sibling.children.length) {
          sibling.payload = sibling.payload || {};
          sibling.payload.fold = 1; // fold sibling branch
        }
      });
    }

    // Auto-fit smoothly so the active path stays centered in the viewport
    setTimeout(() => {
      if (mmInstance) mmInstance.fit();
    }, 280);
  };

  // Update Ergonomic Blueprint Banner in Tree View
  updateTreeBanner(filterStage);
}

// Toggle Tree Fold / Unfold
function toggleTreeFold() {
  if (!mmInstance) return;
  isTreeExpanded = !isTreeExpanded;

  function walk(node, fold) {
    if (node.children && node.children.length) {
      node.payload = node.payload || {};
      node.payload.fold = fold ? 1 : 0;
      node.children.forEach(c => walk(c, fold));
    }
  }

  walk(mmInstance.state.data, !isTreeExpanded);
  mmInstance.renderData(mmInstance.state.data);
  mmInstance.fit();
}

// Initialize Application & Fetch STACK.md
function initApp() {
  // Auto-upgrade unencrypted HTTP to HTTPS on evolvpm.com
  if (location.protocol === 'http:' && location.hostname.endsWith('evolvpm.com')) {
    location.href = 'https://' + location.host + location.pathname + location.search + location.hash;
    return;
  }

  fetch('./STACK.md')
    .then(res => {
      if (!res.ok) throw new Error("HTTP " + res.status + " " + res.statusText);
      return res.text();
    })
    .then(text => {
      rawMarkdown = text;
      stagesData = parseMarkdownToData(rawMarkdown);
      renderGrid("all");
    })
    .catch(err => {
      console.warn("fetch failed:", err.message);
      const wrap = document.getElementById("grid-wrap");
      if (wrap) {
        if (location.protocol === 'file:') {
          wrap.innerHTML = `
            <div class="error-banner">
              <strong>Local CORS Protocol Notice</strong>
              <p>Browsers block <code>fetch()</code> when opening HTML directly from <code>file:///</code> scheme.</p>
              <p style="margin-top:10px;">To test locally with live markdown fetching, run in your terminal:</p>
              <p><code>npx serve .</code> or <code>python -m http.server</code></p>
              <p style="margin-top:10px; font-size:0.8rem; color:#718096;">On GitHub Pages (<strong>stack.evolvpm.com</strong>), this loads automatically over HTTPS.</p>
            </div>
          `;
        } else {
          wrap.innerHTML = `
            <div class="error-banner">
              <strong>Content Loading Notice (${err.message})</strong>
              <p>Unable to retrieve <code>STACK.md</code> from the server. The GitHub Pages deployment or DNS record may still be synchronizing.</p>
              <button onclick="location.reload()" style="margin-top:14px; padding:8px 20px; border-radius:20px; border:1px solid #c7c7cc; background:#ffffff; font-weight:600; cursor:pointer;">Retry Now</button>
            </div>
          `;
        }
      }
    });

  // HUD Controls
  const btnIn = document.getElementById("btn-zoom-in");
  const btnOut = document.getElementById("btn-zoom-out");
  const btnFit = document.getElementById("btn-fit");
  const btnToggle = document.getElementById("btn-toggle");

  if (btnIn) btnIn.addEventListener("click", () => { if (mmInstance) mmInstance.rescale(1.25); });
  if (btnOut) btnOut.addEventListener("click", () => { if (mmInstance) mmInstance.rescale(0.8); });
  if (btnFit) btnFit.addEventListener("click", () => { if (mmInstance) mmInstance.fit(); });
  if (btnToggle) btnToggle.addEventListener("click", toggleTreeFold);

  // View Switcher (Cards vs Tree)
  const btnGrid = document.getElementById("btn-view-grid");
  const btnTree = document.getElementById("btn-view-tree");
  const treeContainer = document.getElementById("tree-container");
  const gridContainer = document.getElementById("grid-container");
  const hud = document.getElementById("hud");

  if (btnGrid) {
    btnGrid.addEventListener("click", () => {
      activeView = "grid";
      btnGrid.classList.add("active");
      if (btnTree) btnTree.classList.remove("active");
      if (treeContainer) treeContainer.style.display = "none";
      if (gridContainer) gridContainer.style.display = "block";
      if (hud) hud.style.display = "none";
      renderGrid(activeStage, document.getElementById("search-input")?.value || "");
    });
  }

  if (btnTree) {
    btnTree.addEventListener("click", () => {
      activeView = "tree";
      btnTree.classList.add("active");
      if (btnGrid) btnGrid.classList.remove("active");
      if (treeContainer) treeContainer.style.display = "block";
      if (gridContainer) gridContainer.style.display = "none";
      if (hud) hud.style.display = "flex";
      renderProgressiveTree(getFilteredMarkdown(activeStage), activeStage);
    });
  }

  // Material 3 Segmented Control (Workflow Mode: All / Spec / Bug)
  document.querySelectorAll(".m3-segment-btn, .m3-segment-item, .intent-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const target = e.currentTarget || e.target.closest(".m3-segment-btn, .m3-segment-item, .intent-btn");
      if (!target) return;
      document.querySelectorAll(".m3-segment-btn, .m3-segment-item, .intent-btn").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      target.classList.add("active");
      target.setAttribute("aria-selected", "true");
      activeIntent = target.getAttribute("data-intent") || "all";

      if (activeView === "grid") {
        renderGrid(activeStage, document.getElementById("search-input")?.value || "");
      } else {
        renderProgressiveTree(getFilteredMarkdown(activeStage), activeStage);
      }
    });
  });

  // Material 3 Filter Chips (Lifecycle Stage 1 to 6) with Smooth Viewport Centering
  document.querySelectorAll(".m3-filter-chip, .filter-pill").forEach(chip => {
    chip.addEventListener("click", (e) => {
      const target = e.currentTarget || e.target.closest(".m3-filter-chip, .filter-pill");
      if (!target) return;
      document.querySelectorAll(".m3-filter-chip, .filter-pill").forEach(p => p.classList.remove("active"));
      target.classList.add("active");
      activeStage = target.getAttribute("data-stage") || "all";

      // Smooth auto-centering so active chip and surrounding stages are immediately visible
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

      if (activeView === "grid") {
        renderGrid(activeStage, document.getElementById("search-input")?.value || "");
      } else {
        renderProgressiveTree(getFilteredMarkdown(activeStage), activeStage);
      }
    });
  });

  // Live Search
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();

      if (activeView === "grid") {
        renderGrid(activeStage, query);
      } else {
        const textNodes = document.querySelectorAll("#mindmap g text");
        textNodes.forEach(t => {
          const g = t.closest("g");
          if (!query) {
            g.classList.remove("highlighted");
          } else if (t.textContent.toLowerCase().includes(query)) {
            g.classList.add("highlighted");
          } else {
            g.classList.remove("highlighted");
          }
        });
      }
    });
  }
}

// DOM ready
document.addEventListener("DOMContentLoaded", initApp);
