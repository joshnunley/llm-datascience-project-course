// Shared content schema for the whole course site.
//
// Everything on this site is built from the SAME primitive: an ordered list of
// "story nodes" (a figure + some text), rendered as connected nodes by
// <ExhibitSequence>. The project explainer, each project-journal entry, and each
// tutorial are all just different `StoryNode[]` sequences. Students learn one
// structure and reuse it everywhere.

export type Figure = {
  src: string;
  alt: string; // required: alt text is a graded accessibility value in this course
};

/** One node in a connected-node sequence: one beat of a story / one step. */
export type StoryNode = {
  id: string; // url-safe slug, also used as the in-page anchor
  marker: string; // ordinal badge, e.g. '01' or 'Step 1'
  label: string; // short category tag, e.g. 'Question' or 'How I used Codex'
  title: string; // one-line headline
  summary: string; // the body paragraph
  caption?: string; // small note under the copy (we use it for "Example: ...")
  figure?: Figure; // optional image; text-only nodes are fine too
  scale?: 'small' | 'medium' | 'large' | 'full';
  placement?: 'left' | 'right' | 'wide';
};

export type ExhibitAction = { label: string; href: string; ariaLabel?: string };

/** A long-form explainer / tutorial: a hero header + a node sequence. */
export type Exhibit = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  heroFigure: Figure;
  actions?: ExhibitAction[];
  nodes: StoryNode[];
};

/** A single dated journal entry. Its nodes follow the journal's `sections`. */
export type JournalEntry = {
  id: string;
  date: string; // ISO date (YYYY-MM-DD) or 'template' for the annotated template
  dateLabel: string; // what the date selector shows, e.g. 'Wk 0 · Template'
  title: string;
  summary: string;
  nodes: StoryNode[];
};

/** The whole project journal: an intro + the canonical sections + dated entries. */
export type ProjectJournal = {
  eyebrow: string;
  title: string;
  summary: string;
  sections: string[]; // the fixed parts every entry should cover
  entries: JournalEntry[]; // ordered newest-first
};

/** A tutorial is just an Exhibit with an index-card cover + kicker. */
export type Tutorial = Exhibit & {
  kicker: string;
  cover: Figure;
};
