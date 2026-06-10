import { useState } from 'react';
import { ExhibitSequence } from '../components/ExhibitSequence';
import { SiteNav } from '../components/SiteNav';
import { projectJournal } from '../content/projectJournal';
import coverJournal from '../assets/placeholders/cover-journal.svg';

export function Journal() {
  const firstProjectEntry = projectJournal.entries.find((candidate) => candidate.id !== 'template') ?? projectJournal.entries[0];
  const [selectedId, setSelectedId] = useState(firstProjectEntry.id);
  const entry = projectJournal.entries.find((candidate) => candidate.id === selectedId) ?? projectJournal.entries[0];

  return (
    <main className="article-page">
      <SiteNav compact />
      <article className="paper-article exhibit-article">
        <header className="paper-hero exhibit-hero">
          <div className="paper-hero-copy">
            <span className="eyebrow">{projectJournal.eyebrow}</span>
            <h1>{projectJournal.title}</h1>
            <p>{projectJournal.summary}</p>
          </div>
          <figure className="paper-hero-media">
            <img src={coverJournal} alt="Project journal cover showing a stack of dated entries." />
          </figure>
        </header>

        <section className="guide-panel" aria-label="Structure of a journal entry">
          <h2>Every entry covers these parts</h2>
          <ol>
            {projectJournal.sections.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ol>
        </section>

        <div className="journal-controls">
          <h2 id="journal-date-label">Choose an entry</h2>
          <div className="journal-date-nav" role="group" aria-labelledby="journal-date-label">
            {projectJournal.entries.map((candidate) => (
              <button
                key={candidate.id}
                type="button"
                className="journal-date-btn"
                aria-pressed={candidate.id === entry.id}
                onClick={() => setSelectedId(candidate.id)}
              >
                <span className="jd-date">{candidate.dateLabel}</span>
                <span className="jd-title">{candidate.title}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="entry-meta">
          {entry.dateLabel} · {entry.title}
        </p>

        <ExhibitSequence
          key={entry.id}
          nodes={entry.nodes}
          ariaLabel={`Journal entry: ${entry.title}`}
          sequenceId={`journal-${entry.id}`}
        />
      </article>
    </main>
  );
}
