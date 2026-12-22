import { AppLink as Link } from './AppLink';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <span>© Cesar Salem</span>
        <div className="footer-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={site.x} target="_blank" rel="noopener noreferrer">
            X
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href={site.calendly} target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <Link href="/contact/">Say hi</Link>
        </div>
      </div>
      <p className="footer-note">Full Stack AI Developer in the Philippines. No tracking. No cookies.</p>
    </footer>
  );
}
