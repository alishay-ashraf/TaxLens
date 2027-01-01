import { ScanText, BookOpenCheck, Calculator, FileJson, Check } from "lucide-react";
const STEPS = [["Intake (Gemini)", ScanText], ["FBR RAG (SRO/HS)", BookOpenCheck], ["Python Auditor (Zero AI)", Calculator], ["Structured Output", FileJson]];
export default function PipelineTracker({ active, stages }) {
  return (
    <ol className="card grid gap-3 p-4 md:grid-cols-4">
      {STEPS.map(([label, Icon], i) => {
        const done = Boolean(stages) || i < active;
        return (
          <li key={label} className="flex items-center gap-3">
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${done ? "bg-green-100 text-green-700" : i === active ? "animate-pulse bg-cyan-100 text-cyan-700" : "bg-slate-100 text-slate-400"}`}>{done ? <Check size={18} /> : <Icon size={18} />}</span>
            <div className="text-sm"><b>{i + 1}. {label}</b><p className="text-slate-500">{stages?.[i]?.duration_ms != null ? `${stages[i].duration_ms} ms` : done ? "Done" : i === active ? "Running" : "Waiting"}</p></div>
          </li>
        );
      })}
    </ol>
  );
}
