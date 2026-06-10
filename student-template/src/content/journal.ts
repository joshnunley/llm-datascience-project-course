import type { ProjectJournal } from './types';

// YOUR PROJECT JOURNAL — a dated log of how the project is actually going,
// written every two weeks. Every entry covers the same six sections (see
// `sections`) so your reasoning — and your use of Codex — stays visible. Your
// latest entry is what you walk the class through at the biweekly stand-up,
// and with each entry you also submit three Codex prompts and their responses
// privately on Canvas.
//
// The first entry is a TEMPLATE explaining each section; keep it or delete it.
// The second is a STARTER for your first real entry — replace its text.
//
// Tip for Codex: "Add a journal entry dated <date> summarizing what I did in
// <files/notes>, following the six-part structure." Always fill in the
// 'How I used Codex' section — what you asked, accepted, changed, and how you
// checked it.

export const projectJournal: ProjectJournal = {
  eyebrow: 'Project journal',
  title: 'Project Journal',
  summary:
    'A dated log of how the project is actually going, written every two weeks. ' +
    'Every entry covers the same six parts. Use the date selector to move between entries.',
  sections: [
    'What I set out to do',
    'What I did and what happened',
    'How I used Codex',
    'How I checked the result',
    'Where I am stuck',
    'What I plan to do next',
  ],
  entries: [
    {
      id: 'template',
      date: 'template',
      dateLabel: 'Template',
      title: 'How to write a journal entry',
      summary:
        'Copy this structure for every entry. A few honest, specific sentences per section are enough. ' +
        'Write it the way you would explain the last two weeks to a teammate.',
      nodes: [
        {
          id: 't-goal',
          marker: '01',
          label: 'What I set out to do',
          title: 'Name the goal for these two weeks.',
          summary:
            'Say what you wanted to get done and why it was the right next step for the project. ' +
            'Most of the time this is the plan from your last entry, and if the plan changed, say why. ' +
            'A clear goal lets a reader see whether you got there.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 't-did',
          marker: '02',
          label: 'What I did and what happened',
          title: 'Describe the work and how it turned out.',
          summary:
            'The data you touched, the code you wrote or ran, and the results. ' +
            'Include the attempts that failed and the decisions you changed along the way. ' +
            'The dead ends are useful to your future self and to your instructor, so write them down instead of cleaning them out.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 't-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'Record what you asked and what you did with the answer.',
          summary:
            'Write down what you asked Codex, what you accepted unchanged, and what you changed. ' +
            'Include anything it got wrong or that you did not understand, and how you noticed. ' +
            'Finish with how you confirmed the code itself does what you asked. ' +
            'A one-line summary of each prompt is enough, and if you barely used Codex these two weeks beyond the three prompts you submit on Canvas, say so.',
          caption:
            'Example. "I asked Codex for a 7-day rolling average of daily rides. Its first version silently dropped the first week of data, which I caught by comparing row counts before and after."',
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 't-checked',
          marker: '04',
          label: 'How I checked the result',
          title: 'Show why you believe the result.',
          summary:
            'Beyond confirming the code runs, show why the result itself is right. ' +
            'That can be a baseline to beat, a plot that should look a certain way, or a held-out set the model never saw. ' +
            'If you have not checked a number yet, say so here rather than reporting it as a finding.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 't-stuck',
          marker: '05',
          label: 'Where I am stuck',
          title: 'Name the thing that is blocking or confusing you.',
          summary:
            'The error you cannot explain, the result that does not make sense, or the decision you keep going back and forth on. ' +
            'Writing it down tells your instructor where to help, and it gives the class something real to talk about at the stand-up. ' +
            'If nothing is blocking you right now, name the result you trust least or the assumption you most want a second opinion on.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 't-next',
          marker: '06',
          label: 'What I plan to do next',
          title: 'Leave a starting point for the next two weeks.',
          summary:
            'The next concrete step and any open questions. ' +
            'When you sit down to work again, this is where you pick up.',
          scale: 'medium',
          placement: 'left',
        },
      ],
    },
    {
      id: 'entry-1',
      date: '2026-01-01',
      dateLabel: 'Entry 1 · (add date)',
      title: 'Your first entry',
      summary: 'Replace this with your first real entry. Set the date above to the day you worked.',
      nodes: [
        {
          id: 'e1-goal',
          marker: '01',
          label: 'What I set out to do',
          title: 'What I set out to do',
          summary: 'Replace this: the goal for these two weeks, and why it was the right next step.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'e1-did',
          marker: '02',
          label: 'What I did and what happened',
          title: 'What I did and what happened',
          summary: 'Replace this: the work you did and how it turned out, including the dead ends.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 'e1-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'How I used Codex',
          summary:
            'Replace this: what you asked Codex, what you accepted or changed, and how you confirmed the code does what you asked.',
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 'e1-checked',
          marker: '04',
          label: 'How I checked the result',
          title: 'How I checked the result',
          summary: 'Replace this: why you believe the result itself is right, beyond the code running.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'e1-stuck',
          marker: '05',
          label: 'Where I am stuck',
          title: 'Where I am stuck',
          summary: 'Replace this: what is blocking or confusing you, or the result you trust least.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 'e1-next',
          marker: '06',
          label: 'What I plan to do next',
          title: 'What I plan to do next',
          summary: 'Replace this: the next concrete step and any open questions.',
          scale: 'medium',
          placement: 'left',
        },
      ],
    },
  ],
};
