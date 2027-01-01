import { Fragment, useState } from "react";
import { HelpCircle } from "lucide-react";
import { RULES } from "../data/mockAuditData";
export const BADGE = { PASS: "bg-green-100 text-green-800", READY: "bg-green-100 text-green-800", WARNING: "bg-amber-100 text-amber-800", CRITICAL: "bg-red-100 text-red-800", BLOCKED: "bg-red-100 text-red-800" };
const show = (v) => (v == null || v === "" ? "Missing" : typeof v === "number" ? v.toLocaleString("en-PK") : String(v));
export default function AuditTable({ findings = [], ntn, setNtn }) {
  const [open, setOpen] = useState(null);
  const [urdu, setUrdu] = useState(false);
  if (!findings.length) return <p className="card p-4">No findings were returned. Try another file.</p>;
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-slate-50"><tr>{["Field", "Submitted Value", "Expected / Fixed Value", "Status", "SRO / Rule Citation", ""].map((h, i) => <th key={i} className={`p-3 ${i ? "" : "sticky left-0 bg-slate-50"}`}>{h}</th>)}</tr></thead>
        <tbody>
          {findings.map((f, i) => {
            const rule = f.explanation ?? RULES.find((r) => r.id === f.rule_id);
            return (
              <Fragment key={i}>
                <tr className="border-t border-slate-100">
                  <th className="sticky left-0 bg-white p-3">{f.field}</th>
                  <td className={`p-3 ${f.status === "PASS" ? "" : "bg-red-50 text-red-800"}`}>{show(f.submitted_value)}</td>
                  <td className="bg-green-50 p-3 text-green-800">{f.needs_input ? <input aria-label="Correct NTN or CNIC" inputMode="numeric" placeholder="7 or 13 digits" value={ntn} onChange={(e) => setNtn(e.target.value.replace(/\D/g, ""))} className="w-36 rounded border border-slate-300 bg-white p-2" /> : show(f.expected_value)}</td>
                  <td className="p-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${BADGE[f.status] ?? "bg-slate-100"}`}>{f.status ?? "UNKNOWN"}</span></td>
                  <td className="p-3">{f.citation ?? "Not provided"}</td>
                  <td><button aria-label={`Explain ${f.field}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="cursor-pointer p-3 text-cyan-700 print:hidden"><HelpCircle size={20} /></button></td>
                </tr>
                {open === i && (
                  <tr className="bg-cyan-50"><td colSpan="6" className="p-3">
                    <div className="sticky left-3 flex w-fit max-w-[80vw] flex-wrap items-center gap-3">
                      <button className="btn" onClick={() => setUrdu(!urdu)}>{urdu ? "English" : "اردو"}</button>
                      <span dir={urdu ? "rtl" : "ltr"} className={urdu ? "urdu" : ""}>{(urdu ? rule?.ur : rule?.en) ?? "No explanation available."}</span>
                    </div>
                  </td></tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
