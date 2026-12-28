// Purpose: Provide Page 30 (Manage Contact Inquiries) as a full CRM workspace for reviewing
// contact inquiries and quote requests, updating pipeline statuses, and saving CRM notes.
// Key dependencies: React, React Router, AdminLayout, adminApi.js.
// State/Auth notes: Protected admin route; reads and updates records via /api/admin/inquiries.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import ExportMenu from './ExportMenu';
import { adminRequest, formatAdminDate } from './adminApi';

const STATUS_OPTIONS = ['New', 'In Progress', 'Resolved'];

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
  { label: 'Submitted Date', getValue: (row) => formatAdminDate(row.createdAt) },
];

export default function ManageInquiriesPage() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [search, setSearch] = useState('');
  const [crmNotes, setCrmNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
      const data = await adminRequest(`/admin/inquiries${query}`);
      const list = Array.isArray(data) ? data : [];
      setItems(list);
      setSelectedId((prev) => {
        if (prev && list.some((item) => item._id === prev)) return prev;
        return list[0]?._id || null;
      });
      setFeedback({ type: '', message: '' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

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
        item.service?.toLowerCase().includes(q);
      return matchesSource && matchesSearch;
    });
  }, [items, sourceFilter, search]);

  const selected = useMemo(
    () => filteredItems.find((item) => item._id === selectedId) || filteredItems[0] || null,
    [filteredItems, selectedId]
  );

  useEffect(() => {
    setCrmNotes(selected?.crmNotes || '');
  }, [selected?._id, selected?.crmNotes]);

  const counts = useMemo(() => {
    return {
      total: items.length,
      newCount: items.filter((x) => x.status === 'New').length,
      inProgress: items.filter((x) => x.status === 'In Progress').length,
      resolved: items.filter((x) => x.status === 'Resolved').length,
      quotes: items.filter((x) => x.source === 'quote').length,
    };
  }, [items]);

  const handleUpdateInquiry = async (id, payload, successMsg) => {
    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const updated = await adminRequest(`/admin/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)));
      setFeedback({ type: 'success', message: successMsg });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSaving(false);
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
      setItems((prev) => {
        const next = prev.filter((row) => row._id !== item._id);
        setSelectedId((curr) => (curr === item._id ? next[0]?._id || null : curr));
        return next;
      });
      setFeedback({ type: 'success', message: 'Inquiry deleted permanently.' });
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
          <p>Review contact messages and quote requests, update handling status, and record follow-up notes.</p>
        </div>
        <div className="adm-head-actions">
          <ExportMenu
            filename="sernite-crm-inquiries"
            title="Sernite CRM Inquiries Report"
            subtitle="Filtered contact inquiries and quote requests"
            sheetName="Inquiries"
            columns={INQUIRY_EXPORT_COLUMNS}
            rows={filteredItems}
            onFeedback={setFeedback}
            disabled={loading}
          />
          <button type="button" className="adm-btn-outline" onClick={loadInquiries} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
          <Link className="adm-btn-primary" to="/admin">
            ← Back to Overview
          </Link>
        </div>
      </div>

      {/* CRM Pipeline Summary Strip */}
      <section className="adm-kpi-grid adm-kpi-compact" aria-label="Inquiry pipeline counts">
        <article className="adm-kpi-card">
          <span>Visible Records</span>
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

      {/* Filter Bar */}
      <div className="adm-toolbar">
        <input
          type="search"
          className="adm-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by contact name, email, subject, or service…"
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
              <option key={status} value={status}>
                {status}
              </option>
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

      {/* Split CRM List + Detail Inspector */}
      <div className="adm-crm-split">
        <div className="adm-table-card">
          {loading ? (
            <p className="adm-empty">Loading inquiries from database…</p>
          ) : filteredItems.length === 0 ? (
            <p className="adm-empty">No inquiries match your current filters.</p>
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
                        <button
                          type="button"
                          className="adm-mini-btn is-danger"
                          disabled={saving}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteInquiry(item);
                          }}
                        >
                          Delete
                        </button>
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
                  {selected.source === 'quote' ? 'Quote Request' : 'Contact Inquiry'}
                </span>
                <span className="adm-inspector-date">{formatAdminDate(selected.createdAt)}</span>
              </div>

              <h2>{selected.subject}</h2>
              <p className="adm-inspector-msg">{selected.message}</p>

              <dl className="adm-dl">
                <div>
                  <dt>Contact Name</dt>
                  <dd>{selected.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${selected.email}`}>{selected.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{selected.phone || 'Not provided'}</dd>
                </div>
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

              <div className="adm-inspector-control">
                <label htmlFor="crm-status-select">Handling Status</label>
                <div className="adm-status-pills">
                  {STATUS_OPTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      disabled={saving}
                      className={`adm-status-btn${selected.status === status ? ' is-active' : ''}`}
                      onClick={() =>
                        handleUpdateInquiry(
                          selected._id,
                          { status },
                          `Status updated to "${status}".`
                        )
                      }
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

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
                    {saving ? 'Saving…' : 'Save CRM Notes'}
                  </button>
                  <button
                    type="button"
                    className="adm-mini-btn is-danger"
                    disabled={saving}
                    onClick={() => handleDeleteInquiry(selected)}
                  >
                    Delete Inquiry
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="adm-empty">
              <p>Select an inquiry from the list to view full contact details and manage its status.</p>
            </div>
          )}
        </aside>
      </div>
    </AdminLayout>
  );
}
