import { useState } from "react";
import { X, BadgeCheck, Search } from "lucide-react";
import { askRules, hasApi } from "../api";
export default function RuleAssistantDrawer({ open, onClose }) {
  const [q, setQ] = useState("");
  const [state, setState] = useState({});
  if (!open) return null;
  async function ask() {
    if (!q.trim()) return;
    if (!hasApi) return setState({ error: "Assistant is offline. Set VITE_API_URL to connect it." });
    setState({ busy: true });
    // Expects { rules: [{ citation, value }] }
    try { setState({ rules: (await askRules(q)).rules ?? [] }); } catch (e) { setState({ error: e.message }); }
  }
  return (
    <aside role="dialog" aria-label="FBR Rule Assistant" className="fixed inset-y-0 right-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow-2xl print:hidden">
      <div className="flex items-center justify-between"><b>FBR Rule Assistant</b><button aria-label="Close" onClick={onClose} className="cursor-pointer p-2"><X /></button></div>
      <p className="my-3 flex w-fit items-center gap-1 rounded-full bg-cyan-50 px-3 py-1 text-xs text-cyan-800"><BadgeCheck size={14} />Grounded in FBR Docs Only</p>
      <div className="flex gap-2">
        <input aria-label="Search rules" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask()} placeholder="HS code, tax rate, SRO" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3" />
        <button aria-label="Search" className="btn primary" disabled={state.busy} onClick={ask}><Search size={18} /></button>
      </div>
      <p className="mt-3 text-sm text-slate-600">{state.busy ? "Searching…" : state.error ?? (state.rules && !state.rules.length ? "No matching rule found." : "")}</p>
      {state.rules?.map((r, i) => <div key={i} className="card mt-2 p-3 text-sm"><b>{r.citation}</b><p>{r.value}</p></div>)}
    </aside>
  );
}
