import { useState } from "react";

const TYPES = /\.(pdf|png|jpe?g|xlsx?|json)$/i;

export default function Upload({ onFile, error }) {
  const [over, setOver] = useState(false);
  const [problem, setProblem] = useState("");

  function pick(file) {
    if (!file) return;
    if (!TYPES.test(file.name)) return setProblem("Use a PDF, image, Excel or JSON file.");
    if (file.size > 10 * 1024 * 1024) return setProblem("This file is over 10 MB. Upload a smaller one.");
    onFile(file);
  }

  return (
    <section>
      <h1>Find the mistakes before you submit the invoice.</h1>
      <p className="lead">Upload one invoice. You get each problem, the corrected value and the rule behind it.</p>
      <label
        className={`drop ${over ? "over" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); }}
      >
        <strong>Drop an invoice here, or choose a file</strong>
        <span>PDF, PNG, JPG, Excel or JSON, up to 10 MB</span>
        <input type="file" accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.json" onChange={(e) => pick(e.target.files[0])} />
      </label>
      {(problem || error) && <p role="alert" className="bad">{problem || error}</p>}
    </section>
  );
}
