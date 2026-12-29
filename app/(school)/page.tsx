import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Baby, BookOpen, Church, GraduationCap, HeartHandshake, MapPin, Shapes, Sprout } from "lucide-react";
import { ScrollReveals } from "@/components/scroll-reveals";
import { programmes } from "@/lib/school";

const icons = [Baby, Shapes, Sprout, BookOpen];

export default function Home() {
  return <>
    <ScrollReveals />
    <section className="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span /> Faith-based education in Okpanam</p>
          <h1><span className="hero-line"><span>A bright start.</span></span>{" "}<span className="hero-line"><em>A strong foundation.</em></span></h1>
          <p className="hero-intro">From crèche to primary school, St. Michael’s brings learning, faith and character together.</p>
          <div className="actions"><Link href="/admissions" className="button button--gold">Explore admissions <ArrowUpRight size={19} aria-hidden="true" /></Link><a className="text-link hero-link" href="#learning">Discover our school <ArrowDown size={16} aria-hidden="true" /></a></div>
        </div>
        <figure className="hero-image">
          <Image src="/images/campus.webp" alt="Illustration of children walking through a Nigerian school courtyard" fill sizes="(max-width: 860px) 100vw, 55vw" preload />
          <figcaption>Illustrative school photography</figcaption>
        </figure>
      </div>
    </section>
    <section className="identity-bar" aria-label="School at a glance"><div className="container identity-grid">
      <div><Church size={23} aria-hidden="true" /><span><strong>Catholic faith</strong><small>Diocese of Issele-Uku</small></span></div>
      <div><GraduationCap size={25} aria-hidden="true" /><span><strong>Early years to Primary</strong><small>Four learning stages</small></span></div>
      <div><MapPin size={22} aria-hidden="true" /><span><strong>Okpanam</strong><small>Delta State, Nigeria</small></span></div>
    </div></section>
    <section className="section programmes" id="learning"><div className="container">
      <div className="section-heading" data-reveal="text"><div><p className="eyebrow"><span /> Learning at St. Michael’s</p><h2>Growing at <em>every stage.</em></h2></div><Link className="text-link" href="/learning">See all learning stages <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      <div className="programme-grid" data-reveal="cards">{programmes.map((p,i)=>{const Icon=icons[i];return <Link key={p.id} href={'/learning#'+p.id} className="programme-card">
        <span className={'programme-icon theme-'+p.theme}><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
        <h3>{p.name}</h3><p>{p.blurb}</p><span className="programme-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </Link>;})}</div>
    </div></section>
    <section className="school-story"><div className="container story-grid">
      <figure className="story-photo" data-reveal="photo"><Image src="/images/classroom.webp" alt="Illustration of a teacher guiding a small group of primary pupils" fill sizes="(max-width: 850px) 100vw, 50vw" /><figcaption>Illustrative classroom photography</figcaption></figure>
      <div className="story-copy" data-reveal="text"><p className="eyebrow"><span /> Our school</p><h2>Character grows <em>alongside learning.</em></h2>
        <p>Owned by the Catholic Diocese of Issele-Uku, St. Michael’s partners with families to help each child grow in knowledge, confidence and faith. Children from different religious backgrounds are welcome.</p>
        <div className="story-quote"><HeartHandshake size={23} aria-hidden="true" /><p>“Teach me goodness, discipline and knowledge.”<small>School motto · Psalm 119:66</small></p></div>
        <div className="actions"><Link className="button button--ink" href="/about">Get to know St. Michael’s <ArrowUpRight size={17} aria-hidden="true" /></Link><Link className="text-link" href="/gallery">See school photos <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </div>
    </div></section>
    <section className="closing"><div className="container closing-inner" data-reveal="text"><div><p className="eyebrow"><span /> Admissions</p><h2>Come and <em>see us.</em></h2><p>Speak with the school office about availability, entry requirements and a visit.</p></div><Link className="button button--gold" href="/admissions">Plan a school visit <ArrowRight size={19} aria-hidden="true" /></Link></div></section>
  </>;
}
