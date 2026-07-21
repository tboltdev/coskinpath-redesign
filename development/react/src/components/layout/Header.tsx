import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL,
  EMAIL_HREF,
  ADDRESS_LINE,
  PHYSICIAN_PORTAL_URL,
  SERVICE_ITEMS,
  SERVICE_PATHS,
} from '../../data/chrome';
import { useServicesDisclosure } from '../../hooks/useServicesDisclosure';
import { useMobileNav } from '../../hooks/useMobileNav';

export default function Header() {
  const location = useLocation();
  const isServiceSection = SERVICE_PATHS.includes(location.pathname);

  const {
    wrapRef,
    btnRef,
    menuRef,
    expanded,
    handleTriggerClick,
    handleTriggerKeyDown,
    handleMenuKeyDown,
    handleMouseEnter,
    handleMouseLeave,
    handleFocusOut,
  } = useServicesDisclosure();

  const mobile = useMobileNav();

  return (
    <>
      {/* ============ UTILITY BAR ============ */}
      <div className="utility-bar" data-rp="utility-bar">
        <div className="container">
          <div className="utility-left">
            <a href={PHONE_HREF}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {PHONE_DISPLAY}
            </a>
            <span>{ADDRESS_LINE}</span>
          </div>
          <div className="utility-right">
            <a href={EMAIL_HREF}>{EMAIL}</a>
          </div>
        </div>
      </div>

      {/* ============ HEADER ============ */}
      <header className="site-header" data-rp="site-header">
        <div className="container header-row">
          <Link to="/" className="logo">
            <img src="/assets/CoSkinPath-Logo.png" alt="Colorado Skin Pathology" />
          </Link>
          <nav className="main-nav">
            <ul>
              <li>
                <NavLink to="/" end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about">About</NavLink>
              </li>
              <li className={`has-submenu${expanded ? ' open' : ''}`} ref={wrapRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} onBlur={handleFocusOut}>
                <button
                  type="button"
                  className={`nav-disclosure${isServiceSection ? ' is-section-current' : ''}`}
                  id="services-menu-btn"
                  aria-expanded={expanded}
                  aria-haspopup="true"
                  aria-controls="services-menu"
                  ref={btnRef}
                  onClick={handleTriggerClick}
                  onKeyDown={handleTriggerKeyDown}
                >
                  Services
                  <svg className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
                    <path d="M2 4.5 6 8.5 10 4.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <ul className="nav-submenu" id="services-menu" aria-labelledby="services-menu-btn" ref={menuRef} onKeyDown={handleMenuKeyDown}>
                  {SERVICE_ITEMS.map((item) => (
                    <li key={item.path}>
                      <NavLink to={item.path}>{item.label}</NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
          </nav>
          <div className="header-actions">
            <a href={PHONE_HREF} className="btn btn-outline btn-sm btn-sm-hide">
              Call the Lab
            </a>
            <a href={PHYSICIAN_PORTAL_URL} className="btn btn-theme btn-sm">
              Physician Portal
            </a>
            <button
              type="button"
              className="nav-toggle"
              id="nav-toggle"
              aria-expanded={mobile.isOpen}
              aria-controls="mobile-nav"
              aria-label={mobile.isOpen ? 'Close main menu' : 'Open main menu'}
              ref={mobile.toggleRef}
              onClick={mobile.toggle}
            >
              <svg className="icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" focusable="false">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <svg className="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" focusable="false">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>

        {/* ============ MOBILE MENU PANEL (<=900px) ============ */}
        <div className={`mobile-nav${mobile.isOpen ? ' is-open' : ''}`} id="mobile-nav" ref={mobile.panelRef}>
          <ul>
            <li>
              <NavLink to="/" end onClick={() => mobile.closeOnNavigate()}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={() => mobile.closeOnNavigate()}>About</NavLink>
            </li>
            <li>
              <button
                type="button"
                className={`m-disclosure${isServiceSection ? ' is-section-current' : ''}`}
                id="m-services-btn"
                aria-expanded={mobile.servicesOpen}
                aria-controls="m-services"
                onClick={mobile.toggleServices}
              >
                Services
                <svg className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
                  <path d="M2 4.5 6 8.5 10 4.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <ul className={`m-submenu${mobile.servicesOpen ? ' is-open' : ''}`} id="m-services" aria-labelledby="m-services-btn">
                {SERVICE_ITEMS.map((item) => (
                  <li key={item.path}>
                    <NavLink to={item.path} onClick={() => mobile.closeOnNavigate()}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <NavLink to="/contact" onClick={() => mobile.closeOnNavigate()}>Contact</NavLink>
            </li>
          </ul>
          <div className="mobile-nav-cta">
            <a href={PHYSICIAN_PORTAL_URL} className="btn btn-theme">
              Physician Portal
            </a>
            <a href={PHONE_HREF} className="btn btn-outline">
              Call the Lab
            </a>
          </div>
        </div>
      </header>
      <div className={`nav-scrim${mobile.isOpen ? ' is-open' : ''}`} id="nav-scrim" onClick={() => mobile.close(true)} />
    </>
  );
}
