import { Link } from 'react-router-dom';
import { SiteNav } from '../components/SiteNav';
import { tutorials } from '../content/tutorials';

export function Tutorials() {
  return (
    <main className="projects-page">
      <SiteNav compact />
      <section className="projects-hero">
        <span className="eyebrow">Setup guides</span>
        <h1>Tutorials</h1>
        <p>Step-by-step setup with a screenshot for every step. Start here before your first project session.</p>
      </section>
      <div className="project-sections">
        <section className="project-section" aria-label="Setup tutorials">
          <div className="projects-list">
            {tutorials.map((tutorial) => (
              <Link key={tutorial.id} className="project-row" to={`/tutorials/${tutorial.id}`}>
                <img src={tutorial.cover.src} alt="" />
                <div>
                  <span>{tutorial.kicker}</span>
                  <h3>{tutorial.title}</h3>
                  <p>{tutorial.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
