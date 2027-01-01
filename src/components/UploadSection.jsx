import { useState } from "react";
import { UploadCloud, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { SAMPLES } from "../data/mockAuditData";
const ICONS = [CheckCircle2, AlertTriangle, Clock];
export default function UploadSection({ onFile, onSample, busy }) {
  const [problem, setProblem] = useState("");
  const pick = (f) => {
    if (!f) return;
    if (!/\.(pdf|png|jpe?g|xlsx?|json)$/i.test(f.name) || f.size > 10485760) return setProblem("Use a PDF, PNG, JPG, Excel or JSON file up to 10 MB.");
    setProblem(""); onFile(f);
  };
  return (
    <section className="card p-4 print:hidden">
      <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (!busy) pick(e.dataTransfer.files[0]); }}
        className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 p-6 text-center focus-within:border-[#00C2CB] hover:border-[#00C2CB]">
        <UploadCloud className="text-[#00C2CB]" size={32} /><b>Drop an invoice or click to upload</b><span className="text-sm text-slate-500">PDF, PNG, JPG, Excel or JSON</span>
        <input type="file" className="sr-only" disabled={busy} accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.json" onChange={(e) => { pick(e.target.files[0]); e.target.value = ""; }} />
      </label>
      {problem && <p role="alert" className="mt-2 text-sm text-red-700">{problem}</p>}
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {Object.keys(SAMPLES).map((name, i) => { const Icon = ICONS[i]; return <button key={name} className="btn" disabled={busy} onClick={() => onSample(name)}><Icon size={18} />{name}</button>; })}
      </div>
    </section>
  );
}
