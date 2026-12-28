// Purpose: Provide Page 29 (Admin Dashboard) with live KPI statistics, CRM inquiry pipeline,
// and full CRUD management for blogs, portfolio projects, testimonials, careers, applications, and users.
// Key dependencies: React, React Router, AdminLayout, adminApi.js.
// State/Auth notes: Protected admin route; all mutations call /api/admin/* with JWT Bearer auth.

import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import ExportMenu from './ExportMenu';
import { adminRequest, formatAdminDate, slugify } from './adminApi';

const EXPORT_CONFIG = {
  overview: {
    filename: 'sernite-crm-inquiries',
    title: 'Sernite CRM Inquiries Report',
    subtitle: 'All contact inquiries and quote requests',
    sheetName: 'Inquiries',
    columns: [
      { label: 'Name', key: 'name' },
      { label: 'Email', key: 'email' },
      { label: 'Phone', key: 'phone' },
      { label: 'Source', getValue: (r) => (r.source === 'quote' ? 'Quote' : 'Contact') },
      { label: 'Service', key: 'service' },
      { label: 'Budget', key: 'budget' },
      { label: 'Timeline', key: 'timeline' },
      { label: 'Subject', key: 'subject' },
      { label: 'Status', key: 'status' },
      { label: 'CRM Notes', key: 'crmNotes' },
      { label: 'Date', getValue: (r) => formatAdminDate(r.createdAt) },
    ],
  },
  blogs: {
    filename: 'sernite-blogs',
    title: 'Sernite Blog Posts Report',
    subtitle: 'Published and draft articles',
    sheetName: 'Blogs',
    columns: [
      { label: 'Title', key: 'title' },
      { label: 'Slug', key: 'slug' },
      { label: 'Category', key: 'category' },
      { label: 'Author', key: 'author' },
      { label: 'Published', getValue: (r) => (r.published ? 'Yes' : 'Draft') },
      { label: 'Summary', key: 'summary' },
      { label: 'Date', getValue: (r) => formatAdminDate(r.createdAt) },
    ],
  },
  projects: {
    filename: 'sernite-projects',
    title: 'Sernite Portfolio Projects Report',
    subtitle: 'Portfolio and project records',
    sheetName: 'Projects',
    columns: [
      { label: 'Title', key: 'title' },
      { label: 'Slug', key: 'slug' },
      { label: 'Category', key: 'category' },
      { label: 'Client', key: 'client' },
      { label: 'Technologies', getValue: (r) => (r.technologies || []).join(', ') },
      { label: 'Featured', getValue: (r) => (r.featured ? 'Yes' : 'No') },
      { label: 'Summary', key: 'summary' },
    ],
  },
  testimonials: {
    filename: 'sernite-testimonials',
    title: 'Sernite Testimonials Report',
    subtitle: 'Client feedback records',
    sheetName: 'Testimonials',
    columns: [
      { label: 'Name', key: 'name' },
      { label: 'Role', key: 'role' },
      { label: 'Company', key: 'company' },
      { label: 'Quote', key: 'quote' },
      { label: 'Date', getValue: (r) => formatAdminDate(r.createdAt) },
    ],
  },
  careers: {
    filename: 'sernite-applications',
    title: 'Sernite Career Applications Report',
    subtitle: 'Candidate applications',
    sheetName: 'Applications',
    columns: [
      { label: 'Candidate', key: 'name' },
      { label: 'Email', key: 'email' },
      { label: 'Phone', key: 'phone' },
      { label: 'Role', getValue: (r) => r.career?.title || '—' },
      { label: 'Status', key: 'status' },
      { label: 'Applied Date', getValue: (r) => formatAdminDate(r.createdAt) },
    ],
  },
  users: {
    filename: 'sernite-users',
    title: 'Sernite Registered Users Report',
    subtitle: 'All registered website users',
    sheetName: 'Users',
    columns: [
      { label: 'Name', key: 'name' },
      { label: 'Email', key: 'email' },
      { label: 'Phone', key: 'phone' },
      { label: 'Company', key: 'company' },
      { label: 'Role', key: 'role' },
      { label: 'Joined Date', getValue: (r) => formatAdminDate(r.createdAt) },
    ],
  },
};

import { BACKEND_ORIGIN } from '../../config/api';

const emptyBlog = {
  title: '',
  slug: '',
  category: 'Engineering',
  author: 'Sernite Editorial Team',
  summary: '',
  content: '',
  published: true,
};

const emptyProject = {
  title: '',
  slug: '',
  category: 'Web Platform',
  summary: '',
  technologies: '',
  challenge: '',
  solution: '',
  outcome: '',
  featured: false,
};

const emptyTestimonial = {
  quote: '',
  name: '',
  role: '',
  company: '',
};

const emptyCareer = {
  title: '',
  department: 'Engineering',
  location: 'Remote',
  type: 'Full-time',
  description: '',
  requirements: '',
  status: 'Open',
};

export default function AdminDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';

  const [stats, setStats] = useState({
    users: 0,
    inquiries: 0,
    blogs: 0,
    projects: 0,
    testimonials: 0,
    applications: 0,
  });
  const [inquiries, setInquiries] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [careers, setCareers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Form states for CRUD tabs
  const [blogForm, setBlogForm] = useState(emptyBlog);
  const [editingBlogId, setEditingBlogId] = useState(null);

  const [projectForm, setProjectForm] = useState(emptyProject);
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [testimonialForm, setTestimonialForm] = useState(emptyTestimonial);
  const [editingTestimonialId, setEditingTestimonialId] = useState(null);

  const [careerForm, setCareerForm] = useState(emptyCareer);
  const [editingCareerId, setEditingCareerId] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [
        statsData,
        inquiryData,
        blogData,
        projectData,
        testimonialData,
        careerData,
        applicationData,
        userData,
      ] = await Promise.all([
        adminRequest('/admin/stats'),
        adminRequest('/admin/inquiries'),
        adminRequest('/admin/blogs'),
        adminRequest('/admin/projects'),
        adminRequest('/admin/testimonials'),
        adminRequest('/admin/careers'),
        adminRequest('/admin/applications'),
        adminRequest('/admin/users'),
      ]);

      setStats(statsData || {});
      setInquiries(Array.isArray(inquiryData) ? inquiryData : []);
      setBlogs(Array.isArray(blogData) ? blogData : []);
      setProjects(Array.isArray(projectData) ? projectData : []);
      setTestimonials(Array.isArray(testimonialData) ? testimonialData : []);
      setCareers(Array.isArray(careerData) ? careerData : []);
      setApplications(Array.isArray(applicationData) ? applicationData : []);
      setUsers(Array.isArray(userData) ? userData : []);
      setFeedback({ type: '', message: '' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const setTab = (tabId) => {
    setFeedback({ type: '', message: '' });
    setSearchParams(tabId === 'overview' ? {} : { tab: tabId });
  };

  // --- Quick CRM Inquiry Status Change ---
  const handleQuickInquiryStatus = async (id, status) => {
    try {
      const updated = await adminRequest(`/admin/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setInquiries((prev) => prev.map((item) => (item._id === id ? updated : item)));
      setFeedback({ type: 'success', message: `Inquiry status updated to ${status}.` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    }
  };

  const handleDeleteInquiry = async (item) => {
    if (!item?._id) return;
    const confirmed = window.confirm(
      `Delete inquiry "${item.subject}" from ${item.name}? This will permanently remove it from MongoDB.`
    );
    if (!confirmed) return;

    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await adminRequest(`/admin/inquiries/${item._id}`, { method: 'DELETE' });
      setInquiries((prev) => prev.filter((row) => row._id !== item._id));
      setStats((prev) => ({
        ...prev,
        inquiries: Math.max(0, (prev.inquiries ?? inquiries.length) - 1),
      }));
      setFeedback({ type: 'success', message: 'Inquiry deleted permanently.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  // --- Blog CRUD ---
  const handleSaveBlog = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const payload = {
        ...blogForm,
        slug: blogForm.slug.trim() || slugify(blogForm.title),
      };
      if (editingBlogId) {
        await adminRequest(`/admin/blogs/${editingBlogId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Blog post updated.' });
      } else {
        await adminRequest('/admin/blogs', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Blog post created.' });
      }
      setBlogForm(emptyBlog);
      setEditingBlogId(null);
      await loadAll();
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (resource, id, label) => {
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await adminRequest(`/admin/${resource}/${id}`, { method: 'DELETE' });
      setFeedback({ type: 'success', message: `${label} deleted.` });
      await loadAll();
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  // --- Project CRUD ---
  const handleSaveProject = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const payload = {
        ...projectForm,
        slug: projectForm.slug.trim() || slugify(projectForm.title),
        technologies: projectForm.technologies
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      if (editingProjectId) {
        await adminRequest(`/admin/projects/${editingProjectId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Portfolio project updated.' });
      } else {
        await adminRequest('/admin/projects', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Portfolio project added.' });
      }
      setProjectForm(emptyProject);
      setEditingProjectId(null);
      await loadAll();
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  // --- Testimonial CRUD ---
  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      if (editingTestimonialId) {
        await adminRequest(`/admin/testimonials/${editingTestimonialId}`, {
          method: 'PUT',
          body: JSON.stringify(testimonialForm),
        });
        setFeedback({ type: 'success', message: 'Testimonial updated.' });
      } else {
        await adminRequest('/admin/testimonials', {
          method: 'POST',
          body: JSON.stringify(testimonialForm),
        });
        setFeedback({ type: 'success', message: 'Testimonial added.' });
      }
      setTestimonialForm(emptyTestimonial);
      setEditingTestimonialId(null);
      await loadAll();
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  // --- Career CRUD & Applications ---
  const handleSaveCareer = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const payload = {
        ...careerForm,
        requirements: careerForm.requirements
          .split('\n')
          .map((r) => r.trim())
          .filter(Boolean),
      };
      if (editingCareerId) {
        await adminRequest(`/admin/careers/${editingCareerId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Job listing updated.' });
      } else {
        await adminRequest('/admin/careers', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setFeedback({ type: 'success', message: 'Job listing created.' });
      }
      setCareerForm(emptyCareer);
      setEditingCareerId(null);
      await loadAll();
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const handleApplicationStatus = async (id, status) => {
    try {
      const updated = await adminRequest(`/admin/applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setApplications((prev) => prev.map((a) => (a._id === id ? updated : a)));
      setFeedback({ type: 'success', message: `Application marked as ${status}.` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    }
  };

  const newLeadCount = inquiries.filter((x) => x.status === 'New').length;
  const inProgressCount = inquiries.filter((x) => x.status === 'In Progress').length;
  const resolvedCount = inquiries.filter((x) => x.status === 'Resolved').length;
  const totalInquiriesCount = inquiries.length;
  const quoteCount = inquiries.filter((x) => x.source === 'quote').length;
  const resolutionRate = totalInquiriesCount
    ? Math.round((resolvedCount / totalInquiriesCount) * 100)
    : 0;

  const activeExportRows =
    activeTab === 'blogs'
      ? blogs
      : activeTab === 'projects'
        ? projects
        : activeTab === 'testimonials'
          ? testimonials
          : activeTab === 'careers'
            ? applications
            : activeTab === 'users'
              ? users
              : inquiries;
  const activeExportCfg = EXPORT_CONFIG[activeTab] || EXPORT_CONFIG.overview;

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setTab}>
      {/* Advanced Animated Command Banner */}
      <section className="adm-hero-banner">
        <div className="adm-hero-glow" aria-hidden="true" />
        <div className="adm-hero-inner">
          <div>
            <span className="adm-eyebrow adm-eyebrow-light">Sernite Control Center</span>
            <h1>
              {activeTab === 'overview' && (
                <>
                  Operations, CRM &amp; <em>Content</em> Hub.
                </>
              )}
              {activeTab === 'blogs' && 'Manage Blog Posts'}
              {activeTab === 'projects' && 'Manage Portfolio Projects'}
              {activeTab === 'testimonials' && 'Manage Client Testimonials'}
              {activeTab === 'careers' && 'Careers & Candidate Applications'}
              {activeTab === 'users' && 'Registered Users'}
            </h1>
            <p>
              Real-time overview of leads, quote requests, published content, and hiring activity across Sernite.
            </p>
            <div className="adm-hero-actions">
              <Link className="adm-btn-light" to="/admin/inquiries">
                Open Full CRM ({totalInquiriesCount}) ↗
              </Link>
              <button type="button" className="adm-btn-ghost" onClick={() => setTab('blogs')}>
                + New Blog Post
              </button>
              <button type="button" className="adm-btn-ghost" onClick={() => setTab('projects')}>
                + Add Project
              </button>
              <button type="button" className="adm-btn-ghost" onClick={loadAll} disabled={loading}>
                {loading ? 'Syncing…' : '↻ Sync Data'}
              </button>
              <ExportMenu
                filename={activeExportCfg.filename}
                title={activeExportCfg.title}
                subtitle={activeExportCfg.subtitle}
                sheetName={activeExportCfg.sheetName}
                columns={activeExportCfg.columns}
                rows={activeExportRows}
                onFeedback={setFeedback}
                disabled={loading}
              />
            </div>
          </div>

          <div className="adm-hero-pulse-card">
            <div className="adm-pulse-head">
              <span className="adm-pulse-dot" aria-hidden="true" />
              <span>MongoDB Live · Admin Active</span>
            </div>
            <div className="adm-hero-mini-stats">
              <div>
                <span>Resolution Rate</span>
                <strong>{resolutionRate}%</strong>
              </div>
              <div>
                <span>Quote Leads</span>
                <strong>{quoteCount}</strong>
              </div>
              <div>
                <span>Open Roles</span>
                <strong>{careers.filter((c) => c.status === 'Open').length}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {feedback.message && (
        <div className={`adm-alert is-${feedback.type}`} role="status">
          {feedback.message}
        </div>
      )}

      {/* TAB: OVERVIEW & CRM */}
      {activeTab === 'overview' && (
        <>
          <section className="adm-kpi-grid" aria-label="Website statistics">
            <article className="adm-kpi-card">
              <span>Registered Users</span>
              <strong>{stats.users ?? users.length}</strong>
              <button type="button" className="adm-kpi-link" onClick={() => setTab('users')}>
                View users →
              </button>
            </article>
            <article className="adm-kpi-card is-accent">
              <span>Total Inquiries &amp; Quotes</span>
              <strong>{stats.inquiries ?? inquiries.length}</strong>
              <Link className="adm-kpi-link" to="/admin/inquiries">
                Open CRM pipeline →
              </Link>
            </article>
            <article className="adm-kpi-card">
              <span>Published Blogs</span>
              <strong>{stats.blogs ?? blogs.length}</strong>
              <button type="button" className="adm-kpi-link" onClick={() => setTab('blogs')}>
                Manage blogs →
              </button>
            </article>
            <article className="adm-kpi-card">
              <span>Portfolio Projects</span>
              <strong>{stats.projects ?? projects.length}</strong>
              <button type="button" className="adm-kpi-link" onClick={() => setTab('projects')}>
                Manage projects →
              </button>
            </article>
            <article className="adm-kpi-card">
              <span>Testimonials</span>
              <strong>{stats.testimonials ?? testimonials.length}</strong>
              <button type="button" className="adm-kpi-link" onClick={() => setTab('testimonials')}>
                Manage feedback →
              </button>
            </article>
            <article className="adm-kpi-card">
              <span>Career Applications</span>
              <strong>{stats.applications ?? applications.length}</strong>
              <button type="button" className="adm-kpi-link" onClick={() => setTab('careers')}>
                Review candidates →
              </button>
            </article>
          </section>

          <div className="adm-overview-split">
            <div className="adm-overview-main">
              {/* Animated CRM Pipeline Bar */}
              <section className="adm-panel" aria-labelledby="crm-pipeline-heading">
                <div className="adm-panel-head">
                  <div>
                    <h2 id="crm-pipeline-heading">CRM Lead Pipeline</h2>
                    <p>Live status breakdown across contact inquiries and quote requests.</p>
                  </div>
                  <Link className="adm-btn-outline" to="/admin/inquiries">
                    Manage all inquiries →
                  </Link>
                </div>

                <div className="adm-pipeline-grid">
                  <div className="adm-pipeline-stage">
                    <span className="adm-status is-new">New</span>
                    <strong>{newLeadCount}</strong>
                    <div className="adm-bar-track">
                      <div
                        className="adm-bar-fill is-new"
                        style={{
                          width: `${totalInquiriesCount ? Math.max(12, (newLeadCount / totalInquiriesCount) * 100) : 10}%`,
                        }}
                      />
                    </div>
                    <p>Awaiting initial review</p>
                  </div>
                  <div className="adm-pipeline-stage">
                    <span className="adm-status is-in-progress">In Progress</span>
                    <strong>{inProgressCount}</strong>
                    <div className="adm-bar-track">
                      <div
                        className="adm-bar-fill is-in-progress"
                        style={{
                          width: `${totalInquiriesCount ? Math.max(12, (inProgressCount / totalInquiriesCount) * 100) : 10}%`,
                        }}
                      />
                    </div>
                    <p>Active discovery or quote</p>
                  </div>
                  <div className="adm-pipeline-stage">
                    <span className="adm-status is-resolved">Resolved</span>
                    <strong>{resolvedCount}</strong>
                    <div className="adm-bar-track">
                      <div
                        className="adm-bar-fill is-resolved"
                        style={{
                          width: `${totalInquiriesCount ? Math.max(12, (resolvedCount / totalInquiriesCount) * 100) : 10}%`,
                        }}
                      />
                    </div>
                    <p>Closed or converted</p>
                  </div>
                </div>
              </section>

              {/* Recent Inquiries Table */}
              <section className="adm-panel" aria-labelledby="recent-crm-heading">
                <div className="adm-panel-head">
                  <div>
                    <h2 id="recent-crm-heading">Recent Inquiries &amp; Quote Requests</h2>
                    <p>Update lead status directly or open the full CRM inspector.</p>
                  </div>
                </div>

                {inquiries.length === 0 ? (
                  <p className="adm-empty">No inquiries found yet.</p>
                ) : (
                  <div className="adm-table-scroll">
                    <table className="adm-table">
                      <thead>
                        <tr>
                          <th>Contact</th>
                          <th>Subject</th>
                          <th>Source</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th>Quick Update</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inquiries.slice(0, 6).map((item) => (
                          <tr key={item._id}>
                            <td>
                              <strong>{item.name}</strong>
                              <small>{item.email}</small>
                            </td>
                            <td>
                              <strong>{item.subject}</strong>
                              {item.service && <small>{item.service}</small>}
                            </td>
                            <td>
                              <span className={`adm-badge is-${item.source === 'quote' ? 'quote' : 'contact'}`}>
                                {item.source === 'quote' ? 'Quote' : 'Contact'}
                              </span>
                            </td>
                            <td>
                              <span className={`adm-status is-${item.status?.toLowerCase().replace(/\s+/g, '-')}`}>
                                {item.status}
                              </span>
                            </td>
                            <td>{formatAdminDate(item.createdAt)}</td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <select
                                  className="adm-inline-select"
                                  value={item.status}
                                  aria-label={`Update status for ${item.name}`}
                                  onChange={(e) => handleQuickInquiryStatus(item._id, e.target.value)}
                                >
                                  <option value="New">New</option>
                                  <option value="In Progress">In Progress</option>
                                  <option value="Resolved">Resolved</option>
                                </select>
                                <button
                                  type="button"
                                  className="adm-mini-btn is-danger"
                                  disabled={saving}
                                  onClick={() => handleDeleteInquiry(item)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Live Activity Feed & Quick Content Control */}
            <aside className="adm-overview-side">
              <section className="adm-panel">
                <div className="adm-panel-head">
                  <div>
                    <h2>Recent User Signups</h2>
                    <p>Latest registered accounts on Sernite.</p>
                  </div>
                  <button type="button" className="adm-mini-btn" onClick={() => setTab('users')}>
                    All →
                  </button>
                </div>
                {users.length === 0 ? (
                  <p className="adm-empty">No users yet.</p>
                ) : (
                  <ul className="adm-feed-list">
                    {users.slice(0, 4).map((u) => (
                      <li key={u._id}>
                        <span className="adm-feed-avatar">{u.name?.charAt(0).toUpperCase() || 'U'}</span>
                        <div>
                          <strong>{u.name}</strong>
                          <small>{u.email}</small>
                        </div>
                        <span className={`adm-badge is-${u.role === 'admin' ? 'quote' : 'contact'}`}>
                          {u.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="adm-panel adm-dark-card">
                <span className="adm-eyebrow adm-eyebrow-light">Quick Content Modules</span>
                <h2>Jump to management</h2>
                <div className="adm-quick-links">
                  <button type="button" onClick={() => setTab('blogs')}>
                    <span>Blog Posts ({blogs.length})</span>
                    <b>→</b>
                  </button>
                  <button type="button" onClick={() => setTab('projects')}>
                    <span>Portfolio Projects ({projects.length})</span>
                    <b>→</b>
                  </button>
                  <button type="button" onClick={() => setTab('testimonials')}>
                    <span>Testimonials ({testimonials.length})</span>
                    <b>→</b>
                  </button>
                  <button type="button" onClick={() => setTab('careers')}>
                    <span>Careers &amp; Applicants ({applications.length})</span>
                    <b>→</b>
                  </button>
                </div>
              </section>
            </aside>
          </div>
        </>
      )}

      {/* TAB: BLOGS */}
      {activeTab === 'blogs' && (
        <div className="adm-crud-layout">
          <form className="adm-form-card" onSubmit={handleSaveBlog}>
            <h2>{editingBlogId ? 'Edit Blog Post' : 'Create Blog Post'}</h2>
            <label>
              Title *
              <input
                required
                value={blogForm.title}
                onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                placeholder="e.g., Designing Resilient APIs"
              />
            </label>
            <div className="adm-form-row">
              <label>
                Slug (auto if blank)
                <input
                  value={blogForm.slug}
                  onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                  placeholder="designing-resilient-apis"
                />
              </label>
              <label>
                Category
                <input
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                />
              </label>
            </div>
            <label>
              Author
              <input
                value={blogForm.author}
                onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
              />
            </label>
            <label>
              Summary
              <textarea
                rows="2"
                value={blogForm.summary}
                onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
              />
            </label>
            <label>
              Article Content *
              <textarea
                rows="5"
                required
                value={blogForm.content}
                onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
              />
            </label>
            <label className="adm-checkbox">
              <input
                type="checkbox"
                checked={blogForm.published}
                onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
              />
              <span>Published on website</span>
            </label>
            <div className="adm-form-actions">
              <button type="submit" className="adm-btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editingBlogId ? 'Update Post' : 'Publish Post'}
              </button>
              {editingBlogId && (
                <button
                  type="button"
                  className="adm-btn-outline"
                  onClick={() => {
                    setEditingBlogId(null);
                    setBlogForm(emptyBlog);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="adm-table-card">
            <div className="adm-table-scroll">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((post) => (
                    <tr key={post._id}>
                      <td>
                        <strong>{post.title}</strong>
                        <small>/{post.slug}</small>
                      </td>
                      <td>{post.category || 'General'}</td>
                      <td>
                        <span className={`adm-status ${post.published ? 'is-resolved' : 'is-in-progress'}`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="adm-row-actions">
                        <button
                          type="button"
                          className="adm-mini-btn"
                          onClick={() => {
                            setEditingBlogId(post._id);
                            setBlogForm({
                              title: post.title || '',
                              slug: post.slug || '',
                              category: post.category || '',
                              author: post.author || '',
                              summary: post.summary || '',
                              content: post.content || '',
                              published: Boolean(post.published),
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="adm-mini-btn is-danger"
                          onClick={() => handleDelete('blogs', post._id, 'Blog post')}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {blogs.length === 0 && (
                    <tr>
                      <td colSpan="4" className="adm-empty">
                        No blog posts found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: PORTFOLIO PROJECTS */}
      {activeTab === 'projects' && (
        <div className="adm-crud-layout">
          <form className="adm-form-card" onSubmit={handleSaveProject}>
            <h2>{editingProjectId ? 'Edit Project' : 'Add Portfolio Project'}</h2>
            <label>
              Project Title *
              <input
                required
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              />
            </label>
            <div className="adm-form-row">
              <label>
                Slug (auto if blank)
                <input
                  value={projectForm.slug}
                  onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })}
                />
              </label>
              <label>
                Category
                <input
                  value={projectForm.category}
                  onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                />
              </label>
            </div>
            <label>
              Summary
              <textarea
                rows="2"
                value={projectForm.summary}
                onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
              />
            </label>
            <label>
              Technologies (comma separated)
              <input
                value={projectForm.technologies}
                onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                placeholder="React, Node.js, MongoDB"
              />
            </label>
            <label>
              Challenge
              <textarea
                rows="2"
                value={projectForm.challenge}
                onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })}
              />
            </label>
            <label>
              Solution
              <textarea
                rows="2"
                value={projectForm.solution}
                onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })}
              />
            </label>
            <label>
              Outcome
              <textarea
                rows="2"
                value={projectForm.outcome}
                onChange={(e) => setProjectForm({ ...projectForm, outcome: e.target.value })}
              />
            </label>
            <label className="adm-checkbox">
              <input
                type="checkbox"
                checked={projectForm.featured}
                onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
              />
              <span>Featured project</span>
            </label>
            <div className="adm-form-actions">
              <button type="submit" className="adm-btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editingProjectId ? 'Update Project' : 'Add Project'}
              </button>
              {editingProjectId && (
                <button
                  type="button"
                  className="adm-btn-outline"
                  onClick={() => {
                    setEditingProjectId(null);
                    setProjectForm(emptyProject);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="adm-table-card">
            <div className="adm-table-scroll">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Tech Stack</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((proj) => (
                    <tr key={proj._id}>
                      <td>
                        <strong>{proj.title}</strong>
                        <small>{proj.featured ? 'Featured · ' : ''}/{proj.slug}</small>
                      </td>
                      <td>{proj.category || 'General'}</td>
                      <td>{(proj.technologies || []).join(', ') || '—'}</td>
                      <td className="adm-row-actions">
                        <button
                          type="button"
                          className="adm-mini-btn"
                          onClick={() => {
                            setEditingProjectId(proj._id);
                            setProjectForm({
                              title: proj.title || '',
                              slug: proj.slug || '',
                              category: proj.category || '',
                              summary: proj.summary || '',
                              technologies: (proj.technologies || []).join(', '),
                              challenge: proj.challenge || '',
                              solution: proj.solution || '',
                              outcome: proj.outcome || '',
                              featured: Boolean(proj.featured),
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="adm-mini-btn is-danger"
                          onClick={() => handleDelete('projects', proj._id, 'Project')}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan="4" className="adm-empty">
                        No projects found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: TESTIMONIALS */}
      {activeTab === 'testimonials' && (
        <div className="adm-crud-layout">
          <form className="adm-form-card" onSubmit={handleSaveTestimonial}>
            <h2>{editingTestimonialId ? 'Edit Testimonial' : 'Add Client Testimonial'}</h2>
            <label>
              Client Name *
              <input
                required
                value={testimonialForm.name}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
              />
            </label>
            <div className="adm-form-row">
              <label>
                Role
                <input
                  value={testimonialForm.role}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                />
              </label>
              <label>
                Company
                <input
                  value={testimonialForm.company}
                  onChange={(e) =>
                    setTestimonialForm({ ...testimonialForm, company: e.target.value })
                  }
                />
              </label>
            </div>
            <label>
              Quote *
              <textarea
                rows="4"
                required
                value={testimonialForm.quote}
                onChange={(e) => setTestimonialForm({ ...testimonialForm, quote: e.target.value })}
              />
            </label>
            <div className="adm-form-actions">
              <button type="submit" className="adm-btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editingTestimonialId ? 'Update' : 'Add Testimonial'}
              </button>
              {editingTestimonialId && (
                <button
                  type="button"
                  className="adm-btn-outline"
                  onClick={() => {
                    setEditingTestimonialId(null);
                    setTestimonialForm(emptyTestimonial);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="adm-table-card">
            <div className="adm-table-scroll">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Feedback</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <strong>{item.name}</strong>
                        <small>
                          {[item.role, item.company].filter(Boolean).join(', ') || 'Client'}
                        </small>
                      </td>
                      <td>{item.quote}</td>
                      <td className="adm-row-actions">
                        <button
                          type="button"
                          className="adm-mini-btn"
                          onClick={() => {
                            setEditingTestimonialId(item._id);
                            setTestimonialForm({
                              quote: item.quote || '',
                              name: item.name || '',
                              role: item.role || '',
                              company: item.company || '',
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="adm-mini-btn is-danger"
                          onClick={() => handleDelete('testimonials', item._id, 'Testimonial')}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {testimonials.length === 0 && (
                    <tr>
                      <td colSpan="3" className="adm-empty">
                        No testimonials found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: CAREERS & APPLICATIONS */}
      {activeTab === 'careers' && (
        <div className="adm-careers-stack">
          <div className="adm-crud-layout">
            <form className="adm-form-card" onSubmit={handleSaveCareer}>
              <h2>{editingCareerId ? 'Edit Job Opening' : 'Post Job Opening'}</h2>
              <label>
                Role Title *
                <input
                  required
                  value={careerForm.title}
                  onChange={(e) => setCareerForm({ ...careerForm, title: e.target.value })}
                />
              </label>
              <div className="adm-form-row">
                <label>
                  Department
                  <input
                    value={careerForm.department}
                    onChange={(e) => setCareerForm({ ...careerForm, department: e.target.value })}
                  />
                </label>
                <label>
                  Location
                  <input
                    value={careerForm.location}
                    onChange={(e) => setCareerForm({ ...careerForm, location: e.target.value })}
                  />
                </label>
              </div>
              <div className="adm-form-row">
                <label>
                  Type
                  <input
                    value={careerForm.type}
                    onChange={(e) => setCareerForm({ ...careerForm, type: e.target.value })}
                  />
                </label>
                <label>
                  Status
                  <select
                    value={careerForm.status}
                    onChange={(e) => setCareerForm({ ...careerForm, status: e.target.value })}
                  >
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                  </select>
                </label>
              </div>
              <label>
                Description
                <textarea
                  rows="3"
                  value={careerForm.description}
                  onChange={(e) => setCareerForm({ ...careerForm, description: e.target.value })}
                />
              </label>
              <label>
                Requirements (one per line)
                <textarea
                  rows="3"
                  value={careerForm.requirements}
                  onChange={(e) => setCareerForm({ ...careerForm, requirements: e.target.value })}
                />
              </label>
              <div className="adm-form-actions">
                <button type="submit" className="adm-btn-primary" disabled={saving}>
                  {saving ? 'Saving…' : editingCareerId ? 'Update Role' : 'Create Role'}
                </button>
                {editingCareerId && (
                  <button
                    type="button"
                    className="adm-btn-outline"
                    onClick={() => {
                      setEditingCareerId(null);
                      setCareerForm(emptyCareer);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="adm-table-card">
              <div className="adm-table-scroll">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {careers.map((job) => (
                      <tr key={job._id}>
                        <td>
                          <strong>{job.title}</strong>
                          <small>{job.department} · {job.type}</small>
                        </td>
                        <td>{job.location}</td>
                        <td>
                          <span className={`adm-status ${job.status === 'Open' ? 'is-resolved' : 'is-in-progress'}`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="adm-row-actions">
                          <button
                            type="button"
                            className="adm-mini-btn"
                            onClick={() => {
                              setEditingCareerId(job._id);
                              setCareerForm({
                                title: job.title || '',
                                department: job.department || '',
                                location: job.location || '',
                                type: job.type || '',
                                description: job.description || '',
                                requirements: (job.requirements || []).join('\n'),
                                status: job.status || 'Open',
                              });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="adm-mini-btn is-danger"
                            onClick={() => handleDelete('careers', job._id, 'Job listing')}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <section className="adm-panel">
            <div className="adm-panel-head">
              <div>
                <h2>Submitted Candidate Applications</h2>
                <p>Review applicant details and update hiring workflow status.</p>
              </div>
            </div>
            <div className="adm-table-scroll">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role</th>
                    <th>Resume</th>
                    <th>Status</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id}>
                      <td>
                        <strong>{app.name}</strong>
                        <small>{app.email} {app.phone ? `· ${app.phone}` : ''}</small>
                      </td>
                      <td>{app.career?.title || 'General'}</td>
                      <td>
                        {app.resumeUrl ? (
                          <a
                            className="adm-inline-link"
                            href={`${BACKEND_ORIGIN}${app.resumeUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Resume ↗
                          </a>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>
                        <select
                          className="adm-inline-select"
                          value={app.status}
                          aria-label={`Update status for ${app.name}`}
                          onChange={(e) => handleApplicationStatus(app._id, e.target.value)}
                        >
                          <option value="New">New</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td>{formatAdminDate(app.createdAt)}</td>
                    </tr>
                  ))}
                  {applications.length === 0 && (
                    <tr>
                      <td colSpan="5" className="adm-empty">
                        No applications submitted yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB: REGISTERED USERS */}
      {activeTab === 'users' && (
        <section className="adm-table-card">
          <div className="adm-table-scroll">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td>{u.company || '—'}</td>
                    <td>
                      <span className={`adm-badge is-${u.role === 'admin' ? 'quote' : 'contact'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>{formatAdminDate(u.createdAt)}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="5" className="adm-empty">
                      No registered users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </AdminLayout>
  );
}
