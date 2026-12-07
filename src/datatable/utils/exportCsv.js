import { getFieldValue } from './getFieldValue.js';

function escapeCsvValue(value) {
  let text = value == null ? '' : String(value);
  // Spreadsheet applications can execute formulas even inside quoted CSV cells.
  if (typeof value === 'string' && /^(?:\s*[=+@-]|[\t\r\n])/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function createCsv({
  data = [],
  columns = [],
} = {}) {
  const exportableColumns = columns.filter((column) => column.exportable !== false && (column.field || column.header));
  const headers = exportableColumns.map((column) => column.header || column.field || '');
  const rows = data.map((row) =>
    exportableColumns.map((column) => {
      if (typeof column.exportValue === 'function') {
        return column.exportValue(row);
      }
      if (column.field) {
        return getFieldValue(row, column.field);
      }
      return '';
    })
  );

  return [headers, ...rows]
    .map((line) => line.map(escapeCsvValue).join(','))
    .join('\r\n');
}

export function exportDataAsCsv({ fileName = 'export', ...options } = {}) {
  // The BOM preserves Persian and other Unicode text when opened in Excel.
  const blob = new Blob(['\uFEFF', createCsv(options)], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.csv`;
  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    // Let the browser start consuming the download before releasing the URL.
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
