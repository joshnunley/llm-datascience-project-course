import { Link } from 'react-router-dom';
import { SiteNav } from '../components/SiteNav';
import { siteInfo } from '../content/siteInfo';

export function Home() {
  return (
    <main className="projects-page">
      <SiteNav />
      <section className="projects-hero">
        <span className="eyebrow">Project site</span>
        <h1>{siteInfo.projectTitle}</h1>
        <p>{siteInfo.tagline}</p>
      </section>

      <div className="home-prose">
        <section>
          {siteInfo.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
      </div>

      <div className="project-sections">
        <section className="project-section" aria-label="Sections">
          <div className="projects-list">
            {siteInfo.navCards.map((card) => (
              <Link key={card.id} className="project-row" to={card.href}>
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

      <footer className="site-footer">
        <p>{siteInfo.studentName} · built for AI-Assisted Data Science Project Studio.</p>
      </footer>
    </main>
  );
}
