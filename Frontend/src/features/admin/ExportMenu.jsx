// Purpose: Reusable export button group (CSV, Excel .xls, PDF) for Admin CRM and content management tables.
// Key dependencies: React, adminExport.js.
// Affects: AdminDashboardPage.jsx and ManageInquiriesPage.jsx.

import React from 'react';
import { exportToCsv, exportToExcel, exportToPdf } from './adminExport';

export default function ExportMenu({
  filename,
  title,
  subtitle,
  sheetName = 'Records',
  columns,
  rows,
  onFeedback,
  disabled = false,
}) {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const fullName = `${filename}-${dateStamp}`;

  const ensureRows = () => {
    if (!rows || rows.length === 0) {
      onFeedback?.({ type: 'error', message: 'No records available to export.' });
      return false;
    }
    return true;
  };

  const handleCsv = () => {
    if (!ensureRows()) return;
    exportToCsv(fullName, columns, rows);
    onFeedback?.({ type: 'success', message: `Exported ${rows.length} records to CSV.` });
  };

  const handleExcel = () => {
    if (!ensureRows()) return;
    exportToExcel(fullName, sheetName, columns, rows);
    onFeedback?.({ type: 'success', message: `Exported ${rows.length} records to Excel (.xls).` });
  };

  const handlePdf = () => {
    if (!ensureRows()) return;
    const result = exportToPdf(title, subtitle, columns, rows);
    if (!result.ok) {
      onFeedback?.({ type: 'error', message: result.message });
    } else {
      onFeedback?.({ type: 'success', message: 'PDF print view opened. Choose "Save as PDF".' });
    }
  };

  return (
    <div className="adm-export-group" role="group" aria-label={`Export ${title}`}>
      <span className="adm-export-label">Export:</span>
      <button type="button" className="adm-export-btn" disabled={disabled || !rows?.length} onClick={handleCsv}>
        CSV
      </button>
      <button type="button" className="adm-export-btn" disabled={disabled || !rows?.length} onClick={handleExcel}>
        Excel
      </button>
      <button type="button" className="adm-export-btn is-pdf" disabled={disabled || !rows?.length} onClick={handlePdf}>
        PDF
      </button>
    </div>
  );
}
