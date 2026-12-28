// Purpose: Client-side export utilities (CSV, Excel .xls SpreadsheetML, and print-ready PDF report) for Admin CRM and content tables.
// Key dependencies: None (pure browser APIs; zero external npm packages required).
// Affects: Used by ExportMenu.jsx inside AdminDashboardPage.jsx and ManageInquiriesPage.jsx.

function formatCellValue(value) {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.join(', ');
  if (value instanceof Date) return value.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  return String(value);
}

function escapeCsv(value) {
  const str = formatCellValue(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeXml(value) {
  return formatCellValue(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(value) {
  return formatCellValue(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportToCsv(filename, columns, rows) {
  const headerLine = columns.map((col) => escapeCsv(col.label)).join(',');
  const dataLines = rows.map((row) =>
    columns.map((col) => escapeCsv(col.getValue ? col.getValue(row) : row[col.key])).join(',')
  );
  // UTF-8 BOM ensures Excel opens special/Unicode characters properly
  const csvContent = `\uFEFF${[headerLine, ...dataLines].join('\r\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, filename.endsWith('.csv') ? filename : `${filename}.csv`);
}

export function exportToExcel(filename, sheetName, columns, rows) {
  const safeSheet = escapeXml((sheetName || 'Data').slice(0, 31));
  const headerCells = columns
    .map((col) => `<Cell ss:StyleID="header"><Data ss:Type="String">${escapeXml(col.label)}</Data></Cell>`)
    .join('');
  const bodyRows = rows
    .map((row) => {
      const cells = columns
        .map((col) => {
          const val = col.getValue ? col.getValue(row) : row[col.key];
          return `<Cell ss:StyleID="cell"><Data ss:Type="String">${escapeXml(val)}</Data></Cell>`;
        })
        .join('');
      return `<Row>${cells}</Row>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:o="urn:schemas-microsoft-com:office:office"
  xmlns:x="urn:schemas-microsoft-com:office:excel"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="header">
      <Font ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#1B5358" ss:Pattern="Solid"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0E1E23"/>
      </Borders>
    </Style>
    <Style ss:ID="cell">
      <Alignment ss:Vertical="Top" ss:WrapText="1"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#DCE4E1"/>
      </Borders>
    </Style>
  </Styles>
  <Worksheet ss:Name="${safeSheet}">
    <Table>
      <Row>${headerCells}</Row>
      ${bodyRows}
    </Table>
  </Worksheet>
</Workbook>`;

  const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  triggerDownload(blob, filename.endsWith('.xls') ? filename : `${filename}.xls`);
}

export function exportToPdf(title, subtitle, columns, rows) {
  const printWindow = window.open('', '_blank', 'width=1100,height=780');
  if (!printWindow) {
    return { ok: false, message: 'Popup blocked. Please allow popups for this site to export PDF.' };
  }

  const headerHtml = columns.map((col) => `<th>${escapeHtml(col.label)}</th>`).join('');
  const bodyHtml = rows
    .map((row) => {
      const cells = columns
        .map((col) => `<td>${escapeHtml(col.getValue ? col.getValue(row) : row[col.key])}</td>`)
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  const generatedAt = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  printWindow.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; color: #17252d; margin: 28px; }
    .report-head { border-bottom: 3px solid #1b5358; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    .brand { font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #1b5358; margin-bottom: 4px; }
    h1 { margin: 0; font-size: 22px; color: #0e1e23; }
    .subtitle { margin: 4px 0 0; font-size: 13px; color: #52616a; }
    .meta { text-align: right; font-size: 12px; color: #52616a; }
    .meta strong { display: block; color: #0e1e23; }
    table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    th { background: #1b5358; color: #fff; text-align: left; padding: 8px 10px; font-weight: 700; }
    td { border-bottom: 1px solid #dce4e1; padding: 7px 10px; vertical-align: top; word-break: break-word; }
    tr:nth-child(even) td { background: #f6f8f7; }
    @media print {
      body { margin: 12px; }
      @page { size: landscape; margin: 12mm; }
    }
  </style>
</head>
<body>
  <div class="report-head">
    <div>
      <div class="brand">Sernite Technology Services</div>
      <h1>${escapeHtml(title)}</h1>
      <p class="subtitle">${escapeHtml(subtitle || '')}</p>
    </div>
    <div class="meta">
      <strong>Total Records: ${rows.length}</strong>
      <span>Generated: ${escapeHtml(generatedAt)}</span>
    </div>
  </div>
  <table>
    <thead><tr>${headerHtml}</tr></thead>
    <tbody>${bodyHtml}</tbody>
  </table>
  <script>
    window.addEventListener('load', () => {
      setTimeout(() => window.print(), 250);
    });
  </script>
</body>
</html>`);
  printWindow.document.close();
  return { ok: true };
}
