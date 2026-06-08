# AI-Assisted Data Science Project Studio — course materials

This repo holds the materials for the proposed course **AI-Assisted Data Science
Project Studio** (a class-proposal demo).

## Layout

```
website/           The public course site (Vite + React + TS): pitch, example
                   explainer + journal, and setup tutorials. See website/README.md.
student-template/  The self-contained starter students copy for their OWN project
                   website (just the explainer + journal). See student-template/README.md.
.github/           GitHub Pages deploy workflow for the course site (must be at the
                   repo root). The student template ships its own workflow inside it.
```

More standard course materials (syllabus, Canvas pages, assignment handouts,
rubrics, etc.) will live alongside these folders at the repo root as they're added.

## The course site

```bash
cd website && npm install && npm run dev
```

Pushed to GitHub with Pages set to "GitHub Actions", `.github/workflows/deploy.yml`
builds `website/` and publishes it automatically.

## The student template — and how students get it (no monorepo clone)

`student-template/` is a complete mini-repo. Students should **not** clone this
whole course repo to use it. Two clean ways to distribute it:

- **degit** (works today): `npx degit <user>/llm-datascience-project-course/student-template my-project`
  downloads only that subfolder, with no git history or course materials.
- **GitHub template repository** (recommended once the course is real): push
  `student-template/` to its own repo and mark it a *template repository*, so
  students click **"Use this template"** and get a fresh repo + their own GitHub
  Pages — matching the course's "deploy from a starter template" assignment.

It includes an `AGENTS.md` so Codex (which auto-reads that file) gets context on
the course's intent and how to use the template when a student opens it.
