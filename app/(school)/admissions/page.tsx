import type { Metadata } from "next";
import { ArrowUpRight, ClipboardList, MessagesSquare, School } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { VisitPlanner } from "@/components/visit-planner";
import { programmes, school } from "@/lib/school";

export const metadata:Metadata = { title: "Admissions" };

export default async function Admissions({searchParams}: {searchParams:Promise<{programme?:string|string[]}>}) {
  const {programme} = await searchParams;
  const initial = programmes.find(p=>p.id===programme)?.id ?? "";
  return <>
    <PageIntro label="Admissions" title={<>Your child’s <em>next step.</em></>} description="Considering St. Michael’s for your child? Start with a conversation about the right learning stage and current availability." />
    <section className="section"><div className="container admissions-grid">
      <div className="admissions-steps">
        <article><MessagesSquare aria-hidden="true" /><div><h2>Contact the school</h2><p>Ask the office about the right class for your child, vacancies and the current application process. <a href={school.phones[0].href}>{school.phones[0].label}</a></p></div></article>
        <article><School aria-hidden="true" /><div><h2>Arrange a visit</h2><p>Confirm a suitable day and time. On your visit, ask about daily routines, class placement and how teachers stay in touch with parents.</p></div></article>
        <article><ClipboardList aria-hidden="true" /><div><h2>Confirm documents and fees</h2><p>Ask the office which documents your child needs and request the current fee schedule and official payment instructions directly.</p></div></article>
        <a href={school.map} target="_blank" rel="noreferrer" className="text-link">Find the school in Okpanam <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <VisitPlanner initialProgramme={initial} />
    </div></section>
    <section className="section section--tint"><div className="container faq-layout"><div><p className="eyebrow"><span /> Family questions</p><h2>Before you <em>visit.</em></h2></div><div>
      <details className="disclosure"><summary>Which learning stages are currently available?</summary><p>The school lists Crèche, Pre-Nursery, Nursery and Primary. Its published profile describes secondary school as planned.</p></details>
      <details className="disclosure"><summary>Does my family need to be Catholic?</summary><p>The school is Catholic and says it welcomes children from different religious backgrounds and beliefs.</p></details>
      <details className="disclosure"><summary>Where can I confirm the current fees?</summary><p>Call the school office to request the current fee schedule and payment instructions. The proposed parent portal uses sample invoices.</p></details>
      <details className="disclosure"><summary>Is this an online admission application?</summary><p>The enquiry tool helps you prepare questions for the office. The school will confirm how to apply and what to bring.</p></details>
    </div></div></section>
  </>;
}
