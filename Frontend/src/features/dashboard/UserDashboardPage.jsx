// Purpose: Render Page 28 (User Dashboard) as a rich, full-page, animated client & candidate
// workspace with live inquiry tracking, inline quick-inquiry submission, and account profile.
// Key dependencies: React, React Router, UserDashboardPage.css.
// State/Auth notes: Protected route; redirects to /login if token is missing; loads GET /api/dashboard/me.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import './UserDashboardPage.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem('sernite_user'));
  } catch {
    return null;
  }
};

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

const QUICK_ACTIONS = [
  {
    code: '01',
    title: 'Request a Quote',
    desc: 'Scope a new web, mobile, cloud, or AI build.',
    to: '/quote',
  },
  {
    code: '02',
    title: 'Explore Services',
    desc: 'Review our 10 specialized technology practices.',
    to: '/services',
  },
  {
    code: '03',
    title: 'Case Studies',
    desc: 'See how we solve real operational challenges.',
    to: '/case-studies',
  },
  {
    code: '04',
    title: 'Open Careers',
    desc: 'Track openings or submit a new application.',
    to: '/careers',
  },
];

const ENGAGEMENT_STEPS = [
  { step: '01', title: 'Discovery', text: 'Align on goals, users & constraints' },
  { step: '02', title: 'Architecture', text: 'Clear roadmap & UI/UX blueprint' },
  { step: '03', title: 'Delivery', text: 'Iterative builds with live demos' },
  { step: '04', title: 'Support', text: 'Monitoring & continuous growth' },
];

export default function UserDashboardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem('sernite_token');
  const sessionUser = getSession();

  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState({ user: sessionUser, inquiries: [], applications: [] });
  const [selectedInquiryId, setSelectedInquiryId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Inline Quick Inquiry form state
  const [quickSubject, setQuickSubject] = useState('');
  const [quickMessage, setQuickMessage] = useState('');
  const [quickStatus, setQuickStatus] = useState({ type: '', message: '' });

  const loadDashboard = useCallback(async () => {
    if (!token || !sessionUser) return;
    setLoading(true);
    try {
      const res = await fetch(`${API}/dashboard/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || 'Unable to load dashboard data.');

      const inquiries = Array.isArray(body.inquiries) ? body.inquiries : [];
      const applications = Array.isArray(body.applications) ? body.applications : [];
      setData({
        user: body.user || sessionUser,
        inquiries,
        applications,
      });
      setSelectedInquiryId((prev) => {
        if (prev && inquiries.some((x) => x._id === prev)) return prev;
        return inquiries[0]?._id || null;
      });
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (!token || !sessionUser) {
    return <Navigate to="/login" replace />;
  }

  const profile = data.user || sessionUser;
  const firstName = profile?.name?.split(' ')[0] || 'there';

  const counts = useMemo(() => {
    const total = data.inquiries.length;
    const newCount = data.inquiries.filter((x) => x.status === 'New').length;
    const inProgress = data.inquiries.filter((x) => x.status === 'In Progress').length;
    const resolved = data.inquiries.filter((x) => x.status === 'Resolved').length;
    return { total, newCount, inProgress, resolved };
  }, [data.inquiries]);

  const filteredInquiries = useMemo(() => {
    if (statusFilter === 'All') return data.inquiries;
    return data.inquiries.filter((x) => x.status === statusFilter);
  }, [data.inquiries, statusFilter]);

  const selectedInquiry = useMemo(
    () =>
      filteredInquiries.find((x) => x._id === selectedInquiryId) ||
      filteredInquiries[0] ||
      null,
    [filteredInquiries, selectedInquiryId]
  );

  const handleSignOut = () => {
    localStorage.removeItem('sernite_token');
    localStorage.removeItem('sernite_user');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    if (!quickSubject.trim() || quickMessage.trim().length < 10) {
      setQuickStatus({
        type: 'error',
        message: 'Please enter a subject and at least 10 characters in your message.',
      });
      return;
    }
    setQuickStatus({ type: 'loading', message: 'Sending your inquiry…' });
    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile?.name || 'Client',
          email: profile?.email,
          phone: profile?.phone || '',
          subject: quickSubject.trim(),
          message: quickMessage.trim(),
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || 'Unable to send inquiry.');
      setQuickSubject('');
      setQuickMessage('');
      setQuickStatus({
        type: 'success',
        message: 'Inquiry submitted! Your workspace has been updated.',
      });
      await loadDashboard();
    } catch (err) {
      setQuickStatus({ type: 'error', message: err.message });
    }
  };

  return (
    <main className="ud-page">
      {/* Top Animated Workspace Hero Banner */}
      <section className="ud-banner">
        <div className="ud-banner-glow" aria-hidden="true" />
        <div className="ud-banner-inner">
          <div className="ud-banner-left">
            <h1>
              Welcome back, <em>{firstName}.</em>
            </h1>
            <p>
              Track your active inquiries, monitor project quote progress, review job applications, and connect directly with our specialists.
            </p>
            <div className="ud-banner-actions">
              <Link className="ud-btn-light" to="/quote">
                Start a new quote ↗
              </Link>
              <button
                type="button"
                className="ud-btn-ghost"
                onClick={() => setActiveTab('quick-inquiry')}
              >
                Send quick message
              </button>
              {profile?.role === 'admin' && (
                <Link className="ud-btn-accent" to="/admin">
                  Admin Console →
                </Link>
              )}
            </div>
          </div>

          <div className="ud-banner-card">
            <div className="ud-banner-card-top">
              <span className="ud-avatar-lg">{profile?.name?.charAt(0).toUpperCase() || 'U'}</span>
              <div>
                <strong>{profile?.name}</strong>
                <small>{profile?.email}</small>
              </div>
              <button type="button" className="ud-signout-chip" onClick={handleSignOut}>
                Sign out
              </button>
            </div>
            <div className="ud-banner-stats">
              <div>
                <span>Inquiries</span>
                <strong>{counts.total}</strong>
              </div>
              <div>
                <span>In Progress</span>
                <strong>{counts.inProgress}</strong>
              </div>
              <div>
                <span>Applications</span>
                <strong>{data.applications.length}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ud-container">
        {/* Quick Launch Action Cards */}
        <section className="ud-quick-grid" aria-label="Quick workspace actions">
          {QUICK_ACTIONS.map((item) => (
            <Link className="ud-quick-card" to={item.to} key={item.code}>
              <span className="ud-quick-code">{item.code}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </section>

        {/* Navigation Tabs */}
        <div className="ud-tabs-bar" role="tablist" aria-label="Dashboard sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            className={`ud-tab${activeTab === 'overview' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview &amp; Activity
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'inquiries'}
            className={`ud-tab${activeTab === 'inquiries' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            My Inquiries ({counts.total})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'applications'}
            className={`ud-tab${activeTab === 'applications' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Applications ({data.applications.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quick-inquiry'}
            className={`ud-tab${activeTab === 'quick-inquiry' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('quick-inquiry')}
          >
            + New Inquiry
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            className={`ud-tab${activeTab === 'profile' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Account Profile
          </button>
        </div>

        {error && (
          <div className="ud-alert" role="alert">
            {error}
          </div>
        )}

        {/* TAB: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="ud-main-grid">
            <div className="ud-col-primary">
              {/* Live Pipeline Progress */}
              <section className="ud-panel">
                <div className="ud-panel-head">
                  <div>
                    <h2>Inquiry Pipeline Status</h2>
                    <p>Real-time progress across your submitted requests.</p>
                  </div>
                  <button
                    type="button"
                    className="ud-refresh-btn"
                    onClick={loadDashboard}
                    disabled={loading}
                  >
                    {loading ? 'Syncing…' : '↻ Refresh'}
                  </button>
                </div>

                <div className="ud-pipeline-bars">
                  <div className="ud-bar-item">
                    <div className="ud-bar-label">
                      <span>New / Queued</span>
                      <strong>{counts.newCount}</strong>
                    </div>
                    <div className="ud-bar-track">
                      <div
                        className="ud-bar-fill is-new"
                        style={{
                          width: `${counts.total ? Math.max(10, (counts.newCount / counts.total) * 100) : 8}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="ud-bar-item">
                    <div className="ud-bar-label">
                      <span>In Progress</span>
                      <strong>{counts.inProgress}</strong>
                    </div>
                    <div className="ud-bar-track">
                      <div
                        className="ud-bar-fill is-progress"
                        style={{
                          width: `${counts.total ? Math.max(10, (counts.inProgress / counts.total) * 100) : 8}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="ud-bar-item">
                    <div className="ud-bar-label">
                      <span>Resolved</span>
                      <strong>{counts.resolved}</strong>
                    </div>
                    <div className="ud-bar-track">
                      <div
                        className="ud-bar-fill is-resolved"
                        style={{
                          width: `${counts.total ? Math.max(10, (counts.resolved / counts.total) * 100) : 8}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Inquiries Table */}
              <section className="ud-panel">
                <div className="ud-panel-head">
                  <div>
                    <h2>Recent Inquiries &amp; Quote Requests</h2>
                    <p>Click any row to inspect full details on the right.</p>
                  </div>
                  <button
                    type="button"
                    className="ud-text-btn"
                    onClick={() => setActiveTab('inquiries')}
                  >
                    View all →
                  </button>
                </div>

                {loading ? (
                  <p className="ud-empty">Syncing your workspace…</p>
                ) : data.inquiries.length === 0 ? (
                  <div className="ud-empty">
                    <p>No inquiries submitted yet. Send a quick message or request a project quote.</p>
                    <div className="ud-empty-actions">
                      <Link className="ud-btn-primary" to="/quote">
                        Request a Quote ↗
                      </Link>
                      <button
                        type="button"
                        className="ud-btn-outline"
                        onClick={() => setActiveTab('quick-inquiry')}
                      >
                        Send Quick Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="ud-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Type</th>
                          <th>Status</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.inquiries.slice(0, 5).map((item) => (
                          <tr
                            key={item._id}
                            className={selectedInquiry?._id === item._id ? 'is-selected' : ''}
                            onClick={() => setSelectedInquiryId(item._id)}
                          >
                            <td>
                              <strong>{item.subject}</strong>
                              {item.service && <small>{item.service}</small>}
                            </td>
                            <td>{item.source === 'quote' ? 'Quote' : 'Contact'}</td>
                            <td>
                              <span
                                className={`ud-status is-${item.status?.toLowerCase().replace(/\s+/g, '-')}`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td>{formatDate(item.createdAt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Live Inquiry Inspector + Engagement Roadmap */}
            <aside className="ud-col-side">
              <section className="ud-panel ud-inspector">
                <span className="ud-eyebrow">Live Inspector</span>
                {selectedInquiry ? (
                  <>
                    <div className="ud-inspector-top">
                      <span
                        className={`ud-status is-${selectedInquiry.status?.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {selectedInquiry.status}
                      </span>
                      <small>{formatDate(selectedInquiry.createdAt)}</small>
                    </div>
                    <h3>{selectedInquiry.subject}</h3>
                    <p className="ud-inspector-msg">{selectedInquiry.message}</p>
                    {(selectedInquiry.service || selectedInquiry.budget || selectedInquiry.timeline) && (
                      <dl className="ud-inspector-dl">
                        {selectedInquiry.service && (
                          <div>
                            <dt>Service</dt>
                            <dd>{selectedInquiry.service}</dd>
                          </div>
                        )}
                        {selectedInquiry.budget && (
                          <div>
                            <dt>Budget</dt>
                            <dd>{selectedInquiry.budget}</dd>
                          </div>
                        )}
                        {selectedInquiry.timeline && (
                          <div>
                            <dt>Timeline</dt>
                            <dd>{selectedInquiry.timeline}</dd>
                          </div>
                        )}
                      </dl>
                    )}
                  </>
                ) : (
                  <>
                    <h3>Your Sernite Journey</h3>
                    <p className="ud-inspector-hint">
                      Once you submit a contact inquiry or quote request, you can inspect its live status here.
                    </p>
                  </>
                )}
              </section>

              <section className="ud-panel ud-roadmap-card">
                <span className="ud-eyebrow ud-eyebrow-light">How Sernite Delivers</span>
                <h3>From idea to live launch</h3>
                <ol className="ud-roadmap-list">
                  {ENGAGEMENT_STEPS.map((item) => (
                    <li key={item.step}>
                      <span>{item.step}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <small>{item.text}</small>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </aside>
          </div>
        )}

        {/* TAB: MY INQUIRIES */}
        {activeTab === 'inquiries' && (
          <section className="ud-panel">
            <div className="ud-panel-head">
              <div>
                <h2>All Inquiries &amp; Quote Requests</h2>
                <p>Filter your submitted requests by current handling status.</p>
              </div>
              <div className="ud-filter-pills">
                {['All', 'New', 'In Progress', 'Resolved'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`ud-filter-pill${statusFilter === status ? ' is-active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <p className="ud-empty">No inquiries found for this filter.</p>
            ) : (
              <div className="ud-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Message</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInquiries.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <strong>{item.subject}</strong>
                          {item.service && <small>{item.service}</small>}
                        </td>
                        <td>{item.message}</td>
                        <td>{item.source === 'quote' ? 'Quote' : 'Contact'}</td>
                        <td>
                          <span
                            className={`ud-status is-${item.status?.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>{formatDate(item.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: APPLICATIONS */}
        {activeTab === 'applications' && (
          <section className="ud-panel">
            <div className="ud-panel-head">
              <div>
                <h2>My Career Applications</h2>
                <p>Applications submitted using {profile?.email}.</p>
              </div>
              <Link className="ud-btn-outline" to="/careers">
                Explore open roles →
              </Link>
            </div>
            {data.applications.length === 0 ? (
              <div className="ud-empty">
                <p>You have not submitted any career applications yet.</p>
                <Link className="ud-btn-primary" to="/careers">
                  Browse Careers ↗
                </Link>
              </div>
            ) : (
              <div className="ud-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Role</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.applications.map((app) => (
                      <tr key={app._id}>
                        <td>
                          <strong>{app.career?.title || 'Role Application'}</strong>
                        </td>
                        <td>{app.career?.department || 'Sernite Careers'}</td>
                        <td>
                          <span className="ud-status is-new">{app.status}</span>
                        </td>
                        <td>{formatDate(app.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: QUICK INQUIRY */}
        {activeTab === 'quick-inquiry' && (
          <div className="ud-main-grid">
            <form className="ud-panel ud-quick-form" onSubmit={handleQuickSubmit}>
              <div className="ud-panel-head">
                <div>
                  <h2>Send a Direct Inquiry</h2>
                  <p>
                    Submitted automatically as <strong>{profile?.name}</strong> ({profile?.email}).
                  </p>
                </div>
              </div>

              <label>
                Subject *
                <input
                  type="text"
                  required
                  value={quickSubject}
                  onChange={(e) => setQuickSubject(e.target.value)}
                  placeholder="e.g., Question about our mobile app roadmap"
                />
              </label>

              <label>
                Message *
                <textarea
                  rows="5"
                  required
                  value={quickMessage}
                  onChange={(e) => setQuickMessage(e.target.value)}
                  placeholder="Tell us what you need help with…"
                />
              </label>

              <button
                type="submit"
                className="ud-btn-primary"
                disabled={quickStatus.type === 'loading'}
              >
                {quickStatus.type === 'loading' ? 'Sending…' : 'Send Inquiry ↗'}
              </button>

              {quickStatus.message && (
                <p className={`ud-form-status is-${quickStatus.type}`} role="status">
                  {quickStatus.message}
                </p>
              )}
            </form>

            <aside className="ud-panel ud-roadmap-card">
              <span className="ud-eyebrow ud-eyebrow-light">Need a Full Estimate?</span>
              <h3>Use our structured Quote Builder</h3>
              <p>
                If you already have a budget range, timeline, and target service in mind, submit a full quote brief for faster scoping.
              </p>
              <Link className="ud-btn-light" to="/quote">
                Open Quote Builder ↗
              </Link>
            </aside>
          </div>
        )}

        {/* TAB: PROFILE */}
        {activeTab === 'profile' && (
          <section className="ud-panel">
            <div className="ud-panel-head">
              <div>
                <h2>Account Information</h2>
                <p>Your registered Sernite workspace details.</p>
              </div>
              <button type="button" className="ud-btn-outline" onClick={handleSignOut}>
                Sign out
              </button>
            </div>
            <dl className="ud-profile-dl">
              <div>
                <dt>Full Name</dt>
                <dd>{profile?.name || '—'}</dd>
              </div>
              <div>
                <dt>Email Address</dt>
                <dd>{profile?.email || '—'}</dd>
              </div>
              <div>
                <dt>Company / Organization</dt>
                <dd>{profile?.company || 'Not specified'}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{profile?.phone || 'Not specified'}</dd>
              </div>
              <div>
                <dt>Account Role</dt>
                <dd>{profile?.role || 'user'}</dd>
              </div>
            </dl>
          </section>
        )}
      </div>
    </main>
  );
}
