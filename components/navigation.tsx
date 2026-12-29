"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["/", "Home"], ["/about", "Our School"], ["/learning", "Learning"], ["/admissions", "Admissions"], ["/gallery", "Gallery"], ["/contact", "Contact"]] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return <>
    <button className="mobile-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
      {links.map(([url, title]) => <Link key={url} href={url} aria-current={path === url ? "page" : undefined} onClick={() => setOpen(false)}>{title}</Link>)}
      <Link className="button button--ink nav-portal" href="/portal" onClick={() => setOpen(false)}>Parent portal <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </nav>
  </>;
}
