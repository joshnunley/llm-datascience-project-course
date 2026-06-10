# My Data Science Project — website

Your personal project website for **AI-Assisted Data Science Project Studio**.
It has two pages: a **Project Explainer** (your final write-up) and a **Project
Journal** (your dated, biweekly log). Both are built from one simple structure —
an ordered list of "connected nodes" (a title + body + optional figure).

> There's an `AGENTS.md` in this folder that gives Codex (and other AI tools)
> context about the course and how to use this template. You don't need to read
> it, but your AI assistant will.

## Get this template (no need to clone the whole course repo)

```bash
# downloads just this template into a new folder, with no git history:
npx degit joshnunley/llm-datascience-project-course/student-template my-project
cd my-project
```

(Or, if the instructor has published it as a GitHub *template repository*, click
**"Use this template"** on GitHub instead.)

## Run it

```bash
npm install
npm run dev      # local dev server — open the printed URL
npm run build    # production build to dist/
```

## Make it yours (start here)

1. **`src/content/siteInfo.ts`** — your name, project title, tagline, intro.
2. **`src/content/explainer.ts`** — replace each section's text with your project.
3. **`src/content/journal.ts`** — keep the template entry; add a real entry each cycle.
4. **Images** — drop files in `src/assets/`, import them, and write real `alt` text.

You can ask Codex things like: *"Update siteInfo.ts with my name and project
title"* or *"Add a journal entry dated 2026-09-15 from these notes."*

## Publish to GitHub Pages

Do steps 1–2 **before** your first push, or the first deploy will fail.

1. Create a new, empty repo on GitHub (no README — this folder already has one).
2. In that repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push this folder to `main` — the included workflow builds and publishes
   automatically. Since degit gives you a folder with no git history:

```bash
git init                                        # make this folder a git repo
git add .                                       # stage every file
git commit -m "Start from course template"      # first commit
git branch -M main                              # name the branch main
git remote add origin <your-repo-url>           # the URL from step 1
git push -u origin main                         # upload; triggers the deploy
```

If the first workflow run fails (e.g. Pages wasn't enabled yet), fix the
setting and re-run it from the repo's **Actions** tab.

The site uses `base: './'` + HashRouter, so it works at any
`https://<you>.github.io/<repo>/` address with no extra configuration.
