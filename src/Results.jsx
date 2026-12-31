import { useState } from "react";

const fmt = (v) => (typeof v === "number" ? v.toLocaleString("en-PK") : String(v ?? "Missing"));
const validId = (v) => /^(\d{7}|\d{13})$/.test(v);

function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function Results({ data, fileName, onReset }) {
  const { invoice, checks, hoursLeft, isSample } = data;
  const [inputs, setInputs] = useState({});
  const [issuesOnly, setIssuesOnly] = useState(false);

  const issues = checks.filter((c) => c.status !== "pass");
  const pending = checks.filter((c) => c.status === "input" && !validId(inputs[c.field] ?? ""));
  const after = (c) => (c.status === "pass" ? invoice[c.field] : c.status === "input" ? inputs[c.field] : c.after);
  const rows = issuesOnly ? issues : checks;

  function saveJson() {
    const fixed = { ...invoice };
    checks.forEach((c) => { fixed[c.field] = after(c); });
    download(`${invoice.invoiceNumber}-corrected.json`, JSON.stringify(fixed, null, 2), "application/json");
  }

  const taxCheck = checks.find((c) => c.field === "salesTax");
  const taxGap = taxCheck?.status === "fixed" ? taxCheck.after - invoice.salesTax : 0;
  const kpis = [
    ["Checks passed", `${checks.length - issues.length} of ${checks.length}`],
    ["Problems found", issues.length, issues.length > 0],
    ["Sales tax difference", `Rs ${fmt(taxGap)}`, taxGap !== 0],
    ["Time to correct", hoursLeft > 0 ? `${hoursLeft} h` : "Closed", hoursLeft < 24],
  ];

  function saveCsv() {
    // Quote every cell and stop spreadsheets from reading text as a formula
    const cell = (v) => {
      let t = String(v ?? "");
      if (/^[=+\-@]/.test(t)) t = "'" + t;
      return `"${t.replace(/"/g, '""')}"`;
    };
    const table = [["Field", "Before", "After", "Status", "Note", "Rule"],
      ...checks.map((c) => [c.label, invoice[c.field], after(c), c.status, c.note, c.rule])];
    if (isSample) table.push(["SAMPLE DATA, not a real audit"]);
    download(`${invoice.invoiceNumber}-audit.csv`, "\ufeff" + table.map((r) => r.map(cell).join(",")).join("\r\n"), "text/csv");
  }

  function saveReport() {
    const lines = checks.map((c) =>
      `${c.label}\n  Before: ${fmt(invoice[c.field])}\n  After:  ${fmt(after(c) || "Not provided")}\n  Note:   ${c.note}\n  Rule:   ${c.rule}`);
    const head = `TaxLens audit report\nFile: ${fileName}\nInvoice: ${invoice.invoiceNumber}${isSample ? "\nSAMPLE DATA, not a real audit" : ""}`;
    download(`${invoice.invoiceNumber}-audit.txt`, `${head}\n\n${lines.join("\n\n")}\n`, "text/plain");
  }

  return (
    <section>
      {isSample && <p className="notice">Sample results. Your file was not read, and the citations are placeholders.</p>}
      <div className="summary">
        <div>
          <h2>{issues.length ? `${issues.length} problems in ${invoice.invoiceNumber}` : `${invoice.invoiceNumber} passed all checks`}</h2>
          <p>{pending.length ? `${pending.length} value still needs your input.` : "Ready to download."}</p>
        </div>
      </div>

      <ul className="kpis">
        {kpis.map(([label, value, alert]) => (
          <li key={label}><span>{label}</span><b className={alert ? "bad" : ""}>{value}</b></li>
        ))}
      </ul>

      <label className="toggle">
        <input type="checkbox" checked={issuesOnly} onChange={(e) => setIssuesOnly(e.target.checked)} /> Show problems only
      </label>

      <div className="scroll">
        <table>
          <thead><tr><th>Field</th><th>Before</th><th>After</th><th>Why, and which rule</th></tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.field}>
                <th scope="row">{c.label}</th>
                <td className={c.status === "pass" ? "" : "before"}>{fmt(invoice[c.field])}</td>
                <td className="after">
                  {c.status === "input" ? (
                    <input
                      aria-label={c.label} inputMode="numeric" placeholder="Type number"
                      className={validId(inputs[c.field] ?? "") ? "ok" : ""}
                      value={inputs[c.field] ?? ""}
                      onChange={(e) => setInputs({ ...inputs, [c.field]: e.target.value.replace(/\D/g, "") })}
                    />
                  ) : fmt(after(c))}
                </td>
                <td>{c.note}<small>{c.rule}</small></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="actions">
        <button className="primary" disabled={pending.length > 0} onClick={saveJson}>Download corrected JSON</button>
        <button disabled={pending.length > 0} onClick={saveCsv}>Download CSV</button>
        <button onClick={saveReport}>Download audit report</button>
        <button onClick={onReset}>Check another invoice</button>
      </div>
    </section>
  );
}
