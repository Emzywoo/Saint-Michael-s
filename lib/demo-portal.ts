export const credentials = { email: "parent@example.test", password: "MichaelDemo26!" } as const;
export const learner = { name: "Amara Demo", id: "SM-DEMO-001", className: "Primary 3", guardian: "Demo Family" } as const;
export const term = "Second Term · Sample session";

export const invoices = [
  { id: "SM-1024", name: "School fees", detail: "Second term · Primary 3", amount: 78500 },
  { id: "SM-1025", name: "Books and materials", detail: "Second term · Primary 3", amount: 18500 },
] as const;

export type Invoice = typeof invoices[number];
export type PaymentMethod = "Card" | "Bank transfer";
export type Payment = { invoiceId: Invoice["id"]; method: PaymentMethod; reference: string; at: string };
export const amount = (value: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value);
export const paymentDate = (value: string) => new Intl.DateTimeFormat("en-NG", {day:"numeric",month:"short",year:"numeric",timeZone:"Africa/Lagos"}).format(new Date(value));
export const sessionKey = "stm-okpanam-demo-signin";
export const paymentsKey = "stm-okpanam-demo-payments";
const storageEvent = "stm-okpanam-demo-change";
const volatile = new Map<string, string>();

export function readValue(key: string) {
  try { return localStorage.getItem(key) ?? ""; }
  catch { return volatile.get(key) ?? ""; }
}

export function writeValue(key: string, value: string) {
  try { if (value) localStorage.setItem(key, value); else localStorage.removeItem(key); }
  catch { if (value) volatile.set(key, value); else volatile.delete(key); }
  window.dispatchEvent(new Event(storageEvent));
}

export function subscribe(listener: () => void) {
  window.addEventListener(storageEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(storageEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

export function parsePayments(raw: string): Payment[] {
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    const ids = new Set<string>();
    return value.filter((entry): entry is Payment => {
      if (!entry || !invoices.some(i=>i.id===entry.invoiceId) || ids.has(entry.invoiceId) ||
        (entry.method !== "Card" && entry.method !== "Bank transfer") ||
        typeof entry.reference !== "string" || typeof entry.at !== "string" ||
        !Number.isFinite(new Date(entry.at).getTime())) return false;
      ids.add(entry.invoiceId);
      return true;
    });
  } catch { return []; }
}

export async function downloadReceipt(payment: Payment) {
  const invoice = invoices.find(i=>i.id===payment.invoiceId);
  if (!invoice) return;
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  doc.setProperties({title:"St. Michael’s sample fee receipt",subject:"Demo only — no funds received"});
  doc.setFillColor(24,61,51);
  doc.rect(0,0,210,53,"F");
  doc.setTextColor(255,248,226);
  doc.setFontSize(22);
  doc.text("St. Michael's School",18,24);
  doc.setFontSize(11);
  doc.text("OKPANAM  /  SAMPLE PARENT PORTAL",18,38);
  doc.setTextColor(24,61,51);
  doc.setFontSize(23);
  doc.text("Demo payment receipt",18,74);
  doc.setFontSize(11);
  const details = [
    ["Reference", payment.reference], ["Sample learner", learner.name + " / " + learner.id],
    ["Invoice", invoice.name + " / " + invoice.id], ["Date", paymentDate(payment.at)],
    ["Method", payment.method + " (simulated)"], ["Sample amount", "NGN " + invoice.amount.toLocaleString("en-NG")],
  ];
  details.forEach(([label,value],i)=>{
    const y=93+i*12;
    doc.setFont("helvetica","bold");doc.text(label,18,y);
    doc.setFont("helvetica","normal");doc.text(value,70,y);
    doc.setDrawColor(223,228,219);doc.line(18,y+4,191,y+4);
  });
  doc.setFont("helvetica","bold");
  doc.text("DEMONSTRATION ONLY. NO MONEY WAS COLLECTED.",18,181);
  doc.setFont("helvetica","normal");
  doc.text("This is not an official school receipt. Prepared by GLN Enterprise.",18,191);
  doc.save(payment.reference.toLowerCase()+".pdf");
}
