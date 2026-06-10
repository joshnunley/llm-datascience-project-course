import seasonalRides from '../assets/charts/seasonal-rides.svg';
import predictedVsActual from '../assets/charts/predicted-vs-actual.svg';
import type { ProjectJournal } from './types';

// The project journal is the running log of the project. Students add a dated
// entry every two weeks, and every entry walks the same six sections so the
// journal ends up telling the honest story of how the project actually went.
// Each entry is also what the student walks the class through at the biweekly
// stand-up.
//
// The first "entry" below is an annotated template (each node explains what to
// write). The next two are worked examples from the sample bike-share project.
// Section 03 records Codex use and code-level checks. Section 04 is about why
// the result itself is right. The worked examples model that boundary, an
// entry-to-entry continuity (wk6 picks up wk4's blocker), and one case of
// Codex getting something wrong and a check catching it.

export const projectJournal: ProjectJournal = {
  eyebrow: 'Worked example and guidelines',
  title: 'Project Journal',
  summary:
    'A dated log of how the project is actually going, written every two weeks. ' +
    'Every entry covers the same six parts, and your latest entry is what you walk the class through at the stand-up. ' +
    'With each entry you also submit three Codex prompts and their responses privately on Canvas. ' +
    'The example entries below are from my own bike-share project. ' +
    'Use the buttons below to move between entries.',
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
      dateLabel: 'Wk 0 · Template',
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
            'The dead ends are useful to your future self and to me, so write them down instead of cleaning them out.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 't-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'Record what you asked and what you did with the answer.',
          summary:
            'Write down what you asked Codex, what you accepted as it was, and what you changed. ' +
            'Include anything it got wrong or that you did not understand, and how you noticed. ' +
            'Finish with how you confirmed the code itself does what you asked. ' +
            'A one-line summary of each prompt is enough, and if you barely used Codex these two weeks, say so.',
          caption:
            'Example. "I asked Codex for a time-based train and test split. Its first version put the boundary day in both sets, which I caught by printing the date ranges of each set."',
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
            'Writing it down tells me where to help, and it gives the class something real to talk about at the stand-up. ' +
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
      id: 'wk4',
      date: '2026-09-22',
      dateLabel: 'Wk 4 · Sep 22',
      title: 'Got the data loaded and took a first look',
      summary:
        'I loaded the bike-share data, took a first look at it, and worked through a problem with how the dates were stored.',
      nodes: [
        {
          id: 'w4-goal',
          marker: '01',
          label: 'What I set out to do',
          title: 'Load the data and understand what is in it.',
          summary:
            'My goal for these two weeks was to get the daily bike-share CSV into a pandas DataFrame and figure out what each column means before building anything.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w4-did',
          marker: '02',
          label: 'What I did and what happened',
          title: 'Loaded the CSV and plotted rides over time.',
          summary:
            'I read the CSV, printed the first rows, and plotted total daily rides across the two years. ' +
            'There is a clear seasonal wave, with more rides in summer and fewer in winter. ' +
            'When I tried to group rides by month, pandas raised an error on the date column. ' +
            'Checking the column types showed the dates were stored as text rather than as real dates, so I needed to parse them before the grouping would work.',
          caption: 'Total daily rides across two years, with a 14-day average over the noisier daily counts.',
          figure: {
            src: seasonalRides,
            alt: 'Daily bike-share rides over two years. Rides rise in summer and fall in winter, and a 14-day average line shows the trend over the noisier daily counts.',
          },
          scale: 'large',
          placement: 'right',
        },
        {
          id: 'w4-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'Asked Codex how to parse the dates.',
          summary:
            'I asked Codex to convert the text date column to datetime and pull out month and weekday. ' +
            'I read the code before running it and renamed the variables to match my own. ' +
            'To check the code itself, I ran it on a few rows first and compared the parsed dates against the original strings.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w4-checked',
          marker: '04',
          label: 'How I checked the result',
          title: 'Checked the parsed column as a whole.',
          summary:
            'After parsing the full column I counted missing values and found no new ones, and the earliest and latest dates matched the two-year range I expected. ' +
            'The monthly averages now follow the same seasonal pattern as the daily plot.',
          scale: 'medium',
          placement: 'right',
        },
        {
          id: 'w4-stuck',
          marker: '05',
          label: 'Where I am stuck',
          title: 'I am not sure how to split time-ordered data.',
          summary:
            'I know I need to hold out data for testing, but these are ordered days, and I am not sure whether a random split is okay here. ' +
            'I want to talk this through at the stand-up.',
          scale: 'small',
          placement: 'left',
        },
        {
          id: 'w4-next',
          marker: '06',
          label: 'What I plan to do next',
          title: 'Lock in the question and the split.',
          summary:
            'Next I will commit to the prediction question, predicting total daily rides, list candidate features, and decide how to split training and test data given that the days are ordered in time.',
          scale: 'medium',
          placement: 'right',
        },
      ],
    },
    {
      id: 'wk6',
      date: '2026-10-06',
      dateLabel: 'Wk 6 · Oct 6',
      title: 'A first baseline and a splitting mistake',
      summary:
        'I built a first regression baseline, found a data leakage problem in how I split the data, and fixed it.',
      nodes: [
        {
          id: 'w6-goal',
          marker: '01',
          label: 'What I set out to do',
          title: 'Get an honest baseline working.',
          summary:
            'My goal was to train a simple model that predicts daily rides and get a first error number I can trust and improve on. ' +
            'This was the plan from my last entry.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w6-did',
          marker: '02',
          label: 'What I did and what happened',
          title: 'Trained a linear regression and caught a problem.',
          summary:
            'I trained a linear regression on temperature, humidity, windspeed, season, holiday, and weekday, and measured mean absolute error. ' +
            'The first error looked too good, a small fraction of the day-to-day swing in ride counts. ' +
            'When I dug in, I found the run was still using an old notebook cell that split the data randomly. ' +
            'That was the exact question I had raised at the last stand-up, and the answer from that discussion held. ' +
            'A random split tests the model on days surrounded by days it has already seen, which leaks information from the future. ' +
            'The test set has to be a later period.',
          scale: 'large',
          placement: 'right',
        },
        {
          id: 'w6-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'Used Codex to rewrite the split.',
          summary:
            'I asked Codex to replace the random split with a chronological one, training on the first eighteen months and testing on the last six. ' +
            'Its first version put the boundary day in both sets. ' +
            'I caught that by printing the earliest and latest dates in each set, fixed the overlap, and reran the training.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w6-checked',
          marker: '04',
          label: 'How I checked the result',
          title: 'Compared the model to a seasonal-average baseline.',
          summary:
            'The honest error is higher than the leaky one, which makes sense. ' +
            'To be sure the model is doing real work, I compared it to a baseline that always predicts the seasonal average computed from the training months. ' +
            'The model beats that baseline, so the weather and calendar features carry real signal.',
          caption: 'Actual and predicted daily rides on the held-out later period, after switching to a time-based split.',
          figure: {
            src: predictedVsActual,
            alt: 'Actual and predicted daily rides for the held-out final months. The predicted line follows the actual line closely, without the suspiciously perfect fit from the random split.',
          },
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 'w6-stuck',
          marker: '05',
          label: 'Where I am stuck',
          title: 'I am not sure the linear model is enough.',
          summary:
            'The errors look larger on hot days and holidays, which makes me think some relationships are not linear. ' +
            'I am unsure whether to spend time on new features or switch to a tree model first.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w6-next',
          marker: '06',
          label: 'What I plan to do next',
          title: 'Try a tree model and compare fairly.',
          summary:
            'Next I will fit a gradient-boosted tree, compare it to the linear baseline on the same time split, and look at which features matter most.',
          scale: 'medium',
          placement: 'right',
        },
      ],
    },
  ],
};
