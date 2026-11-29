import { ArrowUp } from 'lucide-react';
import { heroData } from '../../content/profile.js';
import Container from './Container.jsx';
import { analytics } from '../../analytics/index.js';

export default function SiteFooter({ isHome, onPrivacySettings }) {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>© {new Date().getFullYear()} {heroData.name}</p>
        <div className="footer-actions">
          <button type="button" className="privacy-close" onClick={onPrivacySettings}>Privacy Settings</button>
          <a href={isHome ? '#hero' : '#projects'} onClick={() => analytics.track('navigation_click', { destination: isHome ? 'hero' : 'projects', link_location: 'footer' })}>{isHome ? 'Back to top' : 'Back to projects'}<ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </Container>
    </footer>
  );
}
