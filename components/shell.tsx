import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { school } from "@/lib/school";
import { Brand } from "./brand";
import { Navigation } from "./navigation";

export function Header() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="utility"><div className="container utility-inner">
      <span><MapPin size={13} aria-hidden="true" /> Okpanam, Delta State</span>
      <a href={school.phones[0].href}><Phone size={13} aria-hidden="true" /> {school.phones[0].label}</a>
    </div></div>
    <header className="site-header"><div className="container header-inner"><Brand /><Navigation /></div></header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div><Brand dark /><p>{school.name}<br />{school.diocese}</p></div>
      <div><h2>Explore</h2><Link href="/about">Our school</Link><Link href="/learning">Learning stages</Link><Link href="/admissions">Admissions</Link><Link href="/gallery">School gallery</Link></div>
      <div><h2>Contact</h2><Link href="/contact">School office</Link><a href={school.phones[0].href}>{school.phones[0].label}</a><a href={school.map} target="_blank" rel="noreferrer">Directions <ArrowUpRight size={13} aria-hidden="true" /></a></div>
      <div><h2>Parents</h2><Link href="/portal">Sign in to the school portal</Link><a href={school.officialPortal} target="_blank" rel="noreferrer">Current school portal <ArrowUpRight size={13} aria-hidden="true" /></a></div>
    </div>
    <div className="footer-bottom"><p>Independent website proposal by GLN Enterprise.</p><a href={school.website}>School information source <ArrowUpRight size={13} aria-hidden="true" /></a></div>
  </div></footer>;
}
