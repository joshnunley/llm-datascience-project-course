import { Link } from 'react-router-dom';
import { SiteNav } from '../components/SiteNav';
import { courseInfo } from '../content/courseInfo';

export function Home() {
  return (
    <main className="projects-page">
      <SiteNav />
      <section className="projects-hero">
        <span className="eyebrow">Course site · demo</span>
        <h1>{courseInfo.name}</h1>
        <p>{courseInfo.tagline}</p>
      </section>

      <div className="home-prose">
        <section>
          {courseInfo.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
        <section>
          <h2>{courseInfo.calloutTitle}</h2>
          <p className="callout">{courseInfo.callout}</p>
        </section>
      </div>

      <div className="project-sections">
        <section className="project-section" aria-label={courseInfo.navTitle}>
          <div className="project-section-heading">
            <h2>{courseInfo.navTitle}</h2>
            <p>Each section below is part of the starter template. Your own site will have the same pages, filled in with your project.</p>
          </div>
          <div className="projects-list">
            {courseInfo.navCards.map((card) => (
              <Link key={card.id} className="project-row" to={card.href.replace(/^#/, '')}>
                <img src={card.image.src} alt="" />
                <div>
                  <span>{card.kicker}</span>
                  <h3>{card.title}</h3>
                  <p>{card.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="home-prose">
        <section>
          <h2>{courseInfo.principlesTitle}</h2>
          <ul className="principle-list">
            {courseInfo.principles.map((principle) => (
              <li key={principle.title}>
                <strong>{principle.title}</strong>
                <span>{principle.body}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="site-footer">
        <p>
          Demo site for a proposed course. It is also the starter template students would use for their own project site,
          with the journal and explainer as its two main pages, plus setup tutorials.
        </p>
      </footer>
    </main>
  );
}
