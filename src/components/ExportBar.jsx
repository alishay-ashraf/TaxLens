import { FileJson, FileSpreadsheet, Printer } from "lucide-react";
import { saveJson, saveCsv } from "../export";
export default function ExportBar({ result, ntn }) {
  const pending = result.findings?.some((f) => f.needs_input) && !/^(\d{7}|\d{13})$/.test(ntn);
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap print:hidden">
      <button className="btn primary" disabled={pending || !result.corrected_fbr_json} onClick={() => saveJson(result, ntn)}><FileJson size={18} />Download Corrected FBR JSON (.json)</button>
      <button className="btn" onClick={() => saveCsv(result)}><FileSpreadsheet size={18} />Download Audit Report (.csv)</button>
      <button className="btn" onClick={() => window.print()}><Printer size={18} />Print / Save PDF</button>
      {pending && <span className="self-center text-sm text-amber-700">Enter the NTN/CNIC to unlock JSON.</span>}
    </div>
  );
}
