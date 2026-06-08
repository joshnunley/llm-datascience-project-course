import { ArrowLeft, Home as HomeIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { siteInfo } from '../content/siteInfo';

interface SiteNavProps {
  compact?: boolean;
}

export function SiteNav({ compact = false }: SiteNavProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className={`site-nav ${compact ? 'site-nav-compact' : ''}`} aria-label="Main">
      <div className="site-nav-start">
        <Link className="brand-link" to="/">
          {isHome ? <HomeIcon size={17} aria-hidden="true" /> : <ArrowLeft size={17} aria-hidden="true" />}
          <span>{siteInfo.projectTitle}</span>
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explainer">Explainer</Link>
        <Link to="/journal">Journal</Link>
      </div>
    </nav>
  );
}
