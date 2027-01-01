import { useState } from "react";
import { RULES } from "../data/mockAuditData";
export default function RulesExplorer() {
  const [q, setQ] = useState("");
  const list = RULES.filter((r) => `${r.field} ${r.cite} ${r.en}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1 className="text-2xl font-semibold">FBR Rules Explorer</h1>
      <input aria-label="Filter rules" placeholder="Filter by field or citation" value={q} onChange={(e) => setQ(e.target.value)} className="card w-full p-3" />
      {!list.length && <p>No rules match that search.</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((r) => <div key={r.id} className="card p-4"><b>{r.field}</b><p className="text-sm text-cyan-800">{r.cite}</p><p className="mt-2 text-sm">{r.en}</p><p dir="rtl" className="urdu text-sm">{r.ur}</p></div>)}
      </div>
    </>
  );
}
