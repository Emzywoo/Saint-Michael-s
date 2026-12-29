"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, Check, Clipboard, Phone } from "lucide-react";
import { programmes, school } from "@/lib/school";

const topics = ["Availability and entry requirements", "Visit dates and office hours", "Fees and payment instructions"] as const;

export function VisitPlanner({initialProgramme}: {initialProgramme: string}) {
  const [programme, setProgramme] = useState(initialProgramme);
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [draft, setDraft] = useState("");
  const [copy, setCopy] = useState<"idle" | "copied" | "manual">("idle");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = programmes.find(p=>p.id===programme);
    if (!selected) return;
    setDraft("Hello, I’m interested in " + selected.name + " at St. Michael’s School in Okpanam. Could you please confirm " + topic.toLowerCase() + "? Thank you.");
    setCopy("idle");
  }

  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setCopy("copied"); }
    catch { setCopy("manual"); }
  }

  return <section className="visit-planner" aria-labelledby="planner-title">
    <div className="panel-heading"><CalendarDays aria-hidden="true" /><div><h2 id="planner-title">Prepare your enquiry</h2><p>Choose what you want to ask the school office.</p></div></div>
    <form className="form-stack" onSubmit={prepare}>
      <label>Learning stage<select required value={programme} onChange={event=>{setProgramme(event.target.value);setDraft("");}}><option value="">Choose a stage</option>{programmes.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
      <label>Enquiry topic<select value={topic} onChange={event=>{setTopic(event.target.value as (typeof topics)[number]);setDraft("");}}>{topics.map(t=><option key={t}>{t}</option>)}</select></label>
      <button className="button button--ink" type="submit">Prepare enquiry</button>
    </form>
    {draft && <div className="planner-result"><label>Enquiry draft<textarea rows={4} readOnly value={draft} onFocus={event=>{if(copy==="manual")event.target.select();}} /></label><div className="actions"><button className="button button--outline" onClick={copyDraft} type="button">{copy==="copied"?<Check size={16} />:<Clipboard size={16} />}{copy==="copied"?"Copied":"Copy draft"}</button><a className="text-link" href={school.phones[0].href}><Phone size={16} aria-hidden="true" /> Call the office</a></div>
      <p aria-live="polite" className="source-note">{copy==="manual"?"Select and copy the draft above.":"The draft stays in your browser until you share it."}</p></div>}
  </section>;
}
