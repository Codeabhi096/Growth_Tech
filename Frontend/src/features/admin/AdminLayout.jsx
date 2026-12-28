// Purpose: Provide the protected Admin Dashboard & CRM shell with role-based access control,
// responsive sidebar navigation, and session sign-out.
// Key dependencies: React, React Router, adminApi.js, AdminPages.css.
// State/Auth notes: Redirects unauthenticated users to /login and non-admins to /dashboard.

import React, { useState } from 'react';
import { Link, Navigate, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { getAdminSession, getAdminToken } from './adminApi';
import './AdminPages.css';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview & CRM', code: '01' },
  { id: 'blogs', label: 'Blog Posts', code: '02' },
  { id: 'projects', label: 'Portfolio Projects', code: '03' },
  { id: 'testimonials', label: 'Testimonials', code: '04' },
  { id: 'careers', label: 'Careers & Applicants', code: '05' },
  { id: 'users', label: 'Registered Users', code: '06' },
];

export default function AdminLayout({ activeTab, onTabChange, children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const token = getAdminToken();
  const user = getAdminSession();

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('sernite_token');
    localStorage.removeItem('sernite_user');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  const handleSelectTab = (tabId) => {
    setMobileMenuOpen(false);
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      navigate(`/admin?tab=${tabId}`);
    }
  };

  return (
    <div className="adm-shell">
      <aside className={`adm-sidebar${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Admin navigation">
        <div className="adm-sidebar-top">
          <Link className="adm-brand" to="/">
            <span className="adm-brand-mark">S</span>
            <span>
              <strong>SERNITE</strong>
              <small>Admin &amp; CRM</small>
            </span>
          </Link>
          <button
            type="button"
            className="adm-mobile-close"
            aria-label="Close admin menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="adm-nav">
          <span className="adm-nav-label">Control Center</span>
          {ADMIN_TABS.map((tab) => {
            const isActive = location.pathname === '/admin' && (activeTab || 'overview') === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`adm-nav-item${isActive ? ' is-active' : ''}`}
                onClick={() => handleSelectTab(tab.id)}
              >
                <span className="adm-nav-code">{tab.code}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}

          <span className="adm-nav-label">CRM Pipeline</span>
          <NavLink
            to="/admin/inquiries"
            className={({ isActive }) => `adm-nav-item${isActive ? ' is-active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="adm-nav-code">07</span>
            <span>Manage Inquiries</span>
          </NavLink>

          <span className="adm-nav-label">Public Site</span>
          <Link className="adm-nav-item" to="/" onClick={() => setMobileMenuOpen(false)}>
            <span className="adm-nav-code">↗</span>
            <span>View Website</span>
          </Link>
        </nav>

        <div className="adm-sidebar-foot">
          <div className="adm-user-chip">
            <span className="adm-user-avatar">{user.name?.charAt(0).toUpperCase() || 'A'}</span>
            <div>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
          </div>
          <button type="button" className="adm-logout-btn" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="adm-main-wrap">
        <header className="adm-topbar">
          <button
            type="button"
            className="adm-menu-btn"
            aria-label="Open admin menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            ☰ Menu
          </button>
          <div className="adm-topbar-title">
            <span>Sernite Admin Console</span>
          </div>
          <div className="adm-topbar-actions">
            <Link className="adm-topbar-link" to="/admin/inquiries">
              CRM Inquiries
            </Link>
            <Link className="adm-topbar-link" to="/">
              Public Site ↗
            </Link>
          </div>
        </header>

        <main className="adm-content">{children}</main>
      </div>
    </div>
  );
}
