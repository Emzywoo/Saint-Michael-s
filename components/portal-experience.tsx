"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays, CheckCircle2, CircleHelp, CreditCard, Download, Ellipsis, GraduationCap, Landmark, LayoutDashboard, LogOut, ReceiptText, ShieldCheck, Wallet, X } from "lucide-react";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { amount, credentials, downloadReceipt, invoices, learner, parsePayments, paymentDate, paymentsKey, readValue, sessionKey, subscribe, term, writeValue, type Invoice, type Payment, type PaymentMethod } from "@/lib/demo-portal";
import { school } from "@/lib/school";
import { Brand } from "./brand";

const serverSnapshot = () => "";
const readSession = () => readValue(sessionKey);
const readPayments = () => readValue(paymentsKey);

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "fees", label: "Fees & receipts", icon: Wallet },
  { id: "notices", label: "Notices", icon: Bell },
] as const;
type Tab = typeof tabs[number]["id"];

function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().toLowerCase() !== credentials.email || password !== credentials.password) {
      setError("Use the sample email and password shown below."); return;
    }
    writeValue(sessionKey,"signed-in");
  }

  return <div className="login-layout">
    <section className="login-story">
      <Image src="/images/campus.webp" alt="" fill sizes="(max-width: 900px) 100vw, 52vw" />
      <div><p className="eyebrow"><span /> St. Michael’s · Okpanam</p><h1>Closer to their <em>school day.</em></h1><p>A place for families to see school notices, fee balances and receipts.</p><small>Illustrative photography · Independent website proposal</small></div>
    </section>
    <section className="login-panel">
      <Link className="back-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> School website</Link>
      <div className="login-content"><p className="eyebrow">Parent portal demo</p><h2>Welcome back.</h2><p>Use the sample account to explore a parent dashboard and practise a fee payment.</p>
        <form className="form-stack login-form" onSubmit={signIn}>
          <label>Demo email<input type="email" value={email} onChange={e=>{setEmail(e.target.value);setError("");}} placeholder={credentials.email} autoComplete="off" required /></label>
          <label>Demo password<input type="password" value={password} onChange={e=>{setPassword(e.target.value);setError("");}} placeholder="Enter the sample password" autoComplete="off" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--ink" type="submit">Sign in to demo <ArrowRight size={18} aria-hidden="true" /></button>
        </form>
        <div className="demo-login-card"><div><ShieldCheck size={19} aria-hidden="true" /><strong>Sample credentials</strong></div><p><code>{credentials.email}</code><br/><code>{credentials.password}</code></p><button type="button" className="text-link" onClick={()=>{setEmail(credentials.email);setPassword(credentials.password);setError("");}}>Fill sample credentials <ArrowRight size={16} aria-hidden="true" /></button></div>
        <p className="source-note">For real accounts, use the <a href={school.officialPortal} target="_blank" rel="noreferrer">current school portal <ArrowUpRight size={13} aria-hidden="true" /></a>.</p>
      </div>
    </section>
  </div>;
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

function Checkout({invoice,onClose}: {invoice: Invoice; onClose:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [method,setMethod]=useState<PaymentMethod>("Card");
  const [receipt,setReceipt]=useState<Payment|null>(null);
  function showDialog(node: HTMLDialogElement | null) {
    if(node && !node.open) node.showModal();
  }
  function close() {
    dialog.current?.close();
    onClose();
  }
  function pay(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const existing=parsePayments(readPayments());
    const found=existing.find(p=>p.invoiceId===invoice.id);
    if(found){setReceipt(found);return;}
    const payment:Payment={invoiceId:invoice.id,method,at:new Date().toISOString(),reference:"SM-DEMO-"+crypto.randomUUID().slice(0,8).toUpperCase()};
    writeValue(paymentsKey,JSON.stringify([...existing,payment]));
    setReceipt(payment);
  }
  return <dialog className="checkout-dialog" aria-labelledby="checkout-title" onCancel={event=>{event.preventDefault();close();}} ref={node=>{dialog.current=node;showDialog(node);}}>
    <button className="dialog-close" type="button" aria-label="Close checkout" onClick={close}><X size={21} aria-hidden="true" /></button>
    {receipt ? <div className="receipt-view"><span className="receipt-check"><CheckCircle2 size={32} aria-hidden="true" /></span><p className="eyebrow">Simulation complete</p><h2 id="checkout-title">Sample payment recorded</h2><p>{invoice.name} · {amount(invoice.amount)}</p><p className="receipt-ref">{receipt.reference}</p><p>The demo balance has been updated. No money was collected.</p><div className="actions"><ReceiptButton payment={receipt} /><button type="button" className="button button--ink button--small" onClick={close}>Back to portal</button></div></div> :
      <form onSubmit={pay} className="checkout-form"><p className="eyebrow">Demo checkout</p><h2 id="checkout-title">Review fee payment</h2>
        <div className="checkout-total"><span><strong>{invoice.name}</strong><small>{invoice.id} · {learner.className}</small></span><strong>{amount(invoice.amount)}</strong></div>
        <fieldset><legend>Choose a sample payment method</legend>{(["Card","Bank transfer"] as const).map(m=>{const Icon=m==="Card"?CreditCard:Landmark;return <label className="payment-method" key={m}><input type="radio" name="method" checked={method===m} onChange={()=>setMethod(m)} /><Icon size={19} aria-hidden="true" /><span>{m}<small>{m==="Card"?"Simulated card checkout":"Simulated transfer checkout"}</small></span></label>;})}</fieldset>
        <div className="demo-warning"><ShieldCheck size={17} aria-hidden="true" /><span>No card details or bank information are needed. This payment is a simulation.</span></div>
        <button type="submit" className="button button--ink">Simulate payment <ArrowRight size={17} aria-hidden="true" /></button>
      </form>}
  </dialog>;
}

function Invoices({payments,openCheckout}: {payments:Payment[];openCheckout:(invoice:Invoice)=>void}) {
  return <div className="invoice-list">{invoices.map(i=>{
    const paid=payments.find(x=>x.invoiceId===i.id);
    return <div className="invoice-row" key={i.id}>
      <span className="invoice-icon"><ReceiptText size={20} aria-hidden="true" /></span>
      <div className="invoice-title"><strong>{i.name}</strong><small>{i.id} · {i.detail}</small></div>
      <div className="invoice-amount"><strong>{amount(i.amount)}</strong><span className={paid?"pill paid":"pill due"}>{paid?"Paid in demo":"Due in demo"}</span></div>
      {paid?<ReceiptButton payment={paid}/>:<button className="button button--ink button--small" type="button" onClick={()=>openCheckout(i)}>Pay sample fee <ArrowUpRight size={15} aria-hidden="true" /></button>}
    </div>;
  })}</div>;
}

const notices=[
 {title:"School visit enquiries",body:"Ask the office about current admissions arrangements and a suitable time to visit.",icon:CalendarDays},
 {title:"Fee statements and receipts",body:"In a live system, the school would publish approved invoices. This demo shows sample fee statements and receipts.",icon:ReceiptText},
 {title:"Need help with parent access?",body:"For an existing account, contact the school office using the numbers on the public school website.",icon:CircleHelp},
] as const;

function Dashboard() {
  const [tab,setTab]=useState<Tab>("overview");
  const [checkout,setCheckout]=useState<Invoice|null>(null);
  const recorded=useSyncExternalStore(subscribe,readPayments,serverSnapshot);
  const payments=parsePayments(recorded);
  const outstanding=invoices.filter(i=>!payments.some(p=>p.invoiceId===i.id)).reduce((sum,i)=>sum+i.amount,0);

  return <div className="portal-shell">
    <header className="portal-header"><div className="portal-header-inner"><Brand /><span className="portal-header-title">Parent portal</span><span className="pill portal-demo">Sample account</span><button type="button" className="sign-out text-link" onClick={()=>writeValue(sessionKey,"")}><LogOut size={17} aria-hidden="true" /> Sign out</button></div></header>
    <div className="portal-layout"><aside className="portal-sidebar">
      <nav aria-label="Parent portal navigation">{tabs.map(({id,label,icon:Icon})=><button key={id} type="button" aria-current={id===tab?"page":undefined} onClick={()=>setTab(id)}><Icon size={19} aria-hidden="true" /> {label}</button>)}</nav>
      <div className="portal-sidefoot"><a href={school.officialPortal} target="_blank" rel="noreferrer">Current school portal <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/">Back to school website <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
    </aside><main className="portal-main" id="portal-main">
      <div className="portal-demo-line"><ShieldCheck size={17} aria-hidden="true" /> Independent proposal · Sample data and simulated payments</div>
      {tab==="overview" && <>
        <div className="portal-welcome"><div><p className="eyebrow">Parent overview</p><h1>Welcome, <em>{learner.guardian}.</em></h1><p>Here’s the sample school account for this walkthrough.</p></div><span className="term-label"><CalendarDays size={17} aria-hidden="true" /> {term}</span></div>
        <div className="portal-stats">
          <article className="stat student-stat"><span className="stat-icon"><GraduationCap size={21} aria-hidden="true" /></span><div><p>Sample learner</p><h2>{learner.name}</h2><small>{learner.className} · {learner.id}</small></div></article>
          <article className="stat"><span className="stat-icon"><Wallet size={21} aria-hidden="true" /></span><div><p>Sample balance</p><h2>{amount(outstanding)}</h2><small>{outstanding?"Available to simulate":"All sample invoices paid"}</small></div></article>
          <article className="stat"><span className="stat-icon"><ReceiptText size={21} aria-hidden="true" /></span><div><p>Sample receipts</p><h2>{payments.length}</h2><small>Available as PDFs</small></div></article>
        </div>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Fee overview</h2><p>Review the sample term’s invoices.</p></div><button type="button" className="text-link" onClick={()=>setTab("fees")}>Fees &amp; receipts <ArrowRight size={16} aria-hidden="true" /></button></div><Invoices payments={payments} openCheckout={setCheckout}/></section>
      </>}
      {tab==="fees" && <>
        <div className="portal-welcome"><div><p className="eyebrow">Finance</p><h1>Fees <em>&amp; receipts.</em></h1><p>Practise paying a sample invoice and downloading a receipt.</p></div></div>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Invoices</h2><p>{term}</p></div><span className="term-label">Balance {amount(outstanding)}</span></div><Invoices payments={payments} openCheckout={setCheckout}/></section>
        <section className="portal-card"><div className="portal-card-heading"><div><h2>Payment history</h2><p>Simulated transactions in this browser.</p></div>{payments.length>0&&<button type="button" className="text-link" onClick={()=>writeValue(paymentsKey,"")}><Ellipsis size={17} aria-hidden="true" /> Reset demo history</button>}</div>
          {payments.length ? <div className="invoice-list">{payments.map(p=><div className="invoice-row history-row" key={p.reference}><span className="invoice-icon"><CheckCircle2 size={20} aria-hidden="true" /></span><div className="invoice-title"><strong>{invoices.find(i=>i.id===p.invoiceId)?.name}</strong><small>{p.reference} · {paymentDate(p.at)} · {p.method}</small></div><ReceiptButton payment={p}/></div>)}</div>:<p className="empty-history">A receipt appears here after a simulated payment.</p>}</section>
      </>}
      {tab==="notices" && <>
        <div className="portal-welcome"><div><p className="eyebrow">School communication</p><h1>Parent <em>notices.</em></h1><p>These examples illustrate what the school could share with families.</p></div></div>
        <section className="notice-list" aria-label="Sample notices">{notices.map(({title,body,icon:Icon})=><article className="portal-card notice-card" key={title}><span className="stat-icon"><Icon size={20} aria-hidden="true"/></span><div><h2>{title}</h2><p>{body}</p></div></article>)}</section>
      </>}
    </main></div>
    {checkout&&<Checkout invoice={checkout} onClose={()=>setCheckout(null)}/>}
  </div>;
}

export function PortalExperience() {
  const session=useSyncExternalStore(subscribe,readSession,serverSnapshot);
  return session==="signed-in" ? <Dashboard /> : <Login />;
}
