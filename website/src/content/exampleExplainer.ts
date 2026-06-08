import seasonalRides from '../assets/charts/seasonal-rides.svg';
import ridesDistribution from '../assets/charts/rides-distribution.svg';
import predictedVsActual from '../assets/charts/predicted-vs-actual.svg';
import featureImportance from '../assets/charts/feature-importance.svg';
import type { Exhibit } from './types';

// This page is two things at once:
//   1. A WORKED EXAMPLE explainer for a small data science project
//      ("Predicting daily bike-share ridership").
//   2. The GUIDELINES for writing your own explainer — each node's title/body
//      tells you what belongs in that section, and the caption shows the
//      worked example for that section.
//
// The explainer is the FINAL artifact: a clear, honest walk-through of your
// project from question to implications. Order of the nodes = the story.

export const exampleExplainer: Exhibit = {
  id: 'example-explainer',
  eyebrow: 'Worked example + guidelines',
  title: 'Project Explainer',
  summary:
    'Your final explainer walks a reader from your question to what you found and why it matters. ' +
    'Each section below is a guideline (what to write) plus a worked example from a sample project: ' +
    'predicting daily bike-share ridership from weather and calendar data.',
  heroFigure: {
    src: seasonalRides,
    alt: 'Line chart of daily bike-share rides across two years, showing a strong seasonal wave — more rides in summer, fewer in winter — with a 14-day average line highlighting the trend.',
  },
  actions: [
    { label: 'See the matching journal', href: '#/journal' },
    { label: 'Setup tutorials', href: '#/tutorials' },
  ],
  nodes: [
    {
      id: 'question',
      marker: '01',
      label: 'Question',
      title: 'Open with one clear question.',
      summary:
        'State the single question your project answers, in one sentence a non-expert could follow. ' +
        'Everything else on the page should support this. If you can’t say it in a sentence, your scope is still too fuzzy.',
      caption:
        'Example: “Can weather and calendar information predict the number of daily bike-share rides well enough to help plan bike redistribution?”',
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'data',
      marker: '02',
      label: 'Data',
      title: 'Describe the data honestly.',
      summary:
        'Where the data came from, how big it is, what each row and the key columns mean, and the caveats: ' +
        'missing values, biases, how it was collected, and anything that could mislead. A reader should trust your data because you were upfront about it.',
      caption:
        'Example: 731 daily records (2 years) from a public bike-share dataset; features include temperature, humidity, windspeed, season, holiday, and weekday; target is total daily rides.',
      figure: {
        src: ridesDistribution,
        alt: 'Histogram of daily ride counts across the two years: roughly bell-shaped and centered a little above two thousand rides per day.',
      },
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'framing',
      marker: '03',
      label: 'Why it matters',
      title: 'Say why the question is worth asking.',
      summary:
        'Give the reader a reason to care and state what you expected going in. What decision could this inform? ' +
        'What was your hypothesis? Naming your expectation up front makes your later findings honest — you can’t quietly move the goalposts.',
      caption:
        'Example: if ridership is predictable from weather, an operator can pre-position bikes on busy days. We expected warm, dry weekdays to drive the most rides.',
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'method',
      marker: '04',
      label: 'Method',
      title: 'Explain your approach — and why it fits.',
      summary:
        'Describe what you actually did: how you cleaned and split the data, the features you used, and the model(s) you chose. ' +
        'The important part is the WHY. Why this method for this question? You stay responsible for the reasoning even when AI wrote some of the code.',
      caption:
        'Example: a linear regression baseline, then a gradient-boosted tree; chosen because the relationships are likely nonlinear but we still want an interpretable baseline to compare against.',
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'validation',
      marker: '05',
      label: 'Validation',
      title: 'Show how you know you aren’t fooling yourself.',
      summary:
        'This is the section that separates a real result from a lucky one. How did you check the model? ' +
        'Did you guard against leakage and overfitting? For time-ordered data, did you split by time rather than at random? Report the metric AND why it’s the right metric.',
      caption:
        'Example: split the two years so the model trains on the past and is tested on a later, unseen period; report mean absolute error in rides and compare against a “predict the seasonal average” baseline.',
      figure: {
        src: predictedVsActual,
        alt: 'Line chart comparing actual and predicted daily rides over the held-out final months; the predicted line tracks the actual line closely, with the mean absolute error noted in the title.',
      },
      scale: 'large',
      placement: 'wide',
    },
    {
      id: 'findings',
      marker: '06',
      label: 'Findings',
      title: 'State what you actually found.',
      summary:
        'Plainly: what did the analysis show? Lead with the answer to your question, supported by your strongest figure. ' +
        'Quantify it. Resist the urge to oversell — a clear, modest, true finding is worth more than an impressive-sounding vague one.',
      caption:
        'Example: the tree model predicts daily rides within about ±12% on the held-out period, and temperature plus working-day status carry most of the signal.',
      figure: {
        src: featureImportance,
        alt: 'Horizontal bar chart of feature importance: temperature is the largest driver of predicted rides, followed by working day, then humidity, windspeed, and holiday.',
      },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'limitations',
      marker: '07',
      label: 'Limitations',
      title: 'Be clear about what this can’t claim.',
      summary:
        'Every honest project has limits. What would break your conclusion? What did you not test, and what populations or conditions does this not cover? ' +
        'Naming limitations is a strength: it shows you understand your own result.',
      caption:
        'Example: two years from one city, so it may not transfer elsewhere; it predicts totals, not station-level demand; an unusual event (a festival, a transit strike) would not be captured.',
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'implications',
      marker: '08',
      label: 'So what',
      title: 'End with the practical implication.',
      summary:
        'Close the loop back to why it matters. Given what you found (and its limits), what could someone actually do with it, ' +
        'and what is the most useful next question? Leave the reader with the takeaway, not a shrug.',
      caption:
        'Example: a simple weather-driven forecast is good enough to flag high-demand days a day ahead; a useful next step is predicting demand per station, not just citywide.',
      scale: 'large',
      placement: 'left',
    },
  ],
};
