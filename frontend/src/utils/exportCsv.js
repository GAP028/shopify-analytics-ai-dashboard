function escapeCell(value) {
  const s = value === null || value === undefined ? "" : String(value);
  if (/[;\n\r"]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/**
 * Télécharge un fichier CSV (séparateur ; + BOM UTF-8 pour Excel FR).
 * @param {string} filename
 * @param {{ key: string, label: string }[]} columns
 * @param {Record<string, unknown>[]} rows
 */
export function downloadCsv(filename, columns, rows) {
  const header = columns.map((c) => escapeCell(c.label)).join(";");
  const lines = rows.map((row) => columns.map((c) => escapeCell(row[c.key])).join(";"));
  const csv = `\ufeff${header}\n${lines.join("\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
