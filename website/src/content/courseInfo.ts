import coverExplainer from '../assets/placeholders/cover-explainer.svg';
import coverJournal from '../assets/placeholders/cover-journal.svg';
import coverVscode from '../assets/placeholders/cover-vscode.svg';
import type { Figure } from './types';

// Content for the course home page. The prose is drawn from the course proposal
// (the "AI-Assisted Data Science Project Studio" concept) and the four
// plain-language teaching principles.

export type NavCard = {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  href: string;
  image: Figure;
};

export const courseInfo = {
  name: 'AI-Assisted Data Science Project Studio',
  tagline:
    'Take a data science project from a question all the way to a finished, honest explanation — using AI as an assistant you direct and check.',

  intro: [
    'In this studio course, each student carries one data science project across the whole semester: ' +
      'choose a question, find public data, build and validate a model in Python, and explain what you found. ' +
      'You’ll use Codex (through IU’s ChatGPT Edu access) as a coding assistant — and stay responsible for the reasoning behind your work.',
    'You document the whole thing on your own small project website: a biweekly project journal and a final project explainer. ' +
      'The website isn’t decoration — it’s the main assessment artifact. We grade the trail of decisions, not just the polished result.',
  ],

  calloutTitle: 'What you’ll build',
  callout:
    'Your first assignment is to deploy a small project website from a starter template (this site is that template). ' +
    'From there, every two weeks you add a journal entry, and by the end you publish a clear explainer of your project.',

  principlesTitle: 'How we work',
  principles: [
    {
      title: 'Start with what you should be able to do',
      body: 'Every assignment points at a concrete skill — frame a question, validate a model, explain a result — not just “cover material.”',
    },
    {
      title: 'Remove avoidable barriers early',
      body: 'No paid tools required, starter templates provided, and accessibility (alt text, headings, captions, contrast, plain-language summaries) is built in and graded.',
    },
    {
      title: 'Notice confusion while there’s still time',
      body: 'Regular low-stakes check-ins and the journal surface where you’re stuck early, so help arrives before the deadline.',
    },
    {
      title: 'Grade the trail, not just the artifact',
      body: 'Your reasoning, your dead ends, and how you used and checked AI are part of the work — that’s what the journal makes visible.',
    },
  ],

  navTitle: 'Explore the template',
  navCards: [
    {
      id: 'explainer',
      kicker: 'Example + guidelines',
      title: 'Project Explainer',
      summary: 'The final write-up: question → data → method → validation → findings → implications. A worked example you can copy.',
      href: '#/explainer',
      image: { src: coverExplainer, alt: 'Project explainer section' },
    },
    {
      id: 'journal',
      kicker: 'Example + guidelines',
      title: 'Project Journal',
      summary: 'The biweekly running log, with a date selector and a clear structure for documenting a data science project.',
      href: '#/journal',
      image: { src: coverJournal, alt: 'Project journal section' },
    },
    {
      id: 'tutorials',
      kicker: 'Setup guides',
      title: 'Tutorials',
      summary: 'Step-by-step setup with screenshots: install VS Code, and set up Codex with your IU ChatGPT Edu account.',
      href: '#/tutorials',
      image: { src: coverVscode, alt: 'Tutorials section' },
    },
  ] as NavCard[],
};
