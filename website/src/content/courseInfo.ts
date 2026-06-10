import coverExplainer from '../assets/placeholders/cover-explainer.svg';
import coverJournal from '../assets/placeholders/cover-journal.svg';
import coverVscode from '../assets/placeholders/cover-vscode.svg';
import type { Figure } from './types';

// Content for the course home page. The prose follows the course proposal
// (the "AI-Assisted Data Science Project Studio" concept appendix).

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
    'A project course where you carry one data science project across the semester and learn to use an AI coding assistant reliably.',

  intro: [
    'Each student or team in this course carries one data science project across the whole semester. ' +
      'You choose a Kaggle problem, explore and model the data in Python, and explain what you found. ' +
      'You use Codex, an AI coding assistant, throughout the course via IU’s ChatGPT Edu access. ' +
      'The goal of the course is for you to learn to use Codex reliably.',
    'You document the project on a small website of your own, built from a starter template with the same journal and explainer pages you see here. ' +
      'The site has two main pages, a biweekly project journal and a final project explainer. ' +
      'The website is the main thing I grade because it shows your reasoning over time. ' +
      'You can publish it as a portfolio piece, or submit a private version if you prefer. ' +
      'I do a Kaggle project alongside the class too, with my own website, journal, and stand-up turns.',
  ],

  calloutTitle: 'The assignments',
  callout:
    'The first assignment is to use Codex to set up, personalize, and deploy your own project site from the starter template. ' +
    'After that, every other week is a project week. In each project week, a journal entry is due; one class meeting is a dedicated work session ' +
    'and the other is the stand-up, where you walk the class through your latest entry. ' +
    'With each entry you also submit three Codex prompts and their responses privately on Canvas, each one showing a different kind of help ' +
    '(understanding the problem or the data, understanding a method or your approach, validating your approach, debugging, or explaining your work). ' +
    'At the end of the course you complete a final explainer page and present it to the class.',

  principlesTitle: 'How the course works',
  principles: [
    {
      title: 'Every assignment points at a concrete skill',
      body: 'Each assignment asks you to do something specific, like frame a question, validate a model, or explain a result, and the grading looks at how you did it, not at your Kaggle leaderboard rank.',
    },
    {
      title: 'The course should not add avoidable barriers',
      body: 'No paid tools are required. Starter templates are provided for the website and the journal, and early checkpoints help if you start with less experience in Python, statistics, web tools, or AI assistants.',
    },
    {
      title: 'Problems should surface early',
      body: 'The biweekly journal and stand-ups are designed to show where you are stuck while there is still time to do something about it.',
    },
    {
      title: 'Your reasoning is part of the work',
      body: 'The journal records what you tried, where you got stuck, how you used Codex, and how you checked the result. That record is a large part of what I grade.',
    },
  ],

  navTitle: 'Explore the site',
  navCards: [
    {
      id: 'explainer',
      kicker: 'Example and guidelines',
      title: 'Project Explainer',
      summary: 'The final write-up of the project. A worked example that walks from the question and data through method, validation, findings, and implications.',
      href: '#/explainer',
      image: { src: coverExplainer, alt: 'Project explainer section' },
    },
    {
      id: 'journal',
      kicker: 'Example and guidelines',
      title: 'Project Journal',
      summary: 'The running log of the project, written every two weeks. A worked example showing the six parts every entry covers.',
      href: '#/journal',
      image: { src: coverJournal, alt: 'Project journal section' },
    },
    {
      id: 'tutorials',
      kicker: 'Setup guides',
      title: 'Tutorials',
      summary: 'Step-by-step setup guides for VS Code, Python, and the Codex extension with your IU ChatGPT Edu account.',
      href: '#/tutorials',
      image: { src: coverVscode, alt: 'Tutorials section' },
    },
  ] as NavCard[],
};
