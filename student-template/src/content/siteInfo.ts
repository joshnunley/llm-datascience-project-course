import coverExplainer from '../assets/placeholders/cover-explainer.svg';
import coverJournal from '../assets/placeholders/cover-journal.svg';
import type { Figure } from './types';

// ─────────────────────────────────────────────────────────────────────────────
// START HERE. Replace these placeholders with your own details.
// (You can ask Codex: "Update siteInfo.ts with my name and project title.")
// ─────────────────────────────────────────────────────────────────────────────

export type NavCard = {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  href: string;
  image: Figure;
};

export const siteInfo = {
  studentName: 'Your Name',
  projectTitle: 'Your Project Title',
  tagline: 'One sentence describing your data science project — replace this.',

  intro: [
    'Replace this with a short introduction to your project: the question you are exploring and why it interests you.',
    'This site has two parts: a Project Explainer (your final write-up) and a Project Journal (your running, dated log).',
  ],

  navCards: [
    {
      id: 'explainer',
      kicker: 'Final write-up',
      title: 'Project Explainer',
      summary: 'Your project from question to findings and implications.',
      href: '/explainer',
      image: { src: coverExplainer, alt: 'Project explainer section' },
    },
    {
      id: 'journal',
      kicker: 'Running log',
      title: 'Project Journal',
      summary: 'Dated entries documenting how the project actually went.',
      href: '/journal',
      image: { src: coverJournal, alt: 'Project journal section' },
    },
  ] as NavCard[],
};
