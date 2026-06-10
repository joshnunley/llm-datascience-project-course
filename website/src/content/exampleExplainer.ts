import seasonalRides from '../assets/charts/seasonal-rides.svg';
import ridesDistribution from '../assets/charts/rides-distribution.svg';
import predictedVsActualTree from '../assets/charts/predicted-vs-actual-tree.svg';
import featureImportance from '../assets/charts/feature-importance.svg';
import type { Exhibit } from './types';

// This page is two things at once. It is a worked example explainer for a small
// data science project (predicting daily bike-share ridership), and it is the
// guidelines for writing your own explainer. Each node's title and body tell
// you what belongs in that section, and the caption shows the worked example.
//
// The explainer is the final artifact, a clear and honest walk-through of the
// project from question to implications. The order of the nodes is the story.

export const exampleExplainer: Exhibit = {
  id: 'example-explainer',
  eyebrow: 'Worked example and guidelines',
  title: 'Project Explainer',
  summary:
    'Your final explainer walks a reader from your question to what you found and why it matters. ' +
    'Each section below explains what to write, and the caption under each section shows a worked example from my own bike-share project, ' +
    'which predicts daily ridership from weather and calendar data.',
  heroFigure: {
    src: seasonalRides,
    alt: 'Line chart of daily bike-share rides across two years. Rides rise in summer and fall in winter, and a 14-day average line shows the trend.',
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
        'Everything else on the page should support it. ' +
        'If you cannot say it in one sentence, the scope of the project is probably still too fuzzy.',
      caption:
        'Example. "Can weather and calendar information predict the number of daily bike-share rides well enough to help plan bike redistribution?"',
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'data',
      marker: '02',
      label: 'Data',
      title: 'Describe the data honestly.',
      summary:
        'Say where the data came from, how big it is, and what each row and the key columns mean. ' +
        'Include the caveats. Missing values, collection quirks, and anything that could mislead a reader belong here. ' +
        'Being upfront about the data is what makes the rest of the page trustworthy.',
      caption:
        'Example. 731 daily records covering two years from a public bike-share dataset on Kaggle. Features include temperature, humidity, windspeed, working day, and holiday. The target is total daily rides.',
      figure: {
        src: ridesDistribution,
        alt: 'Histogram of daily ride counts across the two years. The distribution is roughly bell shaped and centered a little above two thousand rides per day.',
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
        'Give the reader a reason to care, and say what you expected going in. ' +
        'What decision could the result inform? What was your hypothesis? ' +
        'Writing down your expectation up front keeps the later findings honest.',
      caption:
        'Example. If ridership is predictable from weather, an operator can put bikes where they will be needed on busy days. I expected warm, dry weekdays to drive the most rides.',
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'method',
      marker: '04',
      label: 'Method',
      title: 'Explain your approach and why it fits.',
      summary:
        'Describe what you actually did. How you cleaned and split the data, the features you used, and the models you chose. ' +
        'The important part is why this method fits this question. ' +
        'You stay responsible for that reasoning even where Codex wrote some of the code.',
      caption:
        'Example. A linear regression baseline, then a gradient-boosted tree. The relationships are likely nonlinear, but the simple baseline gives me something interpretable to compare against.',
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'validation',
      marker: '05',
      label: 'Validation',
      title: 'Show how you know you are not fooling yourself.',
      summary:
        'This section is where you show the result is not just luck. ' +
        'Say how you checked the model, how you guarded against leakage and overfitting, and why your metric is the right one for the question. ' +
        'For time-ordered data, that includes splitting by time rather than at random.',
      caption:
        'Example. Every model trains on the first eighteen months and is tested on a later period it never saw. I report mean absolute error in rides and compare the tree against the linear model and a baseline that predicts the seasonal average, all on the same split.',
      figure: {
        src: predictedVsActualTree,
        alt: 'Line chart comparing actual and predicted daily rides from the gradient-boosted tree over the held-out final months. The predicted line tracks the actual line closely, and the mean absolute error of 195 rides is noted in the title.',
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
        'Say plainly what the analysis showed. ' +
        'Lead with the answer to your question, support it with your strongest figure, and quantify it. ' +
        'It is better to report a modest finding you actually checked than a bigger claim you are not sure of.',
      caption:
        'Example. The tree model is off by 195 rides on an average held-out day, roughly nine percent of a typical day’s rides, beating both the linear model and the seasonal baseline. Temperature plus working-day status carry most of the signal.',
      figure: {
        src: featureImportance,
        alt: 'Horizontal bar chart of feature importance. Temperature is the largest driver of predicted rides, followed by working day. Humidity and windspeed contribute little, and holiday barely registers.',
      },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'limitations',
      marker: '07',
      label: 'Limitations',
      title: 'Be clear about what this cannot claim.',
      summary:
        'Say what would break your conclusion, what you did not test, and what conditions the result does not cover. ' +
        'Naming the limits shows you understand your own result.',
      caption:
        'Example. Two years from one city, so the result may not transfer elsewhere. The model predicts citywide totals rather than station-level demand, and an unusual event like a festival or a transit strike would not be captured.',
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'implications',
      marker: '08',
      label: 'Implications',
      title: 'End with the practical implication.',
      summary:
        'Close the loop back to why the question mattered. ' +
        'Given what you found and its limits, say what someone could actually do with the result, and what the most useful next question would be.',
      caption:
        'Example. A simple weather-driven forecast is good enough to flag high-demand days a day ahead. A useful next step is predicting demand for each station instead of citywide.',
      scale: 'large',
      placement: 'left',
    },
  ],
};
