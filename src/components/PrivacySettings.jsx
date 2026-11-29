import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { analytics } from '../analytics/index.js';
import Container from './layout/Container.jsx';
import ExternalLink from './ui/ExternalLink.jsx';

export default function PrivacySettings({ open, onClose }) {
  const preference = useSyncExternalStore(analytics.subscribe, analytics.getConsent, () => null);
  const heading = useRef(null);
  const [error, setError] = useState('');
  const visible = open || preference === null;

  useEffect(() => {
    if (open) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [open]);

  function choose(value) {
    if (analytics.setConsent(value)) {
      setError('');
      onClose();
    } else setError('Your browser could not save this choice. Analytics remains off.');
  }

  if (!visible) return null;
  return (
    <aside className="privacy-panel" aria-labelledby="privacy-heading">
      <Container>
        <div className="privacy-summary">
          <div>
            <h2 id="privacy-heading" tabIndex={-1} ref={heading}>Analytics privacy</h2>
            <p>Optional Google Analytics helps me understand which portfolio pages and links are useful. It stays off until you accept.</p>
          </div>
          <div className="privacy-actions">
            <button type="button" className="btn-secondary" onClick={() => choose('granted')}>Accept Analytics</button>
            <button type="button" className="btn-secondary" onClick={() => choose('denied')}>{preference === 'granted' ? 'Withdraw Analytics consent' : 'Reject Analytics'}</button>
          </div>
        </div>
        <details className="privacy-details">
          <summary>Privacy notice</summary>
          <p>If you accept, Google Analytics 4 loads through Google Tag Manager. It uses pseudonymous cookie identifiers and processes page views, selected link interactions, browser/device information and approximate location derived from your IP address. Google processes network information to provide this service.</p>
          <p>I use this information to improve the portfolio. Advertising storage, advertising user data and advertising personalization remain denied. The implementation does not send email addresses, form contents, account identifiers or raw URLs. Only predefined, non-personal campaign labels and fixed LinkedIn or GitHub referral origins are used. Unapproved query parameters disable analytics.</p>
          <p>Your choice is stored in this browser. You can reject analytics without losing access to any content. Use Privacy Settings in the footer to change your choice. Withdrawal deletes this implementation’s accessible analytics cookies and reloads the page to stop loaded tags. It cannot retract information already sent to Google. Browser controls, blockers and storage restrictions may affect analytics and preference storage.</p>
          <p>See <ExternalLink href="https://policies.google.com/privacy">Google’s privacy policy</ExternalLink> and <ExternalLink href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</ExternalLink>. This notice does not guarantee legal compliance.</p>
        </details>
        {error && <p role="status">{error}</p>}
        {open && preference !== null && <button type="button" className="privacy-close" onClick={onClose}>Close privacy settings</button>}
      </Container>
    </aside>
  );
}
