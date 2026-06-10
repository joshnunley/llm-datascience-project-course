# AI-Assisted Data Science Project Studio — course materials

Live demo: https://joshnunley.github.io/llm-datascience-project-course/

Materials for the proposed course **AI-Assisted Data Science Project Studio**.

## Layout

```
website/           The course website (Vite + React + TS): course overview,
                   an example project explainer + journal, and setup tutorials.
student-template/  The starter students copy for their own project website
                   (a project explainer + a project journal). See its README.
.github/           GitHub Pages deploy workflow for the course website.
```

Syllabus, Canvas pages, assignment handouts, and rubrics will live alongside
these folders as they're added.

## Run the course website

```bash
cd website
npm install
npm run dev      # local dev server — open the http://localhost:5173 URL it prints
npm run build    # production build to website/dist/
```

The course website deploys to GitHub Pages automatically via
`.github/workflows/deploy.yml` (repo Settings → Pages → Source: GitHub Actions).
