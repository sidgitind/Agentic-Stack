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

        const toolObj = { name, url, tag, persona, when, desc, category: curCategory };
        
        if (!curStage.categories[curCategory]) {
          curStage.categories[curCategory] = [];
        }
        curStage.categories[curCategory].push(toolObj);
      }
    }
  });
  return stages;
}

// Render Grid Cards View
function renderGrid(filterStage = "all", searchQuery = "") {
  const wrap = document.getElementById("grid-wrap");
  if (!wrap) return;
  wrap.innerHTML = "";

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

    const section = document.createElement("div");
    section.className = "stage-section";
    section.setAttribute("data-stage", stage.num);
    section.innerHTML = `
      <div class="stage-header">
        <div class="stage-number">${stage.num}</div>
        <div class="stage-title">${stage.title}</div>
        <div class="stage-count">${stageToolCount} tools</div>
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
            ${tools.map(tool => `
              <div class="tool-card">
                <div>
                  <div class="tool-top">
                    <a href="${tool.url}" target="_blank" class="tool-name">${tool.name}</a>
                    <div class="badge-cluster">
                      <span class="tool-tag">${tool.tag}</span>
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
                  <a href="${tool.url}" target="_blank" class="tool-link-btn">
                    <span>Repository</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            `).join("")}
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

// Filter Markdown by Stage for Progressive Tree View
function getFilteredMarkdown(stageNum) {
  if (stageNum === "all") return rawMarkdown;
  const lines = rawMarkdown.split("\n");
  let result = [
    "---",
    "markmap:",
    "  layout: org-chart",
    "  initialExpandLevel: 3",
    "---",
    "",
    "# The Agentic Software Development Stack"
  ];
  let capturing = false;

  lines.forEach(l => {
    const clean = l.trim();
    if (clean.startsWith("## " + stageNum + ".")) {
      capturing = true;
      result.push(l);
    } else if (clean.startsWith("## ")) {
      capturing = false;
    } else if (capturing) {
      result.push(l);
    }
  });
  return result.join("\n");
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
    maxWidth: 260,
    spacingHorizontal: 40,
    spacingVertical: 24,
    initialExpandLevel: targetLevel,
    fitRatio: 0.95
  }, root);

  setTimeout(() => {
    if (mmInstance) mmInstance.fit();
  }, 150);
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
  fetch('./STACK.md')
    .then(res => {
      if (!res.ok) throw new Error("HTTP fetch failed: " + res.status);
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
        wrap.innerHTML = `
          <div class="error-banner">
            <strong>Local CORS Protocol Notice</strong>
            <p>Browsers block <code>fetch()</code> when opening HTML directly from <code>file:///</code> scheme.</p>
            <p style="margin-top:10px;">To test locally with live markdown fetching, run in your terminal:</p>
            <p><code>npx serve .</code> or <code>python -m http.server</code></p>
            <p style="margin-top:10px; font-size:0.8rem; color:#718096;">On GitHub Pages (<strong>stack.evolvpm.com</strong>), this loads automatically over HTTPS.</p>
          </div>
        `;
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

  // Filter Pills (Stage 1 to 6)
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", (e) => {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      e.target.classList.add("active");
      activeStage = e.target.getAttribute("data-stage");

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
