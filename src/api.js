const BASE = import.meta.env.VITE_API_URL;
export const hasApi = Boolean(BASE);
async function post(path, body, headers) {
  const res = await fetch(`${BASE}${path}`, { method: "POST", body, headers });
  if (!res.ok) throw new Error(`Request failed (error ${res.status}). Try again or load a sample.`);
  return res.json();
}
export function auditInvoice(file) {
  const body = new FormData();
  body.append("file", file);
  return post("/audit", body);
}
export const askRules = (question) => post("/rules/ask", JSON.stringify({ question }), { "Content-Type": "application/json" });
