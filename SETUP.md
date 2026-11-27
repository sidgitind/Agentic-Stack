# Setup Guide — stack.evolvpm.com on GitHub Pages

## Step 1 — Create GitHub Repository

1. Go to [github.com/sidgitind](https://github.com/sidgitind)
2. Click **New repository** → name it `agentic-stack`
3. Set visibility to **Public**
4. Push or upload the contents of `c:\Development\Projects\Content\agentic-stack`:
   * `STACK.md`
   * `index.html`
   * `CNAME`
   * `README.md`

```bash
cd c:\Development\Projects\Content\agentic-stack
git init
git add .
git commit -m "feat: initial agentic software development stack visualizer"
git branch -M main
git remote add origin https://github.com/sidgitind/agentic-stack.git
git push -u origin main
```

---

## Step 2 — Enable GitHub Pages

1. In GitHub repo, go to **Settings** → **Pages**
2. **Build and deployment:**
   * Source: `Deploy from a branch`
   * Branch: `main` → Folder: `/ (root)`
   * Click **Save**
3. Under **Custom domain**, enter: `stack.evolvpm.com`
4. Confirm `CNAME` exists in repo root.

---

## Step 3 — Add CNAME Record in BigRock (DNS)

1. Log in to **BigRock** → Go to **Manage Orders** → select `evolvpm.com`
2. Under **MANAGE DNS RECORDS**, click the **CNAME Records** tab
3. Add a new CNAME record:
   * **Host Name:** `stack`
   * **Value / Points to:** `sidgitind.github.io`
   * **TTL:** `3600` (or lowest available)
4. Click **Save Record**.

---

## Step 4 — Verification

1. DNS propagation typically takes 15–30 minutes (up to 24 hours).
2. Visit `http://stack.evolvpm.com`.
3. Once DNS resolves, return to GitHub Pages settings and tick **Enforce HTTPS**.

*Note: Your main blog at `www.evolvpm.com` and `map.evolvpm.com` are completely unaffected.*
