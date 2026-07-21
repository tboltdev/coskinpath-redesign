import { NavLink } from 'react-router-dom';
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL,
  EMAIL_HREF,
  ADDRESS_LINE1,
  ADDRESS_LINE2,
  FAX_DISPLAY,
  PHYSICIAN_PORTAL_URL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  SERVICE_ITEMS,
  COPYRIGHT,
  FOOTER_TAGLINE,
} from '../../data/chrome';

export default function Footer() {
  return (
    <footer data-rp="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-logo">
            <img src="/assets/CoSkinPath-Logo-White.png" alt="Colorado Skin Pathology" />
            <p>{FOOTER_TAGLINE}</p>
            <div className="footer-social">
              <a href={FACEBOOK_URL} aria-label="Colorado Skin Pathology on Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a href={LINKEDIN_URL} aria-label="Colorado Skin Pathology on LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3.3 8.75h3.4V21H3.3V8.75zM9.3 8.75h3.25v1.68h.05c.45-.86 1.56-1.77 3.2-1.77 3.42 0 4.05 2.25 4.05 5.18V21h-3.4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.3V8.75z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h2 className="footer-col-title">Contact</h2>
            <p>
              {ADDRESS_LINE1}
              <br />
              {ADDRESS_LINE2}
            </p>
            <p>
              <a href={PHONE_HREF}>Phone: {PHONE_DISPLAY}</a>
              <br />
              {FAX_DISPLAY}
              <br />
              <a href={EMAIL_HREF}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <h2 className="footer-col-title">Navigate</h2>
            <p className="footer-nav">
              <NavLink to="/" end>
                Home
              </NavLink>
              <NavLink to="/about">About</NavLink>
              <span className="footer-nav-label">Services</span>
              {SERVICE_ITEMS.map((item) => (
                <NavLink key={item.path} to={item.path} className="footer-subnav">
                  {item.label}
                </NavLink>
              ))}
              <NavLink to="/contact">Contact</NavLink>
            </p>
          </div>
          <div>
            <h2 className="footer-col-title">Physicians</h2>
            <p>
              <a href={PHYSICIAN_PORTAL_URL} className="btn btn-theme btn-sm" style={{ marginTop: 4 }}>
                Physician Portal
              </a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{COPYRIGHT}</span>
        </div>
      </div>
    </footer>
  );
}
