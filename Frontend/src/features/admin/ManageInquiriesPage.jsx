// Purpose: Provide Page 30 (Manage Contact Inquiries) as a full non-tech friendly CRM workspace
// supporting Create, View, Update (all fields + notes), Soft Delete (MongoDB backup kept), and Restore.
// Key dependencies: React, React Router, AdminLayout, ExportMenu, adminApi.js.
// State/Auth notes: Protected admin route; reads and mutates records via /api/admin/inquiries.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import ExportMenu from './ExportMenu';
import { adminRequest, formatAdminDate } from './adminApi';

const STATUS_OPTIONS = ['New', 'In Progress', 'Resolved'];
const EMPTY_LEAD = {
  source: 'contact',
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  timeline: '',
  subject: '',
  message: '',
  status: 'New',
  crmNotes: '',
};

const INQUIRY_EXPORT_COLUMNS = [
  { label: 'Name', key: 'name' },
  { label: 'Email', key: 'email' },
  { label: 'Phone', key: 'phone' },
  { label: 'Company', key: 'company' },
  { label: 'Source', getValue: (row) => (row.source === 'quote' ? 'Quote Request' : 'Contact Inquiry') },
  { label: 'Service', key: 'service' },
  { label: 'Budget', key: 'budget' },
  { label: 'Timeline', key: 'timeline' },
  { label: 'Subject', key: 'subject' },
  { label: 'Status', key: 'status' },
  { label: 'Message', key: 'message' },
  { label: 'CRM Notes', key: 'crmNotes' },
  { label: 'Archived Backup', getValue: (row) => (row.isDeleted ? 'Yes' : 'No') },
  { label: 'Submitted Date', getValue: (row) => formatAdminDate(row.createdAt) },
];

export default function ManageInquiriesPage() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [viewMode, setViewMode] = useState('active'); // 'active' | 'archived'
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [search, setSearch] = useState('');
  const [crmNotes, setCrmNotes] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newLead, setNewLead] = useState(EMPTY_LEAD);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(EMPTY_LEAD);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (viewMode === 'archived') params.set('onlyDeleted', 'true');
      const query = params.toString() ? `?${params.toString()}` : '';
      const data = await adminRequest(`/admin/inquiries${query}`);
      const list = Array.isArray(data) ? data : [];
      setItems(list);
      setSelectedId((prev) => {
        if (prev && list.some((item) => item._id === prev)) return prev;
        return list[0]?._id || null;
      });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, viewMode]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSource = !sourceFilter || (item.source || 'contact') === sourceFilter;
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.subject?.toLowerCase().includes(q) ||
        item.service?.toLowerCase().includes(q) ||
        item.company?.toLowerCase().includes(q);
      return matchesSource && matchesSearch;
    });
  }, [items, sourceFilter, search]);

  const selected = useMemo(
    () => filteredItems.find((item) => item._id === selectedId) || filteredItems[0] || null,
    [filteredItems, selectedId]
  );

  useEffect(() => {
    setCrmNotes(selected?.crmNotes || '');
    setIsEditing(false);
    if (selected) {
      setEditForm({
        source: selected.source || 'contact',
        name: selected.name || '',
        email: selected.email || '',
        phone: selected.phone || '',
        company: selected.company || '',
        service: selected.service || '',
        budget: selected.budget || '',
        timeline: selected.timeline || '',
        subject: selected.subject || '',
        message: selected.message || '',
        status: selected.status || 'New',
        crmNotes: selected.crmNotes || '',
      });
    }
  }, [selected]);

  const counts = useMemo(() => ({
    total: items.length,
    newCount: items.filter((x) => x.status === 'New').length,
    inProgress: items.filter((x) => x.status === 'In Progress').length,
    resolved: items.filter((x) => x.status === 'Resolved').length,
    quotes: items.filter((x) => x.source === 'quote').length,
  }), [items]);

  const handleCreateLead = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const created = await adminRequest('/admin/inquiries', {
        method: 'POST',
        body: JSON.stringify(newLead),
      });
      setNewLead(EMPTY_LEAD);
      setShowCreateForm(false);
      setViewMode('active');
      setItems((prev) => [created, ...prev]);
      setSelectedId(created._id);
      setFeedback({ type: 'success', message: 'New lead saved directly to MongoDB and added to CRM.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateInquiry = async (id, payload, successMsg) => {
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const updated = await adminRequest(`/admin/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
      setIsEditing(false);
      setFeedback({ type: 'success', message: successMsg });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const handleArchiveInquiry = async (item) => {
    if (!item?._id) return;
    const confirmed = window.confirm(
      `Remove "${item.subject}" from active CRM?\n\nA backup copy will STAY SAFE in MongoDB (and can be restored anytime from "Archived Backups").`
    );
    if (!confirmed) return;

    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await adminRequest(`/admin/inquiries/${item._id}`, { method: 'DELETE' });
      setItems((prev) => {
        const next = prev.filter((row) => row._id !== item._id);
        setSelectedId((curr) => (curr === item._id ? next[0]?._id || null : curr));
        return next;
      });
      setFeedback({ type: 'success', message: 'Removed from active CRM. Backup is safely preserved in MongoDB.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreInquiry = async (item) => {
    if (!item?._id) return;
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      await adminRequest(`/admin/inquiries/${item._id}/restore`, { method: 'POST' });
      setItems((prev) => prev.filter((row) => row._id !== item._id));
      setFeedback({ type: 'success', message: `"${item.subject}" restored to active CRM.` });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="adm-page-head">
        <div>
          <span className="adm-eyebrow">CRM &amp; Lead Pipeline</span>
          <h1>Manage Contact Inquiries</h1>
          <p>Create, view, edit, archive (with MongoDB backup kept), and restore leads easily — built for non-technical teams.</p>
        </div>
        <div className="adm-head-actions">
          <button
            type="button"
            className="adm-btn-primary"
            onClick={() => setShowCreateForm((prev) => !prev)}
          >
            {showCreateForm ? '× Close Form' : '+ Add New Lead'}
          </button>
          <ExportMenu
            filename={viewMode === 'archived' ? 'sernite-archived-backups' : 'sernite-crm-inquiries'}
            title={viewMode === 'archived' ? 'Sernite CRM Archived Backups' : 'Sernite CRM Inquiries Report'}
            subtitle={viewMode === 'archived' ? 'Soft-deleted MongoDB backup records' : 'Filtered contact inquiries and quote requests'}
            sheetName="Inquiries"
            columns={INQUIRY_EXPORT_COLUMNS}
            rows={filteredItems}
            onFeedback={setFeedback}
            disabled={loading}
          />
          <button type="button" className="adm-btn-outline" onClick={loadInquiries} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
          <Link className="adm-btn-outline" to="/admin">
            ← Overview
          </Link>
        </div>
      </div>

      {/* Create New Lead Panel */}
      {showCreateForm && (
        <form className="adm-panel adm-form-card" onSubmit={handleCreateLead} style={{ marginBottom: 20 }}>
          <div className="adm-panel-head" style={{ padding: 0, border: 0 }}>
            <div>
              <h2>Create New Lead / Inquiry</h2>
              <p>Saved straight to MongoDB Atlas and visible immediately in CRM.</p>
            </div>
          </div>
          <div className="adm-form-row">
            <label>
              Type
              <select
                value={newLead.source}
                onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
              >
                <option value="contact">Contact Inquiry</option>
                <option value="quote">Quote Request</option>
              </select>
            </label>
            <label>
              Status
              <select
                value={newLead.status}
                onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="adm-form-row">
            <label>
              Full Name *
              <input
                required
                value={newLead.name}
                onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                placeholder="Client name"
              />
            </label>
            <label>
              Email *
              <input
                type="email"
                required
                value={newLead.email}
                onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                placeholder="client@company.com"
              />
            </label>
          </div>
          <div className="adm-form-row">
            <label>
              Phone
              <input
                value={newLead.phone}
                onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                placeholder="Optional"
              />
            </label>
            <label>
              Company
              <input
                value={newLead.company}
                onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                placeholder="Optional"
              />
            </label>
          </div>
          {newLead.source === 'quote' && (
            <div className="adm-form-row">
              <label>
                Service
                <input
                  value={newLead.service}
                  onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                  placeholder="e.g., Web Development"
                />
              </label>
              <label>
                Budget / Timeline
                <input
                  value={newLead.budget}
                  onChange={(e) => setNewLead({ ...newLead, budget: e.target.value })}
                  placeholder="e.g., $10k–$25k"
                />
              </label>
            </div>
          )}
          <label>
            Subject *
            <input
              required
              value={newLead.subject}
              onChange={(e) => setNewLead({ ...newLead, subject: e.target.value })}
              placeholder="Inquiry subject"
            />
          </label>
          <label>
            Message *
            <textarea
              rows="3"
              required
              value={newLead.message}
              onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
              placeholder="Details of client requirement…"
            />
          </label>
          <label>
            CRM Notes
            <textarea
              rows="2"
              value={newLead.crmNotes}
              onChange={(e) => setNewLead({ ...newLead, crmNotes: e.target.value })}
              placeholder="Internal follow-up notes…"
            />
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="adm-btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save Lead to Database'}
            </button>
            <button type="button" className="adm-btn-outline" onClick={() => setShowCreateForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* CRM Pipeline Summary Strip */}
      <section className="adm-kpi-grid adm-kpi-compact" aria-label="Inquiry pipeline counts">
        <article className="adm-kpi-card">
          <span>{viewMode === 'archived' ? 'Archived Backups' : 'Active Records'}</span>
          <strong>{counts.total}</strong>
        </article>
        <article className="adm-kpi-card is-accent">
          <span>New Leads</span>
          <strong>{counts.newCount}</strong>
        </article>
        <article className="adm-kpi-card">
          <span>In Progress</span>
          <strong>{counts.inProgress}</strong>
        </article>
        <article className="adm-kpi-card">
          <span>Resolved</span>
          <strong>{counts.resolved}</strong>
        </article>
        <article className="adm-kpi-card">
          <span>Quote Requests</span>
          <strong>{counts.quotes}</strong>
        </article>
      </section>

      {feedback.message && (
        <div className={`adm-alert is-${feedback.type}`} role="status">
          {feedback.message}
        </div>
      )}

      {/* Active vs Archived Backups Switch + Filter Bar */}
      <div className="adm-toolbar">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={viewMode === 'active' ? 'adm-btn-primary' : 'adm-btn-outline'}
            onClick={() => setViewMode('active')}
          >
            Active CRM
          </button>
          <button
            type="button"
            className={viewMode === 'archived' ? 'adm-btn-primary' : 'adm-btn-outline'}
            onClick={() => setViewMode('archived')}
          >
            Archived Backups
          </button>
        </div>

        <input
          type="search"
          className="adm-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, company, subject, or service…"
          aria-label="Search inquiries"
        />

        <div className="adm-toolbar-filters">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            aria-label="Filter by source"
          >
            <option value="">All sources</option>
            <option value="contact">Contact Form</option>
            <option value="quote">Quote Request</option>
          </select>
        </div>
      </div>

      {/* Split CRM List + Detail / Edit Inspector */}
      <div className="adm-crm-split">
        <div className="adm-table-card">
          {loading ? (
            <p className="adm-empty">Loading records from MongoDB…</p>
          ) : filteredItems.length === 0 ? (
            <p className="adm-empty">
              {viewMode === 'archived'
                ? 'No archived backup records found.'
                : 'No inquiries match your current filters.'}
            </p>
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
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr
                      key={item._id}
                      className={selected?._id === item._id ? 'is-selected' : ''}
                      onClick={() => setSelectedId(item._id)}
                    >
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
                        {viewMode === 'archived' ? (
                          <button
                            type="button"
                            className="adm-mini-btn"
                            disabled={saving}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRestoreInquiry(item);
                            }}
                          >
                            Restore
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="adm-mini-btn is-danger"
                            disabled={saving}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleArchiveInquiry(item);
                            }}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <aside className="adm-inspector" aria-label="Selected inquiry details">
          {selected ? (
            <>
              <div className="adm-inspector-head">
                <span className={`adm-badge is-${selected.source === 'quote' ? 'quote' : 'contact'}`}>
                  {selected.isDeleted
                    ? 'Archived Backup'
                    : selected.source === 'quote'
                      ? 'Quote Request'
                      : 'Contact Inquiry'}
                </span>
                <span className="adm-inspector-date">{formatAdminDate(selected.createdAt)}</span>
              </div>

              {selected.isDeleted && (
                <div className="adm-alert is-success" style={{ marginBottom: 12 }}>
                  Backed up in MongoDB · Archived on {formatAdminDate(selected.deletedAt)}
                  {selected.deletedBy ? ` by ${selected.deletedBy}` : ''}.
                </div>
              )}

              {!isEditing ? (
                <>
                  <h2>{selected.subject}</h2>
                  <p className="adm-inspector-msg">{selected.message}</p>

                  <dl className="adm-dl">
                    <div>
                      <dt>Contact Name</dt>
                      <dd>{selected.name}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd><a href={`mailto:${selected.email}`}>{selected.email}</a></dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd>{selected.phone || 'Not provided'}</dd>
                    </div>
                    {selected.company && (
                      <div>
                        <dt>Company</dt>
                        <dd>{selected.company}</dd>
                      </div>
                    )}
                    {selected.service && (
                      <div>
                        <dt>Service Interest</dt>
                        <dd>{selected.service}</dd>
                      </div>
                    )}
                    {selected.budget && (
                      <div>
                        <dt>Estimated Budget</dt>
                        <dd>{selected.budget}</dd>
                      </div>
                    )}
                    {selected.timeline && (
                      <div>
                        <dt>Timeline</dt>
                        <dd>{selected.timeline}</dd>
                      </div>
                    )}
                  </dl>

                  {!selected.isDeleted && (
                    <div className="adm-inspector-control">
                      <label>Handling Status</label>
                      <div className="adm-status-pills">
                        {STATUS_OPTIONS.map((status) => (
                          <button
                            key={status}
                            type="button"
                            disabled={saving}
                            className={`adm-status-btn${selected.status === status ? ' is-active' : ''}`}
                            onClick={() =>
                              handleUpdateInquiry(selected._id, { status }, `Status updated to "${status}".`)
                            }
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="adm-inspector-control">
                    <label htmlFor="crm-notes-input">CRM Follow-Up Notes</label>
                    <textarea
                      id="crm-notes-input"
                      rows="4"
                      value={crmNotes}
                      onChange={(e) => setCrmNotes(e.target.value)}
                      placeholder="Add call notes, owner assignment, or next follow-up date…"
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <button
                        type="button"
                        className="adm-btn-primary"
                        disabled={saving}
                        onClick={() =>
                          handleUpdateInquiry(selected._id, { crmNotes }, 'CRM notes saved.')
                        }
                      >
                        {saving ? 'Saving…' : 'Save Notes'}
                      </button>
                      {!selected.isDeleted && (
                        <button
                          type="button"
                          className="adm-btn-outline"
                          onClick={() => setIsEditing(true)}
                        >
                          Edit Details
                        </button>
                      )}
                      {selected.isDeleted ? (
                        <button
                          type="button"
                          className="adm-mini-btn"
                          disabled={saving}
                          onClick={() => handleRestoreInquiry(selected)}
                        >
                          Restore to CRM
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="adm-mini-btn is-danger"
                          disabled={saving}
                          onClick={() => handleArchiveInquiry(selected)}
                        >
                          Delete (Keep Backup)
                        </button>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <form
                  className="adm-form-card"
                  style={{ padding: 0, border: 0 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleUpdateInquiry(selected._id, editForm, 'Lead details updated in MongoDB.');
                  }}
                >
                  <h2 style={{ marginBottom: 4 }}>Edit Lead Details</h2>
                  <label>
                    Name *
                    <input required value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                  </label>
                  <label>
                    Email *
                    <input type="email" required value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                  </label>
                  <label>
                    Phone
                    <input value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
                  </label>
                  <label>
                    Company
                    <input value={editForm.company} onChange={(e) => setEditForm({ ...editForm, company: e.target.value })} />
                  </label>
                  <label>
                    Subject *
                    <input required value={editForm.subject} onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })} />
                  </label>
                  <label>
                    Message *
                    <textarea rows="3" required value={editForm.message} onChange={(e) => setEditForm({ ...editForm, message: e.target.value })} />
                  </label>
                  <label>
                    Status
                    <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}>
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </label>
                  <label>
                    CRM Notes
                    <textarea rows="2" value={editForm.crmNotes} onChange={(e) => setEditForm({ ...editForm, crmNotes: e.target.value })} />
                  </label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="submit" className="adm-btn-primary" disabled={saving}>
                      {saving ? 'Updating…' : 'Save Changes'}
                    </button>
                    <button type="button" className="adm-btn-outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="adm-empty">
              <p>Select an inquiry from the list to view full details, edit, or manage backups.</p>
            </div>
          )}
        </aside>
      </div>
    </AdminLayout>
  );
}
