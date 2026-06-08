import { ExhibitSequence } from './ExhibitSequence';
import { SiteNav } from './SiteNav';
import type { Exhibit } from '../content/types';

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

// Renders any Exhibit (the project explainer or a tutorial) as a hero header
// followed by the connected-node sequence. Reused so every long-form page looks
// and behaves identically.
export function ExhibitView({ exhibit, sequenceAriaLabel }: { exhibit: Exhibit; sequenceAriaLabel?: string }) {
  return (
    <main className="article-page">
      <SiteNav compact />
      <article className="paper-article exhibit-article">
        <header className="paper-hero exhibit-hero">
          <div className="paper-hero-copy">
            <span className="eyebrow">{exhibit.eyebrow}</span>
            <h1>{exhibit.title}</h1>
            <p>{exhibit.summary}</p>
            {exhibit.actions && exhibit.actions.length > 0 ? (
              <div className="paper-actions">
                {exhibit.actions.map((action) => {
                  const external = isExternalHref(action.href);
                  return (
                    <a
                      key={action.href}
                      href={action.href}
                      aria-label={action.ariaLabel}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                    >
                      {action.label}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
          <figure className="paper-hero-media">
            <img src={exhibit.heroFigure.src} alt={exhibit.heroFigure.alt} />
          </figure>
        </header>

        <ExhibitSequence
          nodes={exhibit.nodes}
          ariaLabel={sequenceAriaLabel ?? exhibit.title}
          sequenceId={`seq-${exhibit.id}`}
        />
      </article>
    </main>
  );
}
