# AI-Assisted Data Science Project Studio — course materials

This repo holds the materials for the proposed course **AI-Assisted Data Science
Project Studio** (a class-proposal demo).

## Layout

```
website/   The course site + student-website template (Vite + React + TS).
           Run / build from here. See website/README.md.
.github/   GitHub Pages deploy workflow (must live at the repo root).
```

More standard course materials (syllabus, Canvas pages, assignment handouts,
rubrics, etc.) will live alongside `website/` at the repo root as they're added.

## The website

```bash
cd website
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to website/dist/
```

Pushed to GitHub with Pages set to "GitHub Actions", the workflow in
`.github/workflows/deploy.yml` builds `website/` and publishes it automatically.
See [website/README.md](website/README.md) for full details.
