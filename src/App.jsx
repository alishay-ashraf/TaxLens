import { useEffect, useRef, useState } from "react";
import Navbar, { PAGES } from "./components/Navbar";
import UploadSection from "./components/UploadSection";
import PipelineTracker from "./components/PipelineTracker";
import KpiStrip from "./components/KpiStrip";
import AuditTable from "./components/AuditTable";
import ExportBar from "./components/ExportBar";
import RuleAssistantDrawer from "./components/RuleAssistantDrawer";
import RulesExplorer from "./pages/RulesExplorer";
import History from "./pages/History";
import { SAMPLES } from "./data/mockAuditData";
import { auditInvoice, hasApi } from "./api";

const read = () => { const h = location.hash.slice(1); return PAGES.some((p) => p[0] === h) ? h : "dashboard"; };
const load = () => { try { const v = JSON.parse(localStorage.getItem("taxlens-history")); return Array.isArray(v) ? v : []; } catch { return []; } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function App() {
  const [intro, setIntro] = useState(true);
  const [page, setPage] = useState(read);
  const [drawer, setDrawer] = useState(false);
  const [result, setResult] = useState(null);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState("");
  const [ntn, setNtn] = useState("");
  const [history, setHistory] = useState(load);
  const timer = useRef();

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1300);
    const go = () => setPage(read());
    addEventListener("hashchange", go);
    return () => { clearTimeout(t); removeEventListener("hashchange", go); };
  }, []);
  useEffect(() => { try { localStorage.setItem("taxlens-history", JSON.stringify(history)); } catch { /* storage unavailable */ } }, [history]);

  async function run(name, request, demo) {
    setResult(null); setError(""); setNtn(""); setActive(0);
    timer.current = setInterval(() => setActive((a) => Math.min(a + 1, 3)), 300);
    try {
      const [data] = await Promise.all([request(), wait(1200)]);
      if (!data?.overall_status) throw new Error("The server sent an unexpected response.");
      const done = { ...data, demo, name, id: Date.now() };
      setResult(done); setHistory((h) => [done, ...h].slice(0, 20));
    } catch (e) { setError(e.message); }
    clearInterval(timer.current); setActive(-1);
  }
  const sample = (n) => run(n, async () => SAMPLES[n], true);
  const upload = (f) => (hasApi ? run(f.name, () => auditInvoice(f), false) : run(f.name, async () => SAMPLES["Load Multi-Error Invoice"], true));

  return (
    <>
      {intro && <div className="intro fixed inset-0 z-50 grid place-items-center bg-[#0F1C2E] motion-reduce:hidden"><img src="/logo.png" alt="TaxLens" className="w-40" /></div>}
      <Navbar page={page} onAssistant={() => setDrawer(true)} />
      <main className="mx-auto max-w-7xl space-y-4 p-4 lg:py-6">
        {page === "dashboard" && (
          <>
            <UploadSection onFile={upload} onSample={sample} busy={active >= 0} />
            {error && <p role="alert" className="card border-red-300 p-4 text-red-700">{error}</p>}
            <PipelineTracker active={active} stages={result?.pipeline_stages} />
            {result ? (
              <>
                {result.demo && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Demo data: no file was read, and timings are illustrative. Verify citations before real use.</p>}
                <KpiStrip kpis={result.kpis} status={result.overall_status} />
                <AuditTable key={result.id} findings={result.findings} ntn={ntn} setNtn={setNtn} />
                <ExportBar result={result} ntn={ntn} />
              </>
            ) : active < 0 && !error && <p className="card p-8 text-center text-slate-500">Upload an invoice or load a sample to see the audit.</p>}
          </>
        )}
        {page === "rules" && <RulesExplorer />}
        {page === "history" && <History items={history} onClear={() => setHistory([])} onOpen={(r) => { setResult(r); setError(""); setNtn(""); location.hash = "dashboard"; }} />}
      </main>
      <RuleAssistantDrawer open={drawer} onClose={() => setDrawer(false)} />
    </>
  );
}
