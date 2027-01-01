// Demo data. Citations marked "to verify" are placeholders; the backend must supply real SRO numbers.
export const RULES = [
  { id: "date", field: "Invoice date", cite: "SRO to verify (date format)", en: "Date must be written as YYYY-MM-DD.", ur: "تاریخ YYYY-MM-DD کی شکل میں لکھیں۔" },
  { id: "ntn", field: "Buyer NTN / CNIC", cite: "Sales Tax Act 1990, s.23", en: "NTN has 7 digits; CNIC has 13 digits.", ur: "این ٹی این 7 اور شناختی کارڈ نمبر 13 ہندسوں کا ہوتا ہے۔" },
  { id: "hs", field: "HS code", cite: "SRO to verify (HS code)", en: "HS code must match the item description.", ur: "ایچ ایس کوڈ سامان کی تفصیل کے مطابق ہو۔" },
  { id: "value", field: "Value excl. tax", cite: "Arithmetic check", en: "Value = quantity × unit price.", ur: "مالیت = تعداد × فی یونٹ قیمت" },
  { id: "tax", field: "Sales tax", cite: "Sales Tax Act 1990, s.3", en: "Standard-rated goods: tax = value × 18%.", ur: "معیاری شرح والی اشیا: ٹیکس = مالیت × 18٪" },
  { id: "total", field: "Invoice total", cite: "Arithmetic check", en: "Total = value + sales tax.", ur: "کل رقم = مالیت + سیلز ٹیکس" },
  { id: "time", field: "72-hour window", cite: "SRO to verify (72 hours)", en: "Submit within 72 hours of issue.", ur: "اجرا کے 72 گھنٹوں کے اندر جمع کروائیں۔" },
];

function make(no, qty, price, o = {}) {
  const value = qty * price, tax = Math.round(value * 0.18), rate = o.rate ?? 0.18;
  const sent = { date: o.date ?? "2026-12-31", ntn: o.ntn ?? "1234567", hs: o.hs ?? "8471.3010", value, tax: Math.round(value * rate), total: value + Math.round(value * rate), time: o.hours ?? "20 h elapsed" };
  const good = { date: (o.date ?? "2026-12-31").split("/").reverse().join("-"), ntn: o.ntn ? "" : sent.ntn, hs: "8471.3010", value, tax, total: value + tax, time: "Within 72 h" };
  const findings = RULES.map((r) => {
    const late = r.id === "time" && o.hours;
    const bad = late || (r.id !== "time" && sent[r.id] !== good[r.id]);
    return { rule_id: r.id, field: r.field, submitted_value: sent[r.id], expected_value: r.id === "date" ? sent.date.split("/").reverse().join("-") : good[r.id],
      status: !bad ? "PASS" : ["date", "hs"].includes(r.id) ? "WARNING" : "CRITICAL", needs_input: r.id === "ntn" && bad, citation: r.cite };
  });
  const errors = findings.filter((f) => f.status !== "PASS");
  const overall_status = errors.length ? "BLOCKED" : "READY";
  return {
    overall_status, findings,
    kpis: { total_checks: findings.length, errors_found: errors.length, critical_issues: errors.filter((f) => f.status === "CRITICAL").length, tax_difference: tax - sent.tax },
    pipeline_stages: [420, 310, 12, 48].map((duration_ms) => ({ duration_ms })),
    corrected_fbr_json: { invoiceNumber: no, invoiceDate: good.date, buyerNtnCnic: good.ntn || null, hsCode: good.hs, quantity: qty, unitPrice: price, valueExclTax: value, salesTax: tax, total: value + tax },
  };
}

export const SAMPLES = {
  "Load Clean Invoice": make("INV-1001", 5, 20000),
  "Load Multi-Error Invoice": make("INV-0932", 10, 145000, { date: "31/12/2026", ntn: "123456", hs: "8471.3000", rate: 0.17 }),
  "Load 72-Hour Expired": make("INV-0871", 100, 850, { date: "2026-12-24", hours: "192 h elapsed" }),
};
