import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApplication } from '../context/ApplicationContext';
import { BriefcaseIcon, MenuIcon, CloseIcon, SparklesIcon } from './Icons';

export default function Navbar() {
  const { appliedCount } = useApplication();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="brand-logo">
            <BriefcaseIcon size={22} className="brand-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-title">Next<span className="brand-highlight">Career</span></span>
            <span className="brand-badge">PORTAL</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
          >
            Find Jobs
          </NavLink>
          <NavLink
            to="/applications"
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
          >
            My Applications
            {appliedCount > 0 && (
              <span className="nav-counter" aria-label={`${appliedCount} applications submitted`}>
                {appliedCount}
              </span>
            )}
          </NavLink>
          <div className="nav-cta-wrapper">
            <span className="nav-live-indicator">
              <span className="pulse-dot"></span>
              Hiring Now
            </span>
          </div>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true">
          <nav className="mobile-nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              <BriefcaseIcon size={18} />
              <span>Find Jobs</span>
            </NavLink>
            <NavLink
              to="/applications"
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              <SparklesIcon size={18} />
              <span>My Applications</span>
              {appliedCount > 0 && <span className="nav-counter">{appliedCount}</span>}
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
