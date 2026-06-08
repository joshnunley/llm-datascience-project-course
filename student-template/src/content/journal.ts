import type { ProjectJournal } from './types';

// YOUR PROJECT JOURNAL — a dated, biweekly log of how the project actually went.
// Add a new entry to `entries` each session/cycle. Every entry covers the same
// parts (see `sections`) so your reasoning — and your use of AI — stays visible.
//
// The first entry is a TEMPLATE explaining each part; keep it or delete it.
// The second is a STARTER for your first real entry — replace its text.
//
// Tip for Codex: "Add a journal entry dated <date> summarizing what I did in
// <files/notes>, following the 7-part structure." Always fill in the
// 'How I used AI' part — what you asked, accepted, changed, and how you checked it.

export const projectJournal: ProjectJournal = {
  eyebrow: 'Project journal',
  title: 'Project Journal',
  summary: 'A dated log of how the project actually went. Use the date selector to move between entries.',
  sections: [
    'Session goal — what you set out to do, and why',
    'What I tried — the concrete steps and experiments',
    'What changed / failed — results, dead ends, course corrections',
    'Where I got stuck — the confusion or blocker',
    'How I used AI — what you asked, what you accepted/changed, how you checked it',
    'How I checked the result — validation and sanity checks',
    'Next steps — what’s next and the open questions',
  ],
  entries: [
    {
      id: 'template',
      date: 'template',
      dateLabel: 'Template',
      title: 'How to write a journal entry',
      summary: 'Copy this structure for every entry. A few honest sentences per part beats a polished essay.',
      nodes: [
        { id: 't-goal', marker: '01', label: 'Session goal', title: 'What did you set out to do?', summary: 'Name the one thing you wanted to accomplish, and how it fits your project plan.', scale: 'medium', placement: 'left' },
        { id: 't-tried', marker: '02', label: 'What I tried', title: 'What did you actually do?', summary: 'The concrete steps: data touched, code written/run, experiments set up.', scale: 'medium', placement: 'right' },
        { id: 't-changed', marker: '03', label: 'What changed / failed', title: 'What worked, and what didn’t?', summary: 'Results, dead ends, and course corrections. Failures are the most useful part of the trail.', scale: 'medium', placement: 'left' },
        { id: 't-stuck', marker: '04', label: 'Where I got stuck', title: 'What confused or blocked you?', summary: 'The error, the surprising result, or the decision you weren’t sure about. Naming it early is how you get unstuck.', scale: 'medium', placement: 'right' },
        { id: 't-ai', marker: '05', label: 'How I used AI', title: 'What did you ask the AI — and how did you check it?', summary: 'What you asked, what you accepted as-is, what you changed, and how you verified the answer was correct.', scale: 'large', placement: 'wide' },
        { id: 't-checked', marker: '06', label: 'How I checked the result', title: 'How do you know the result is real?', summary: 'The sanity checks and validation you ran (a baseline to beat, a sensible metric, a look for leakage/overfitting).', scale: 'medium', placement: 'left' },
        { id: 't-next', marker: '07', label: 'Next steps', title: 'What’s next?', summary: 'The next concrete action and any open questions — the hook for your next entry.', scale: 'medium', placement: 'right' },
      ],
    },
    {
      id: 'entry-1',
      date: '2026-01-01',
      dateLabel: 'Entry 1 · (add date)',
      title: 'Your first entry',
      summary: 'Replace this with your first real entry. Set the date above to the day you worked.',
      nodes: [
        { id: 'e1-goal', marker: '01', label: 'Session goal', title: 'Session goal', summary: 'Replace this: what did you set out to do?', scale: 'medium', placement: 'left' },
        { id: 'e1-tried', marker: '02', label: 'What I tried', title: 'What I tried', summary: 'Replace this: the concrete steps you took.', scale: 'medium', placement: 'right' },
        { id: 'e1-changed', marker: '03', label: 'What changed / failed', title: 'What changed / failed', summary: 'Replace this: results, dead ends, course corrections.', scale: 'medium', placement: 'left' },
        { id: 'e1-stuck', marker: '04', label: 'Where I got stuck', title: 'Where I got stuck', summary: 'Replace this: what confused or blocked you.', scale: 'medium', placement: 'right' },
        { id: 'e1-ai', marker: '05', label: 'How I used AI', title: 'How I used AI', summary: 'Replace this: what you asked, accepted, changed, and how you checked it.', scale: 'large', placement: 'wide' },
        { id: 'e1-checked', marker: '06', label: 'How I checked the result', title: 'How I checked the result', summary: 'Replace this: the validation and sanity checks you ran.', scale: 'medium', placement: 'left' },
        { id: 'e1-next', marker: '07', label: 'Next steps', title: 'Next steps', summary: 'Replace this: what’s next and any open questions.', scale: 'medium', placement: 'right' },
      ],
    },
  ],
};
