import { useEffect, useState } from "react";
import Upload from "./Upload.jsx";
import Results from "./Results.jsx";
import { auditInvoice, SAMPLES } from "./api.js";

const STEPS = ["Extracting invoice data", "Matching FBR rules and SROs", "Checking math, formats and deadline"];

function Progress({ name }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="panel" aria-live="polite">
      <h2>Auditing {name}</h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "now" : ""}>{s}</li>
        ))}
      </ol>
    </section>
  );
}

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function run(f, sample) {
    setFile(f); setResult(null); setError("");
    try {
      setResult(await auditInvoice(f, sample));
    } catch (e) {
      setError(e.message); setFile(null);
    }
  }
  const reset = () => { setFile(null); setResult(null); };

  return (
    <>
      <header className="top">
        <span className="logo">TaxLens</span>
        <span>FBR digital invoicing pre-check</span>
      </header>
      <main>
        {!file && (
          <>
            <Upload onFile={run} error={error} />
            <div className="actions">
              <span>Or try a sample:</span>
              {SAMPLES.map((s) => (
                <button key={s.name} onClick={() => run({ name: s.name }, s.data)}>{s.name}</button>
              ))}
            </div>
          </>
        )}
        {file && !result && <Progress name={file.name} />}
        {result && <Results data={result} fileName={file.name} onReset={reset} />}
      </main>
    </>
  );
}
