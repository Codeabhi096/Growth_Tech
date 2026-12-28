// Purpose: Provide a dynamic, responsive, accessible production-level Header for Sernite.
// Key dependencies: React, React Router, homePageData (for the 10 services), Header.css.
// State/Auth notes: Reads Phase 1 localStorage session state for Sign in / Dashboard controls.

import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { homePageData } from '../../data/homePageData';
import './Header.css';

const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem('sernite_user'));
  } catch {
    return null;
  }
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(getSession);
  const dropdownRef = useRef(null);
  const location = useLocation();

  // Sync auth state across tabs/actions
  useEffect(() => {
    const sync = () => setUser(getSession());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  // Close menus automatically when navigating to a new route
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Track scroll position for sticky header elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const logout = () => {
    localStorage.removeItem('sernite_token');
    localStorage.removeItem('sernite_user');
    window.dispatchEvent(new Event('storage'));
    setUser(null);
    setMobileOpen(false);
  };

  return (
    <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header-inner">
        <Link className="site-brand" to="/" aria-label="Sernite home">
          <span className="site-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" className="site-brand-svg">
              <defs>
                <linearGradient id="serniteLogoGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0e1e23" />
                  <stop offset="55%" stopColor="#1b5358" />
                  <stop offset="100%" stopColor="#28767d" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#serniteLogoGrad)" />
              <path
                d="M26.5 13.2H16.8c-2.5 0-4.3 1.5-4.3 3.6 0 2.1 1.7 3.3 4.6 3.7l5.8.8c2.9.4 4.6 1.6 4.6 3.8 0 2.3-2 3.9-4.9 3.9H13.5"
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="27.2" cy="13.2" r="2.1" fill="#c9ded4" />
              <circle cx="12.8" cy="29" r="2.1" fill="#c9ded4" />
            </svg>
          </span>
          <span className="site-brand-text">
            <strong>SERNITE</strong>
            <small>Technology Services</small>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="site-nav" aria-label="Primary navigation">
          <NavLink to="/about">About</NavLink>

          <div
            className={`site-nav-dropdown${servicesOpen ? ' is-open' : ''}`}
            ref={dropdownRef}
            onMouseEnter={() => setServicesOpen(true)}
          >
            <div className="site-nav-split">
              <NavLink
                to="/services"
                className="site-nav-link"
                onClick={() => setServicesOpen(false)}
              >
                Services
              </NavLink>
              <button
                type="button"
                className="site-nav-caret-btn"
                aria-label="Toggle services menu"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <span className="site-nav-caret" aria-hidden="true">▾</span>
              </button>
            </div>

            <div id="desktop-services-menu" className="site-mega-menu" role="region" aria-label="Sernite services">
              <div className="site-mega-head">
                <div>
                  <span className="site-mega-eyebrow">Capabilities</span>
                  <p>Ten specialized practices built around real business outcomes.</p>
                </div>
                <Link className="site-mega-all" to="/services" onClick={() => setServicesOpen(false)}>
                  All services <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="site-mega-grid">
                {homePageData.services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="site-mega-item"
                    onClick={() => setServicesOpen(false)}
                  >
                    <span className="site-mega-num">{service.mark}</span>
                    <div>
                      <strong>{service.title}</strong>
                      <small>{service.summary}</small>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/industries">Industries</NavLink>
          <NavLink to="/portfolio">Work</NavLink>
          <NavLink to="/blog">Insights</NavLink>
          <NavLink to="/careers">Careers</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {/* Desktop Actions */}
        <div className="site-header-actions">
          {user ? (
            <>
              <Link className="site-action-link" to={user.role === 'admin' ? '/admin' : '/dashboard'}>
                Dashboard
              </Link>
              <button type="button" className="site-action-link site-logout-btn" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <Link className="site-action-link" to="/login">
              Sign in
            </Link>
          )}
          <Link className="site-header-cta" to="/quote">
            Get a quote <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          className={`site-menu-toggle${mobileOpen ? ' is-open' : ''}`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>

    {/* Mobile Drawer rendered outside <header> so position: fixed always spans the full viewport */}
    <div
      id="mobile-nav-drawer"
      className={`site-mobile-drawer${mobileOpen ? ' is-open' : ''}`}
      aria-hidden={!mobileOpen}
    >
      <nav className="site-mobile-nav" aria-label="Mobile navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About Sernite</NavLink>

        <div className="site-mobile-accordion">
          <button
            type="button"
            className="site-mobile-accordion-btn"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((prev) => !prev)}
          >
            <span>Services (10)</span>
            <span aria-hidden="true">{mobileServicesOpen ? '−' : '+'}</span>
          </button>
          {mobileServicesOpen && (
            <div className="site-mobile-sublinks">
              <Link to="/services" className="site-mobile-suball">View all services →</Link>
              {homePageData.services.map((service) => (
                <Link key={service.path} to={service.path}>
                  <span>{service.mark}</span>
                  {service.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <NavLink to="/industries">Industries</NavLink>
        <NavLink to="/portfolio">Portfolio &amp; Work</NavLink>
        <NavLink to="/case-studies">Case Studies</NavLink>
        <NavLink to="/blog">Insights &amp; Blog</NavLink>
        <NavLink to="/careers">Careers</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>

        <div className="site-mobile-actions">
          {user ? (
            <>
              <Link className="site-mobile-secondary" to={user.role === 'admin' ? '/admin' : '/dashboard'}>
                Go to Dashboard
              </Link>
              <button type="button" className="site-mobile-secondary" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <Link className="site-mobile-secondary" to="/login">
              Sign in
            </Link>
          )}
          <Link className="site-mobile-primary" to="/quote">
            Request a quote <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>
    </div>
    </>
  );
}
