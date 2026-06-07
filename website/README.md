# AI-Assisted Data Science Project Studio — course site + student template

A small, static React site that serves two purposes at once:

1. **A course site** that pitches the class and shows worked examples.
2. **The starter template** students copy for their own project website.

Everything is built from one idea: a **connected-node sequence** — an ordered list
of `{ title, body, image }` nodes rendered as cards joined by curved connector
lines (a force-directed scroll layout). The **project explainer**, each
**project-journal entry**, and each **tutorial** are all just different node
sequences, so students learn one structure and reuse it everywhere.

## Sections

- **Home** (`/`) — what the course is + the four teaching principles.
- **Project Explainer** (`/explainer`) — a worked example that doubles as the
  guidelines (question → data → method → validation → findings → limitations →
  implications).
- **Project Journal** (`/journal`) — a dated, biweekly log with a **date
  selector**, an annotated template entry, and worked example entries. Each entry
  follows a fixed structure for documenting a data science project.
- **Tutorials** (`/tutorials`) — step-by-step setup guides with a screenshot slot
  per step: *Install VS Code* and *Set up Codex with your IU ChatGPT Edu account*.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Where the content lives

All content is plain TypeScript data — editing it never touches the page
components. This is what students fill in.

| File | What it is |
| --- | --- |
| `src/content/types.ts` | The shared schema (`StoryNode`, `Exhibit`, `JournalEntry`, …). |
| `src/content/exampleExplainer.ts` | The example/guideline project explainer. |
| `src/content/projectJournal.ts` | The journal structure + template + example entries. |
| `src/content/tutorials.ts` | The two setup tutorials. |
| `src/content/courseInfo.ts` | Home-page text and the four teaching principles. |

To add a journal entry: add a `JournalEntry` to `projectJournal.entries`.
To add a tutorial: add a `Tutorial` to the `tutorials` array (it gets a
`/tutorials/<id>` route automatically).

## Screenshots

The tutorials use placeholder SVGs in `src/assets/placeholders/`. Replace them
(or add real images under `src/assets/tutorials/<slug>/` and import them in
`tutorials.ts`) before publishing. Always set meaningful `alt` text — it's a
graded accessibility value in this course.

## Deploy to GitHub Pages

This site lives in the `website/` subfolder of the course-materials repo. The
deploy workflow lives at the **repo root** (`.github/workflows/deploy.yml`) — it
has to, because GitHub only runs workflows from the root — and it builds this
subfolder (`working-directory: website`, artifact `website/dist`).

1. Push the repo to GitHub.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub
   Actions**.
3. Push to `main`; the action builds and publishes automatically.

The site uses `base: './'` (relative asset URLs) and **HashRouter**, so it works
under any `https://<user>.github.io/<repo>/` path with no server-side redirect.
To move to clean URLs on a custom domain later, switch `HashRouter` →
`BrowserRouter` in `src/main.tsx` and add an SPA fallback for your host.

## Reused from the personal-website project

The connector layout engine (`src/layout/rectForceLayout.ts`) and the renderer
(`src/components/ExhibitSequence.tsx`) are ported from the personal-website
"connected nodes" project structure. The heavy 3D (Three.js) "rooms" layer was
deliberately left out to keep this a lightweight demo.
