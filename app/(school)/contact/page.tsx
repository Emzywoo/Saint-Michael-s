import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { school } from "@/lib/school";

export const metadata:Metadata = { title: "Contact" };

export default function Contact() {
  return <>
    <PageIntro label="Contact" title={<>Come and <em>say hello.</em></>} description="Ask about a school visit, class placement or the current admissions process. The numbers below are published by the school." />
    <section className="section"><div className="container contact-grid">
      <article className="info-card"><Phone aria-hidden="true" /><h2>Call the office</h2><p>Speak to the school about opening hours, vacancies and any documents to bring.</p><div className="contact-phones">{school.phones.map(p=><a href={p.href} key={p.label} className="text-link">{p.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div></article>
      <article className="info-card"><MapPin aria-hidden="true" /><h2>Find St. Michael’s</h2><p>{school.name}<br />{school.place}</p><a href={school.map} className="button button--ink" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a></article>
      <article className="info-card"><ShieldCheck aria-hidden="true" /><h2>Parent access</h2><p>For existing school records or account help, use the school’s current portal or call the office.</p><a href={school.officialPortal} className="text-link" target="_blank" rel="noreferrer">Current school portal <ArrowUpRight size={15} aria-hidden="true" /></a><Link href="/portal" className="text-link">Try the proposed portal <ArrowUpRight size={15} aria-hidden="true" /></Link></article>
    </div></section>
  </>;
}
