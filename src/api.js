// Set VITE_API_URL in .env to use your backend. Without it, sample data is returned.
// Expected response shape: see SAMPLE below.
const SAMPLE = {
  hoursLeft: 41,
  invoice: {
    invoiceNumber: "INV-0932", invoiceDate: "31/12/2026",
    buyerName: "Sample Traders", buyerNtnCnic: "123456",
    description: "Laptop computer", hsCode: "8471.3000",
    quantity: 10, unitPrice: 145000, valueExclTax: 1450000,
    salesTax: 246500, total: 1696500,
  },
  // status: "pass" | "fixed" | "input" (user must supply the value)
  checks: [
    { field: "invoiceDate", label: "Invoice date", status: "fixed", after: "2026-12-31", note: "Date must use YYYY-MM-DD.", rule: "Sample citation A" },
    { field: "buyerNtnCnic", label: "Buyer NTN or CNIC", status: "input", note: "Enter a 7-digit NTN or 13-digit CNIC.", rule: "Sample citation B" },
    { field: "hsCode", label: "HS code", status: "fixed", after: "8471.3010", note: "Code does not match the item description.", rule: "Sample citation C" },
    { field: "valueExclTax", label: "Value excluding tax", status: "pass", note: "10 × 145,000 is correct.", rule: "Sample citation D" },
    { field: "salesTax", label: "Sales tax", status: "fixed", after: 261000, note: "18% applies; the invoice used 17%.", rule: "Sample citation E" },
    { field: "total", label: "Invoice total", status: "fixed", after: 1711000, note: "Total recalculated with corrected tax.", rule: "Sample citation E" },
  ],
};

const make = (hoursLeft, invoice, changes) => ({
  hoursLeft,
  invoice: { ...SAMPLE.invoice, ...invoice },
  checks: SAMPLE.checks.map((c) => ({
    ...c, status: "pass", after: undefined, note: "No problem found.", ...changes[c.field],
  })),
});

export const SAMPLES = [
  { name: "Invoice with errors", data: SAMPLE },
  { name: "Clean invoice", data: make(60, {
      invoiceNumber: "INV-1001", invoiceDate: "2026-12-30", buyerNtnCnic: "1234567", hsCode: "8471.3010",
      quantity: 5, unitPrice: 20000, valueExclTax: 100000, salesTax: 18000, total: 118000 }, {}) },
  { name: "Past 72 hours", data: make(0, {
      invoiceNumber: "INV-0871", invoiceDate: "2026-12-24", buyerNtnCnic: "7654321", hsCode: "8471.3010",
      quantity: 100, unitPrice: 850, valueExclTax: 85000, salesTax: 13500, total: 98500 }, {
      salesTax: { status: "fixed", after: 15300, note: "18% of 85,000 is 15,300." },
      total: { status: "fixed", after: 100300, note: "Total recalculated with corrected tax." } }) },
];

export async function auditInvoice(file, sample) {
  if (sample) {
    await new Promise((r) => setTimeout(r, 2400));
    return { ...sample, isSample: true };
  }
  const url = import.meta.env.VITE_API_URL;
  if (!url) {
    await new Promise((r) => setTimeout(r, 2400));
    return { ...SAMPLE, isSample: true };
  }
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`${url}/audit`, { method: "POST", body });
  if (!res.ok) throw new Error(`The audit failed (error ${res.status}). Try the upload again.`);
  return res.json();
}
