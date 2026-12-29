import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Church, HeartHandshake, Scale } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { leadership, members, school } from "@/lib/school";

export const metadata:Metadata = { title: "Our School" };

export default function About() {
  return <>
    <PageIntro label="Our School" title={<>Learning with <em>purpose.</em></>} description={school.name + " is a Catholic mission school in Okpanam, Delta State, owned by the Catholic Diocese of Issele-Uku."} />
    <section className="section"><div className="container story-grid about-story">
      <figure className="story-photo"><Image src="/images/school-courtyard.webp" alt="The courtyard and classroom blocks of St. Michael’s School" fill sizes="(max-width: 850px) 100vw, 49vw" /><figcaption>St. Michael’s school courtyard</figcaption></figure>
      <div className="story-copy"><p className="eyebrow"><span /> Catholic mission school</p><h2>Faith, knowledge <em>and character.</em></h2>
        <p>The school provides care and education from crèche through the primary years. It welcomes children from different religious backgrounds while drawing its approach to school life from Catholic teaching.</p>
        <p>The school describes its teaching team as qualified and committed to recognising each pupil’s strengths. Teachers work with families to build confidence, academic skills, creativity and teamwork.</p>
        <div className="story-quote"><Church size={23} aria-hidden="true" /><p>“Teach me goodness, discipline and knowledge.”<small>School motto · Psalm 119:66, English rendering</small></p></div>
      </div>
    </div></section>
    <section className="section section--tint"><div className="container">
      <div className="section-heading"><div><p className="eyebrow"><span /> What guides us</p><h2>How the school <em>helps children grow.</em></h2></div></div>
      <div className="info-grid">
        <article className="info-card"><BookOpen aria-hidden="true" /><h3>Vision</h3><p>Children equipped with the knowledge, discipline and strength of character to face new stages of life with confidence.</p></article>
        <article className="info-card"><HeartHandshake aria-hidden="true" /><h3>Mission</h3><p>Recognise what makes each child unique and work with families to develop strong academic foundations, self-esteem, creativity and teamwork.</p></article>
        <article className="info-card"><Scale aria-hidden="true" /><h3>Values</h3><p>Truth, justice, honesty and reverence for God guide the school’s emphasis on faith, moral growth and personal discipline.</p></article>
      </div>
      <div className="note-box school-priorities">
        <h3>What that means for pupils</h3>
        <ul>
          <li>Developing children’s talents early so they can build on them as they grow.</li>
          <li>Giving faith, moral development and personal discipline a place alongside academic learning.</li>
          <li>Working with teachers, parents and guardians to support a good environment for study.</li>
        </ul>
      </div>
    </div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div><p className="eyebrow"><span /> School leadership</p><h2>Parish Education <em>Commission.</em></h2></div></div>
      <p className="school-governance">The Catholic Diocese of Issele-Uku owns the school, and its Diocesan Education Board sets the policies that guide it. The school also publishes the names and roles of its Education Commission.</p>
      <div className="leadership-grid">{leadership.map(([name, role])=><article className="leader" key={name}><span>{role}</span><h3>{name}</h3></article>)}</div>
      <details className="disclosure"><summary>Other published commission members</summary><ul className="member-list">{members.map(name=><li key={name}>{name}</li>)}</ul></details>
      <p className="source-note">School values, governance and commission roles as published by St. Michael’s. <a href={school.website + "about-us/"} target="_blank" rel="noreferrer">School profile <ArrowUpRight size={14} aria-hidden="true" /></a></p>
    </div></section>
    <section className="closing"><div className="container closing-inner"><div><p className="eyebrow"><span /> Learning stages</p><h2>Find the <em>right start.</em></h2></div><Link className="button button--gold" href="/learning">Explore the programmes <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </>;
}
