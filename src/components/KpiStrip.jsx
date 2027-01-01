import { ListChecks, AlertTriangle, OctagonAlert, Banknote, ShieldCheck, ShieldX } from "lucide-react";
export default function KpiStrip({ kpis = {}, status }) {
  const ready = status === "READY";
  const cards = [
    ["Total Checks", kpis.total_checks, ListChecks, "text-slate-800"],
    ["Errors Found", kpis.errors_found, AlertTriangle, kpis.errors_found ? "text-amber-700" : "text-green-700"],
    ["Critical Issues", kpis.critical_issues, OctagonAlert, kpis.critical_issues ? "text-red-700" : "text-green-700"],
    ["Tax Difference (Rs.)", kpis.tax_difference?.toLocaleString("en-PK"), Banknote, kpis.tax_difference ? "text-red-700" : "text-green-700"],
    ["Submission Readiness", status, ready ? ShieldCheck : ShieldX, ready ? "text-green-700" : "text-red-700"],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cards.map(([label, v, Icon, color]) => (
        <div key={label} className="card p-4 last:col-span-2 lg:last:col-span-1">
          <p className="flex items-center gap-2 text-xs text-slate-500"><Icon size={16} />{label}</p>
          <b className={`mt-1 block text-2xl ${color}`}>{v ?? "—"}</b>
        </div>
      ))}
    </div>
  );
}
