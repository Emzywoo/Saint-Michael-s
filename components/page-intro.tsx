import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageIntro({label, title, description}: {label:string; title:ReactNode; description:string}) {
  return <section className="page-intro"><div className="container">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} aria-hidden="true" /><span aria-current="page">{label}</span></nav>
    <p className="eyebrow">{label}</p><h1>{title}</h1><p className="intro-text">{description}</p>
  </div></section>;
}
