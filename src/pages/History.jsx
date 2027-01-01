import { Eye, Download, Trash2 } from "lucide-react";
import { saveCsv } from "../export";
import { BADGE } from "../components/AuditTable";
export default function History({ items, onOpen, onClear }) {
  return (
    <>
      <h1 className="text-2xl font-semibold">History and Reports</h1>
      {!items.length && <p className="card p-6">No audits yet. <a className="text-cyan-700 underline" href="#dashboard">Run your first audit</a>.</p>}
      {items.map((r) => (
        <div key={r.id} className="card flex flex-wrap items-center gap-3 p-4">
          <div className="mr-auto"><b>{r.corrected_fbr_json?.invoiceNumber ?? r.name}</b><p className="text-sm text-slate-500">{new Date(r.id).toLocaleString()}{r.demo && " (demo)"}</p></div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BADGE[r.overall_status]}`}>{r.overall_status}</span>
          <button className="btn" onClick={() => onOpen(r)}><Eye size={16} />Open</button>
          <button className="btn" onClick={() => saveCsv(r)}><Download size={16} />CSV</button>
        </div>
      ))}
      {items.length > 0 && <button className="btn" onClick={onClear}><Trash2 size={16} />Clear history</button>}
    </>
  );
}
