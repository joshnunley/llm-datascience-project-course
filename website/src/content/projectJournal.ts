import seasonalRides from '../assets/charts/seasonal-rides.svg';
import predictedVsActual from '../assets/charts/predicted-vs-actual.svg';
import type { ProjectJournal } from './types';

// The project journal is the RUNNING LOG of your project — the "trail" we grade,
// not just the final artifact. You add a dated entry on a regular cadence
// (biweekly in this course). Every entry follows the same structure so that, by
// the end, the journal tells the honest story of how the project actually went:
// what you tried, what broke, where you got stuck, how you used AI, and how you
// checked that your results were real.
//
// The first entry below is an annotated TEMPLATE (each node explains what to
// write). The next two are WORKED EXAMPLES on the sample bike-share project.

export const projectJournal: ProjectJournal = {
  eyebrow: 'Worked example + guidelines',
  title: 'Project Journal',
  summary:
    'A dated, biweekly log of how the project actually went. Use the date selector to move between entries. ' +
    'Every entry covers the same parts so your reasoning — and your use of AI — stays visible.',
  sections: [
    'Session goal — what you set out to do, and why',
    'What I tried — the concrete steps and experiments',
    'What changed / what failed — results, dead ends, course corrections',
    'Where I got stuck — the confusion or blocker',
    'How I used AI — what you asked, what you accepted/changed, how you checked it',
    'How I checked the result — validation and sanity checks',
    'Next steps — what’s next and the open questions',
  ],
  entries: [
    {
      id: 'template',
      date: 'template',
      dateLabel: 'Wk 0 · Template',
      title: 'How to write a journal entry',
      summary:
        'Copy this structure for every entry. Keep it short and specific — a few honest sentences per section beat a polished essay.',
      nodes: [
        {
          id: 't-goal',
          marker: '01',
          label: 'Session goal',
          title: 'What did you set out to do?',
          summary:
            'Name the one thing you wanted to accomplish this session and how it fits the overall project plan. ' +
            'A goal makes the rest of the entry meaningful — the reader can see whether you got there.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 't-tried',
          marker: '02',
          label: 'What I tried',
          title: 'What did you actually do?',
          summary:
            'The concrete steps: the data you touched, the code you wrote or ran, the experiments you set up. ' +
            'Enough that you (or a classmate) could retrace it later.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 't-changed',
          marker: '03',
          label: 'What changed / failed',
          title: 'What worked, and what didn’t?',
          summary:
            'Results, dead ends, and course corrections. Failures are not embarrassing here — they are the most useful part of the trail. ' +
            'Write down what surprised you and what you changed because of it.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 't-stuck',
          marker: '04',
          label: 'Where I got stuck',
          title: 'What confused or blocked you?',
          summary:
            'The error you couldn’t explain, the result that didn’t make sense, the decision you weren’t sure about. ' +
            'Naming the stuck point early is how you get unstuck — and it tells the instructor where to help.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 't-ai',
          marker: '05',
          label: 'How I used AI',
          title: 'What did you ask the AI — and how did you check it?',
          summary:
            'This course expects you to use AI and to stay responsible for it. Record what you asked Codex, ' +
            'what you accepted as-is, what you changed, and — most importantly — how you verified that the answer was actually correct.',
          caption:
            'Example: “Asked Codex to write a time-based train/test split. It gave one, but I checked the date boundaries by printing them and fixed an off-by-one so no future data leaked into training.”',
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 't-checked',
          marker: '06',
          label: 'How I checked the result',
          title: 'How do you know the result is real?',
          summary:
            'The sanity checks and validation you ran: a baseline to beat, a sensible metric, a look for leakage or overfitting. ' +
            'A number with no check behind it doesn’t belong in the explainer yet.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 't-next',
          marker: '07',
          label: 'Next steps',
          title: 'What’s next?',
          summary:
            'The next concrete action and any open questions. This is the hook for your next entry — future-you will thank present-you for leaving a clear starting point.',
          scale: 'medium',
          placement: 'right',
        },
      ],
    },
    {
      id: 'wk2',
      date: '2026-09-08',
      dateLabel: 'Wk 2 · Sep 8',
      title: 'Got the data loaded and took a first look',
      summary:
        'Loaded the bike-share dataset, did a first exploratory pass, and hit a snag with how dates were stored.',
      nodes: [
        {
          id: 'w2-goal',
          marker: '01',
          label: 'Session goal',
          title: 'Load the data and understand what’s in it.',
          summary:
            'Goal for today: get the daily bike-share CSV into a pandas DataFrame and figure out what the columns mean before doing anything fancy.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w2-tried',
          marker: '02',
          label: 'What I tried',
          title: 'Loaded the CSV and plotted rides over time.',
          summary:
            'Read the CSV, printed the first rows, checked column types, and plotted total daily rides across the two years to see the shape of the data.',
          caption: 'There’s a clear seasonal wave — more rides in summer, fewer in winter — plus a steady weekly rhythm.',
          figure: { src: seasonalRides, alt: 'Daily bike-share rides over two years with a clear seasonal wave — more rides in summer, fewer in winter — and a 14-day average line over the noisier daily counts.' },
          scale: 'large',
          placement: 'right',
        },
        {
          id: 'w2-changed',
          marker: '03',
          label: 'What changed / failed',
          title: 'The date column wasn’t actually a date.',
          summary:
            'My “group by month” gave nonsense because the date column was stored as text. Once I realized that, I parsed it into real dates and the grouping worked.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w2-stuck',
          marker: '04',
          label: 'Where I got stuck',
          title: 'Confused why monthly averages looked random.',
          summary:
            'Spent a while confused before noticing the dtype was “object,” not datetime. Lesson: check column types early.',
          scale: 'small',
          placement: 'right',
        },
        {
          id: 'w2-ai',
          marker: '05',
          label: 'How I used AI',
          title: 'Asked Codex how to parse the dates.',
          summary:
            'Asked Codex to convert the text date column to datetime and extract month and weekday. I read the suggested code, ran it on a few rows, and confirmed the parsed dates matched the originals before trusting it.',
          caption: 'Accepted the parsing line; rewrote the variable names to match my code; verified by spot-checking five rows.',
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 'w2-next',
          marker: '07',
          label: 'Next steps',
          title: 'Pick the question and the target.',
          summary:
            'Next session: lock in the prediction question (daily total rides), list candidate features, and decide how I’ll split train vs. test given that this is time-ordered data.',
          scale: 'medium',
          placement: 'left',
        },
      ],
    },
    {
      id: 'wk4',
      date: '2026-09-22',
      dateLabel: 'Wk 4 · Sep 22',
      title: 'First baseline model — and a leakage scare',
      summary:
        'Built a first regression baseline, caught a data-leakage problem in how I was splitting the data, and fixed it.',
      nodes: [
        {
          id: 'w4-goal',
          marker: '01',
          label: 'Session goal',
          title: 'Get any honest baseline working.',
          summary:
            'Goal: train a simple model to predict daily rides and get a first, trustworthy error number to improve on.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w4-tried',
          marker: '02',
          label: 'What I tried',
          title: 'Linear regression on weather + calendar features.',
          summary:
            'Trained a linear regression using temperature, humidity, windspeed, season, holiday, and weekday, then measured mean absolute error.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 'w4-changed',
          marker: '03',
          label: 'What changed / failed',
          title: 'The first error looked too good.',
          summary:
            'My first MAE was suspiciously low. Digging in, I found I’d split the data randomly — so the model was tested on days surrounded by days it had already seen. That’s leakage for time-ordered data.',
          scale: 'large',
          placement: 'left',
        },
        {
          id: 'w4-stuck',
          marker: '04',
          label: 'Where I got stuck',
          title: 'Why is a random split wrong here?',
          summary:
            'I wasn’t sure at first why random splitting was a problem. Worked through it: in the real use case you predict the FUTURE, so the test set has to be a later time period, not random days.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 'w4-ai',
          marker: '05',
          label: 'How I used AI',
          title: 'Used Codex to switch to a time-based split — and checked it.',
          summary:
            'Asked Codex to replace the random split with a chronological one (train on the first ~18 months, test on the last ~6). I checked it by printing the min/max dates of each set to confirm no overlap, and re-ran the model.',
          caption:
            'Accepted the split logic but added the date-boundary printouts myself so I could verify there was no overlap. The honest MAE is higher — and believable.',
          figure: { src: predictedVsActual, alt: 'Actual versus predicted daily rides on the held-out later period; after switching to a time-based split, the predicted line tracks the actual line without the suspiciously perfect fit from before.' },
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 'w4-checked',
          marker: '06',
          label: 'How I checked the result',
          title: 'Compared against a “seasonal average” baseline.',
          summary:
            'To make sure the model is doing real work, I compared it to a dumb baseline that just predicts the seasonal average. The model beats it, so the features are carrying real signal.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w4-next',
          marker: '07',
          label: 'Next steps',
          title: 'Try a tree model and look at feature importance.',
          summary:
            'Next: fit a gradient-boosted tree to capture nonlinearities, compare it fairly to the linear baseline on the same time split, and see which features matter most.',
          scale: 'medium',
          placement: 'right',
        },
      ],
    },
  ],
};
