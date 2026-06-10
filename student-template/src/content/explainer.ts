import chart from '../assets/placeholders/chart.svg';
import type { Exhibit } from './types';

// YOUR PROJECT EXPLAINER — the final, honest write-up of your project.
// Each node below is one section. Replace the `summary` text with YOUR content
// for that section; the current text tells you what belongs there. Keep the
// section order — it walks a reader from your question to what it means.
//
// Tip for Codex: "Fill in the 'data' node of explainer.ts using my dataset
// described in <file>." Only claim what your analysis actually showed.

export const projectExplainer: Exhibit = {
  id: 'project-explainer',
  eyebrow: 'Project explainer',
  title: 'Your Project Title',
  summary: 'Replace this with a one-paragraph overview of your project: the question, the data, and the headline finding.',
  heroFigure: {
    src: chart,
    alt: 'Replace with a key plot from your analysis (and write real alt text describing it).',
  },
  nodes: [
    {
      id: 'question',
      marker: '01',
      label: 'Question',
      title: 'State your question in one sentence.',
      summary: 'Replace this: write the single question your project answers, clearly enough for a non-expert to follow.',
      scale: 'large',
      placement: 'left',
    },
    {
      id: 'data',
      marker: '02',
      label: 'Data',
      title: 'Describe your data honestly.',
      summary: 'Replace this: where the data came from, how big it is, what the key columns mean, and the caveats (missing values, biases, how it was collected).',
      figure: { src: chart, alt: 'Replace with a data-overview figure, e.g. the distribution of your target.' },
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'framing',
      marker: '03',
      label: 'Why it matters',
      title: 'Say why the question is worth asking.',
      summary: 'Replace this: why should anyone care, and what did you expect going in? Naming your expectation up front keeps your findings honest.',
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'method',
      marker: '04',
      label: 'Method',
      title: 'Explain your approach — and why it fits.',
      summary: 'Replace this: how you cleaned and split the data, the features you used, the model(s) you chose, and WHY that approach fits this question.',
      scale: 'large',
      placement: 'right',
    },
    {
      id: 'validation',
      marker: '05',
      label: 'Validation',
      title: 'Show how you know you aren’t fooling yourself.',
      summary: 'Replace this: how you checked the result — the metric and why it’s the right one, guarding against leakage/overfitting (e.g. a time-based split for time-ordered data), and a baseline you compared against.',
      figure: { src: chart, alt: 'Replace with a validation figure, e.g. predicted vs. actual on held-out data.' },
      scale: 'large',
      placement: 'wide',
    },
    {
      id: 'findings',
      marker: '06',
      label: 'Findings',
      title: 'State what you actually found.',
      summary: 'Replace this: lead with the answer to your question, supported by your strongest figure, and quantify it. Keep it modest and true.',
      figure: { src: chart, alt: 'Replace with your headline result figure.' },
      scale: 'medium',
      placement: 'left',
    },
    {
      id: 'limitations',
      marker: '07',
      label: 'Limitations',
      title: 'Be clear about what this can’t claim.',
      summary: 'Replace this: what would break your conclusion, what you didn’t test, and what populations or conditions this doesn’t cover.',
      scale: 'medium',
      placement: 'right',
    },
    {
      id: 'implications',
      marker: '08',
      label: 'Implications',
      title: 'End with the practical implication.',
      summary: 'Replace this: given what you found (and its limits), what could someone do with it, and what is the most useful next question?',
      scale: 'large',
      placement: 'left',
    },
  ],
};
