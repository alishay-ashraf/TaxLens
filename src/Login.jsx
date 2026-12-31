import { useState } from "react";

// Demo only: this is not real authentication.
const DEMO = { email: "demo@taxlens.pk", password: "demo123" };

const field = {
  display: "block", width: "100%", marginTop: 4, marginBottom: 16,
  padding: 10, font: "inherit", border: "1px solid var(--line)",
};

export default function Login({ onLogin }) {
  const [email, setEmail] = useState(DEMO.email);
  const [password, setPassword] = useState(DEMO.password);
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO.email && password === DEMO.password) onLogin();
    else setError("Wrong email or password. Use the demo login shown below.");
  }

  return (
    <main style={{ maxWidth: 420, paddingTop: 80 }}>
      <form className="panel" onSubmit={submit}>
        <h2>Log in to TaxLens</h2>
        <p className="lead">Check invoices before you submit them to FBR.</p>

        <label>
          Email
          <input style={field} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input style={field} type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        {error && <p role="alert" className="bad">{error}</p>}
        <button className="primary" type="submit" style={{ width: "100%" }}>Log in</button>
        <p className="lead">Demo login: {DEMO.email} / {DEMO.password}</p>
      </form>
    </main>
  );
}