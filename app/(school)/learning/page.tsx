import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Baby, BookOpen, Shapes, Sprout } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { programmes, school } from "@/lib/school";

export const metadata:Metadata = { title: "Learning Stages" };
const icons = [Baby, Shapes, Sprout, BookOpen];

export default function Learning() {
  return <>
    <PageIntro label="Learning Stages" title={<>Room to <em>grow.</em></>} description="From early care and play to more structured learning, explore the four stages currently listed by St. Michael’s." />
    <section className="section section--compact"><div className="container learning-layout">
      <nav className="learning-menu" aria-label="Jump to a learning stage"><p className="eyebrow">Learning stages</p>{programmes.map(p=><a href={'#'+p.id} key={p.id}>{p.name}<ArrowRight size={15} aria-hidden="true" /></a>)}</nav>
      <div>{programmes.map((p,i)=>{const Icon=icons[i];return <article id={p.id} className="learning-card" key={p.id}>
        <span className={'programme-icon theme-'+p.theme}><Icon size={25} aria-hidden="true" /></span>
        <div><p className="eyebrow">{p.label}</p><h2>{p.name}</h2><p>{p.detail}</p>
        <p className="question-heading">Ask on your school visit</p><ul>{p.questions.map(q=><li key={q}>{q}</li>)}</ul>
        <Link className="text-link" href={'/admissions?programme='+p.id}>Ask about {p.name} <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </article>;})}
      <aside className="note-box"><h2>Secondary school</h2><p>The school’s published information describes a secondary section as planned. Contact the office for an update before making an application for that level.</p></aside>
      <p className="source-note"><a href={school.website + "our-schools/"} target="_blank" rel="noreferrer">Published learning stages <ArrowRight size={14} aria-hidden="true" /></a></p></div>
    </div></section>
  </>;
}
