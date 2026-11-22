import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const USEFUL_LINKS = [
  ['Home', '/'],
  ['Team', '/team'],
  ['Gallery', '/gallery'],
  ['Contact Us', '/contact'],
  ['Wedding Atelier', '/services'],
];

const MAIN_LINKS = [
  ['Wedding Planning', '/services'],
  ['Guest Experience', '/services'],
  ['Design Studio', '/services'],
  ['Cities & Destinations', '/destinations'],
  ['Contact Us', '/contact'],
];

const SOCIAL_LINKS = [
  ['Facebook', 'https://www.facebook.com/weddingsbydhruva/'],
  ['Instagram', 'https://www.instagram.com/weddingsbydhruvaa/?hl=en'],
  ['YouTube', 'https://www.youtube.com/@weddingbydhruva'],
];

export default function Footer() {
  const location = useLocation();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-brand-col">
            <div className="footer-logo-wrap">
              <img src="/image.png" alt="Weddings by Dhruva" className="footer-logo" />
            </div>
            <p className="footer-desc">
              Weddings by Dhruva was conceived out of a desire to inspire people to live out their fantasy by creating dream weddings.
            </p>
          </div>
          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul>
              {USEFUL_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link
                    to={to}
                    onClick={
                      to === '/' && location.pathname === '/'
                        ? () => window.scrollTo({ top: 0, behavior: 'smooth' })
                        : undefined
                    }
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Social Links</h4>
            <ul>
              {SOCIAL_LINKS.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Main Links</h4>
            <ul>
              {MAIN_LINKS.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Weddings by Dhruva. All rights reserved.</span>
          <div className="footer-bottom-right">
            <span>Powered by Skyblue Event Management India Pvt. Ltd.</span>
            <button
              type="button"
              className="to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
