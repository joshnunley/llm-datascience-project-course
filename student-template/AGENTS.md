# AGENTS.md — context for AI coding assistants (e.g. Codex)

If you are an AI assistant working in this repo, read this first. (Codex and most
AI coding tools automatically look for an `AGENTS.md` file.)

## What this repo is
This is a **student's personal project website** for the course **AI-Assisted
Data Science Project Studio**. It was started from the course's student template.
It has two pages that are the course's main graded artifacts:

- **Project Explainer** (`src/content/explainer.ts`) — the final, honest write-up
  of the student's data science project (question → data → why it matters →
  method → validation → findings → limitations → implications).
- **Project Journal** (`src/content/journal.ts`) — a dated, biweekly log of how
  the project is actually going. Every entry covers the same six sections:
  what I set out to do → what I did and what happened → how I used Codex →
  how I checked the result → where I am stuck → what I plan to do next.

## The spirit of the course (help accordingly)
The course grades the **trail of reasoning, not just the polished result**
("grade the trail, not just the artifact"). You are a tool the student *directs
and checks* — not an autopilot. So when you help:

- **Keep the student responsible for the reasoning.** Explain what you changed
  and *why*, and suggest how the student can verify it themselves.
- **Help the student document their AI use** in the journal's "How I used Codex"
  section: what they asked, what they accepted, what they changed, and how they
  checked it.
- **Don't invent results.** In the explainer, only claim what the analysis
  actually showed; state limitations honestly.
- **Protect accessibility — it is graded.** Every image needs real `alt` text;
  use headings and captions; keep readable contrast; write plain-language
  summaries.

## How the site is built (edit DATA, not the engine)
- Vite + React + TypeScript. **All content is plain data in `src/content/`** —
  change content there; you rarely need to touch the page components.
- Both pages render as **connected nodes**: an ordered list of `StoryNode`s
  (a title + body + optional figure) drawn as connected cards. **Keep this
  structure.** The schema is in `src/content/types.ts`.
- Do **not** modify the layout engine unless explicitly asked:
  `src/layout/rectForceLayout.ts`, `src/components/ExhibitSequence.tsx`.

## Common tasks → where to edit
- Student name / project title / intro → `src/content/siteInfo.ts`
- Fill in an explainer section → the matching node in `src/content/explainer.ts`
- Add a journal entry → add a `JournalEntry` to `entries` in
  `src/content/journal.ts` (cover all six sections listed in its `sections`)
- Add an image → put the file in `src/assets/`, `import` it, and set real `alt`
  text on its figure.

## Run / deploy
- `npm install`, then `npm run dev` (local) or `npm run build` (production → `dist/`).
- Deploys to GitHub Pages via `.github/workflows/deploy.yml`
  (repo Settings → Pages → Source: **GitHub Actions**).

## Guardrails
- Do not remove the explainer or journal pages, the connected-node structure, or
  the accessibility features.
- Prefer small, explained changes the student can understand and check.
