import { useState } from "react";
import { FileSearch, ShieldCheck, LayoutDashboard, BookOpen, History, MessageCircleQuestion } from "lucide-react";
export const PAGES = [["dashboard", "Audit Dashboard", LayoutDashboard], ["rules", "FBR Rules", BookOpen], ["history", "History", History]];
export default function Navbar({ page, onAssistant }) {
  const [noLogo, setNoLogo] = useState(false);
  return (
    <header className="bg-[#0F1C2E] text-white print:hidden">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        {noLogo ? <FileSearch className="text-[#00C2CB]" /> : <img src="/logo.png" alt="" className="h-10 w-10 rounded-lg" onError={() => setNoLogo(true)} />}
        <div className="mr-auto"><b className="text-lg">TaxLens</b><p className="text-xs text-slate-300">FBR Digital Invoicing Compliance Engine</p></div>
        <span className="flex items-center gap-1 rounded-full border border-[#00C2CB]/50 px-3 py-1 text-xs text-[#00C2CB]"><ShieldCheck size={14} />Pre-Submission Firewall</span>
      </div>
      <nav className="mx-auto flex max-w-7xl overflow-x-auto px-2">
        {PAGES.map(([id, label, Icon]) => (
          <a key={id} href={`#${id}`} className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm ${page === id ? "border-[#00C2CB] text-[#00C2CB]" : "border-transparent text-slate-300"}`}><Icon size={16} />{label}</a>
        ))}
        <button onClick={onAssistant} className="ml-auto flex shrink-0 cursor-pointer items-center gap-2 px-3 text-sm"><MessageCircleQuestion size={16} />FBR Rule Assistant</button>
      </nav>
    </header>
  );
}
