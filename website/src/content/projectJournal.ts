import seasonalRides from '../assets/charts/seasonal-rides.svg';
import predictedVsActual from '../assets/charts/predicted-vs-actual.svg';
import predictedVsActualTree from '../assets/charts/predicted-vs-actual-tree.svg';
import featureImportance from '../assets/charts/feature-importance.svg';
import type { ProjectJournal } from './types';

// The project journal is the running log of the project. Students add a dated
// entry every two weeks, and every entry walks the same six sections so the
// journal ends up telling the honest story of how the project actually went.
// Each entry is also what the student walks the class through at the biweekly
// stand-up.
//
// The first "entry" below is an annotated template (each node explains what to
// write). The dated entries are worked examples from the sample bike-share
// project. Section 03 records Codex use and code-level checks. Section 04 is
// about why the result itself is right. The worked examples model that
// boundary, entry-to-entry continuity (wk6 picks up wk4's blocker, wk8 picks
// up wk6's plan), and one case of Codex getting something wrong and a check
// catching it.

export const projectJournal: ProjectJournal = {
  eyebrow: 'Worked example and guidelines',
  title: 'Project Journal',
  summary:
    'A dated log of how the project is actually going, written every two weeks. ' +
    'Every entry covers the same six parts, and your latest entry is what you walk the class through at the stand-up. ' +
    'With each entry you also submit three Codex prompts and their responses privately on Canvas. ' +
    'The dated entries below are from my own bike-share project, and the first card is the annotated template. ' +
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
            'I trained a linear regression on temperature, humidity, windspeed, working day, and holiday, and measured mean absolute error. ' +
            'The first error looked too good: a small fraction of the day-to-day swing in ride counts. ' +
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
            alt: 'Actual and predicted daily rides for the held-out final months, with the linear model’s mean absolute error of 260 rides in the title. The predicted line follows the overall shape of the actual line but overshoots on the hottest days, without the suspiciously perfect fit from the random split.',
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
    {
      id: 'wk8',
      date: '2026-10-20',
      dateLabel: 'Wk 8 · Oct 20',
      title: 'The tree model pays off',
      summary:
        'I fit the gradient-boosted tree, compared it to the linear baseline on the same time split, and looked at which features carry the signal.',
      nodes: [
        {
          id: 'w8-goal',
          marker: '01',
          label: 'What I set out to do',
          title: 'Fit the tree model and compare it fairly.',
          summary:
            'My goal was to fit a gradient-boosted tree on the same features and the same chronological split as the linear baseline, see whether it actually does better, and look at which features matter most. ' +
            'This was the plan from my last entry.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w8-did',
          marker: '02',
          label: 'What I did and what happened',
          title: 'Trained the tree on the same split and beat the baseline.',
          summary:
            'I trained a gradient-boosted tree on the same features, training on the first eighteen months and testing on the last six, exactly like the linear model. ' +
            'Mean absolute error on the held-out months dropped from 260 rides to 195. ' +
            'Most of the improvement came from the hottest days, where the linear model kept predicting more rides than actually happened. ' +
            'The tree picked up that ridership levels off and dips once it gets very hot, which a straight line in temperature cannot do.',
          caption: 'The tree model on the same held-out period the linear baseline was tested on.',
          figure: {
            src: predictedVsActualTree,
            alt: 'Actual and predicted daily rides for the held-out final months, with the tree model’s mean absolute error of 195 rides in the title. The predicted line tracks the actual line through the summer peaks where the linear model overshot.',
          },
          scale: 'large',
          placement: 'right',
        },
        {
          id: 'w8-codex',
          marker: '03',
          label: 'How I used Codex',
          title: 'Asked for the model, an explanation, and a plot.',
          summary:
            'My three Canvas prompts this time: one asked Codex to fit a gradient-boosted tree on my existing split, one asked it to explain in plain terms what gradient boosting does before I trusted a model I had never used, and one asked it to plot feature importance. ' +
            'I accepted the model code mostly unchanged but rewrote the plot labels. ' +
            'To check the code itself, I printed the earliest and latest dates in the train and test sets and confirmed they matched the linear model’s run exactly.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w8-checked',
          marker: '04',
          label: 'How I checked the result',
          title: 'Compared three models on the same held-out months.',
          summary:
            'On the same split, the seasonal-average baseline misses by 342 rides on an average day, the linear model by 260, and the tree by 195. ' +
            'That ordering makes sense, since each model can capture more of the structure in the data than the last, and none of them saw the test months during training. ' +
            'I also checked that the feature importance is plausible: temperature and working-day status dominate, and the strong temperature effect matches what the ride plots have shown since week four.',
          caption: 'Feature importance from the tree model. Temperature and working-day status carry most of the signal.',
          figure: {
            src: featureImportance,
            alt: 'Horizontal bar chart of feature importance from the tree model. Temperature is by far the largest driver, followed by working day. Humidity and windspeed contribute little, and holiday barely registers.',
          },
          scale: 'large',
          placement: 'wide',
        },
        {
          id: 'w8-stuck',
          marker: '05',
          label: 'Where I am stuck',
          title: 'I am not sure when to stop modeling.',
          summary:
            'I could probably push the error lower with tuning or new features, but every experiment costs time I also need for the final explainer. ' +
            'I am also unsure how literally to read feature importance when features are correlated, since temperature carries most of the seasonal pattern on its own. ' +
            'I want a second opinion on both at the stand-up.',
          scale: 'medium',
          placement: 'left',
        },
        {
          id: 'w8-next',
          marker: '06',
          label: 'What I plan to do next',
          title: 'Lock in the model and start the explainer.',
          summary:
            'Next I will freeze the tree model as the final result and start writing the explainer from the question through the findings. ' +
            'If time allows, I will look at the holiday errors, where I have too few days to trust the pattern.',
          scale: 'medium',
          placement: 'right',
        },
      ],
    },
  ],
};
