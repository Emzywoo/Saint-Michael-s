"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays, CheckCircle2, CircleHelp, CreditCard, Download, Ellipsis, GraduationCap, Landmark, LayoutDashboard, LogOut, ReceiptText, ShieldCheck, Wallet, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { amount, credentials, downloadReceipt, invoices, learner, parsePayments, paymentDate, paymentsKey, readValue, sessionKey, subscribe, term, writeValue, type Invoice, type Payment, type PaymentMethod } from "@/lib/demo-portal";
import { school } from "@/lib/school";
import { Brand, Emblem } from "./brand";

const serverSnapshot = () => "";
const readSession = () => readValue(sessionKey);
const readPayments = () => readValue(paymentsKey);

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "fees", label: "Fees & receipts", icon: Wallet },
  { id: "notices", label: "Notices", icon: Bell },
] as const;
type Tab = typeof tabs[number]["id"];

function ProgressMark({ crest = false }: { crest?: boolean }) {
  return <span className="progress-mark" aria-hidden="true">
    <span className="progress-orbit" />
    {crest ? <Emblem /> : <Wallet size={26} />}
  </span>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const pending = useRef<number | null>(null);
  const progress = useRef<HTMLHeadingElement>(null);

  useEffect(() => () => {
    if (pending.current !== null) window.clearTimeout(pending.current);
  }, []);

  useEffect(() => {
    if (unlocking) progress.current?.focus();
  }, [unlocking]);

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current !== null) return;
    if (email.trim().toLowerCase() !== credentials.email || password !== credentials.password) {
      setError("Use the sample credentials below.");
      return;
    }
    setUnlocking(true);
    pending.current = window.setTimeout(() => {
      pending.current = null;
      writeValue(sessionKey, "signed-in");
    }, 950);
  }

  return <main className="login-layout">
    <section className="login-panel" aria-labelledby="login-heading">
      <div className="login-top"><Brand /><Link className="back-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> School website</Link></div>
      <div className="login-content">
        {unlocking ? <div className="login-progress">
          <ProgressMark crest />
          <h1 id="login-heading" tabIndex={-1} ref={progress}>Opening your portal</h1>
          <p role="status">Loading your family dashboard…</p>
        </div> : <>
          <p className="eyebrow"><span /> Parent access</p>
          <h1 id="login-heading">Sign in to the school portal</h1>
          <p>View your child’s school records, fees and notices.</p>
          <form className="form-stack login-form" onSubmit={signIn}>
            <label>Email address<input type="email" value={email} onChange={event => {setEmail(event.target.value);setError("");}} placeholder={credentials.email} autoComplete="off" required /></label>
            <label>Password<input type="password" value={password} onChange={event => {setPassword(event.target.value);setError("");}} placeholder="Enter your password" autoComplete="off" required /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button--ink" type="submit">Sign in <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
          <div className="demo-login-card">
            <div><ShieldCheck size={19} aria-hidden="true" /><strong>Sample credentials</strong></div>
            <p>Use the provided account to explore the portal with sample records.</p>
            <button type="button" className="text-link" onClick={() => {setEmail(credentials.email);setPassword(credentials.password);setError("");}}>Fill sample credentials <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
          <p className="source-note">Already have an account? <a href={school.officialPortal} target="_blank" rel="noreferrer">Open the current school portal <ArrowUpRight size={13} aria-hidden="true" /></a>.</p>
        </>}
      </div>
    </section>
    <section className="login-story" aria-label="St. Michael’s School">
      <Image src="/images/school-building.webp" alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
      <div><p className="eyebrow"><span /> St. Michael’s · Okpanam</p><p className="login-story-title">Closer to their <em>school day.</em></p><small>St. Michael’s campus · Independent website proposal</small></div>
    </section>
  </main>;
}

function ReceiptButton({payment}: {payment:Payment}) {
  const [status,setStatus]=useState<"idle"|"loading"|"error">("idle");
  async function save() {
    setStatus("loading");
    try { await downloadReceipt(payment);setStatus("idle"); }
    catch { setStatus("error"); }
  }
  return <><button className="button button--outline button--small" type="button" onClick={save} disabled={status==="loading"}><Download size={15} aria-hidden="true" /> {status==="loading"?"Preparing PDF…":"Receipt PDF"}</button>
    {status==="error"&&<span role="alert" className="form-error">Couldn’t create the PDF. Try again.</span>}</>;
}

const paymentSteps = ["Preparing your payment", "Recording the sample transaction", "Payment complete"] as const;

function Checkout({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const pending = useRef<number[]>([]);
  const [method, setMethod] = useState<PaymentMethod>("Card");
  const [step, setStep] = useState(0);
  const [receipt, setReceipt] = useState<Payment | null>(null);
  const processing = step > 0 && !receipt;

  useEffect(() => {
    const timers = pending.current;
    return () => timers.forEach(id => window.clearTimeout(id));
  }, []);
  useEffect(() => {
    if (processing || receipt) stageHeading.current?.focus();
  }, [processing, receipt]);

  function showDialog(node: HTMLDialogElement | null) {
    dialog.current = node;
    if (node && !node.open) node.showModal();
  }

  function close() {
    pending.current.forEach(id => window.clearTimeout(id));
    dialog.current?.close();
    onClose();
  }

  function pay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current.length) return;
    setStep(1);
    pending.current.push(
      window.setTimeout(() => setStep(2), 720),
      window.setTimeout(() => {
        const existing = parsePayments(readPayments());
        const found = existing.find(payment => payment.invoiceId === invoice.id);
        if (found) {
          setReceipt(found);
          return;
        }
        const payment: Payment = {
          invoiceId: invoice.id,
          method,
          at: new Date().toISOString(),
          reference: "SM-DEMO-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
        };
        writeValue(paymentsKey, JSON.stringify([...existing, payment]));
        setReceipt(payment);
      }, 1620),
    );
  }

  return <dialog className="checkout-dialog" aria-labelledby="checkout-title" onCancel={event => {event.preventDefault();close();}} ref={showDialog}>
    <button className="dialog-close" type="button" aria-label={processing ? "Cancel payment" : "Close checkout"} onClick={close}><X size={21} aria-hidden="true" /></button>
    {receipt ? <div className="receipt-view">
      <span className="receipt-check"><CheckCircle2 size={32} aria-hidden="true" /></span>
      <p className="eyebrow">Payment complete</p>
      <h2 id="checkout-title" tabIndex={-1} ref={stageHeading}>Payment recorded</h2>
      <p>{invoice.name} · {amount(invoice.amount)} · {receipt.method}</p>
      <p className="receipt-ref">{receipt.reference}</p>
      <p>Your sample balance has been updated. No money was collected.</p>
      <div className="actions"><ReceiptButton payment={receipt} /><button type="button" className="button button--ink button--small" onClick={close}>Back to portal</button></div>
    </div> : processing ? <div className="checkout-processing">
      <ProgressMark />
      <p className="eyebrow">{method}</p>
      <h2 id="checkout-title" tabIndex={-1} ref={stageHeading}>Processing payment</h2>
      <p>{invoice.name} · {amount(invoice.amount)}</p>
      <ol className="payment-steps" aria-label="Payment progress">{paymentSteps.map((label, index) => <li key={label} className={index < step - 1 ? "is-done" : undefined} aria-current={index === step - 1 ? "step" : undefined}>
        <span aria-hidden="true">{index < step - 1 ? <CheckCircle2 size={16} /> : index + 1}</span>{label}
      </li>)}</ol>
      <span className="sr-only" role="status">{paymentSteps[step - 1]}</span>
      <p className="source-note">Simulated payment · No funds will be transferred.</p>
    </div> : <form onSubmit={pay} className="checkout-form">
      <p className="eyebrow">School fees</p>
      <h2 id="checkout-title">Review payment</h2>
      <div className="checkout-total"><span><strong>{invoice.name}</strong><small>{invoice.id} · {learner.className}</small></span><strong>{amount(invoice.amount)}</strong></div>
      <fieldset><legend>Payment method</legend>{(["Card", "Bank transfer"] as const).map(option => {
        const Icon = option === "Card" ? CreditCard : Landmark;
        return <label className="payment-method" key={option}><input type="radio" name="method" checked={method === option} onChange={() => setMethod(option)} /><Icon size={19} aria-hidden="true" /><span>{option}</span></label>;
      })}</fieldset>
      <div className="demo-warning"><ShieldCheck size={17} aria-hidden="true" /><span>This is a simulated payment. No money, card details or bank information are required.</span></div>
      <button type="submit" className="button button--ink">Continue to pay <ArrowRight size={17} aria-hidden="true" /></button>
    </form>}
  </dialog>;
}

function Invoices({payments,openCheckout}: {payments:Payment[];openCheckout:(invoice:Invoice)=>void}) {
  return <div className="invoice-list">{invoices.map(i=>{
    const paid=payments.find(x=>x.invoiceId===i.id);
    return <div className="invoice-row" key={i.id}>
      <span className="invoice-icon"><ReceiptText size={20} aria-hidden="true" /></span>
      <div className="invoice-title"><strong>{i.name}</strong><small>{i.id} · {i.detail}</small></div>
      <div className="invoice-amount"><strong>{amount(i.amount)}</strong><span className={paid?"pill paid":"pill due"}>{paid?"Paid":"Outstanding"}</span></div>
      {paid?<ReceiptButton payment={paid}/>:<button className="button button--ink button--small" type="button" onClick={()=>openCheckout(i)}>Pay fee <ArrowUpRight size={15} aria-hidden="true" /></button>}
    </div>;
  })}</div>;
}

const notices=[
 {title:"School visit enquiries",body:"Ask the office about current admissions arrangements and a suitable time to visit.",icon:CalendarDays},
 {title:"Fee statements and receipts",body:"View your term’s fee statement and download receipts under Fees & receipts.",icon:ReceiptText},
 {title:"Need help with parent access?",body:"For an existing account, contact the school office using the numbers on the public school website.",icon:CircleHelp},
] as const;

function Dashboard() {
  const [tab,setTab]=useState<Tab>("overview");
  const [checkout,setCheckout]=useState<Invoice|null>(null);
  const recorded=useSyncExternalStore(subscribe,readPayments,serverSnapshot);
  const payments=parsePayments(recorded);
  const main = useRef<HTMLElement>(null);
  useEffect(() => { main.current?.focus(); }, []);
  const outstanding=invoices.filter(i=>!payments.some(p=>p.invoiceId===i.id)).reduce((sum,i)=>sum+i.amount,0);

  return <div className="portal-shell">
    <header className="portal-header"><div className="portal-header-inner"><Brand /><span className="portal-header-title">Parent portal</span><span className="pill portal-demo">Sample account</span><button type="button" className="sign-out text-link" onClick={()=>writeValue(sessionKey,"")}><LogOut size={17} aria-hidden="true" /> Sign out</button></div></header>
    <div className="portal-layout"><aside className="portal-sidebar">
      <nav aria-label="Parent portal navigation">{tabs.map(({id,label,icon:Icon})=><button key={id} type="button" aria-current={id===tab?"page":undefined} onClick={()=>setTab(id)}><Icon size={19} aria-hidden="true" /> {label}</button>)}</nav>
      <div className="portal-sidefoot"><a href={school.officialPortal} target="_blank" rel="noreferrer">Current school portal <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/">Back to school website <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
    </aside><main className="portal-main" id="portal-main" ref={main} tabIndex={-1}>
      <div className="portal-demo-line"><ShieldCheck size={17} aria-hidden="true" /> Sample account · Payments are simulated</div>
      <div className="portal-tab-content" key={tab}>
      {tab==="overview" && <>
        <div className="portal-welcome"><div><p className="eyebrow">Parent overview</p><h1>Welcome, <em>{learner.guardian}.</em></h1><p>Here’s your family’s school account at a glance.</p></div><span className="term-label"><CalendarDays size={17} aria-hidden="true" /> {term}</span></div>
        <div className="portal-stats">
          <article className="stat student-stat"><span className="stat-icon"><GraduationCap size={21} aria-hidden="true" /></span><div><p>Learner</p><h2>{learner.name}</h2><small>{learner.className} · {learner.id}</small></div></article>
          <article className="stat"><span className="stat-icon"><Wallet size={21} aria-hidden="true" /></span><div><p>Outstanding balance</p><h2>{amount(outstanding)}</h2><small>{outstanding?"Fees pending":"No outstanding invoices"}</small></div></article>
          <article className="stat"><span className="stat-icon"><ReceiptText size={21} aria-hidden="true" /></span><div><p>Receipts</p><h2>{payments.length}</h2><small>Available as PDFs</small></div></article>
        </div>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Fee overview</h2><p>Review the term’s invoices and track payments.</p></div><button type="button" className="text-link" onClick={()=>setTab("fees")}>Fees &amp; receipts <ArrowRight size={16} aria-hidden="true" /></button></div><Invoices payments={payments} openCheckout={setCheckout}/></section>
      </>}
      {tab==="fees" && <>
        <div className="portal-welcome"><div><p className="eyebrow">Finance</p><h1>Fees <em>&amp; receipts.</em></h1><p>Review invoices, make a payment and download receipts.</p></div></div>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Invoices</h2><p>{term}</p></div><span className="term-label">Balance {amount(outstanding)}</span></div><Invoices payments={payments} openCheckout={setCheckout}/></section>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Payment history</h2><p>Simulated transactions in this browser.</p></div>{payments.length>0&&<button type="button" className="text-link" onClick={()=>writeValue(paymentsKey,"")}><Ellipsis size={17} aria-hidden="true" /> Reset sample history</button>}</div>
          {payments.length ? <div className="invoice-list">{payments.map(p=><div className="invoice-row history-row" key={p.reference}><span className="invoice-icon"><CheckCircle2 size={20} aria-hidden="true" /></span><div className="invoice-title"><strong>{invoices.find(i=>i.id===p.invoiceId)?.name}</strong><small>{p.reference} · {paymentDate(p.at)} · {p.method}</small></div><ReceiptButton payment={p}/></div>)}</div>:<p className="empty-history">A receipt appears here after a simulated payment.</p>}</section>
      </>}
      {tab==="notices" && <>
        <div className="portal-welcome"><div><p className="eyebrow">School communication</p><h1>Parent <em>notices.</em></h1><p>Updates and reminders for families.</p></div></div>
        <section className="notice-list" aria-label="Sample notices">{notices.map(({title,body,icon:Icon})=><article className="portal-card notice-card" key={title}><span className="stat-icon"><Icon size={20} aria-hidden="true"/></span><div><h2>{title}</h2><p>{body}</p></div></article>)}</section>
      </>}
      </div>
    </main></div>
    {checkout&&<Checkout invoice={checkout} onClose={()=>setCheckout(null)}/>}
  </div>;
}

export function PortalExperience() {
  const session=useSyncExternalStore(subscribe,readSession,serverSnapshot);
  return session==="signed-in" ? <Dashboard /> : <Login />;
}
