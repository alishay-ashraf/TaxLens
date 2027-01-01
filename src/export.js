function save(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export const saveJson = (r, ntn) => save("corrected-fbr.json", JSON.stringify({ ...r.corrected_fbr_json, ...(ntn && { buyerNtnCnic: ntn }) }, null, 2), "application/json");
export function saveCsv(r) {
  const cell = (v) => { let t = String(v ?? ""); if (/^[=+\-@]/.test(t)) t = "'" + t; return `"${t.replace(/"/g, '""')}"`; };
  const rows = [["Field", "Submitted", "Expected", "Status", "Citation"], ...(r.findings ?? []).map((f) => [f.field, f.submitted_value, f.expected_value, f.status, f.citation])];
  if (r.demo) rows.push(["DEMO DATA, not a real audit"]);
  save("audit-report.csv", "\ufeff" + rows.map((x) => x.map(cell).join(",")).join("\r\n"), "text/csv");
}
