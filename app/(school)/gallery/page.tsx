import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Images, School } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { school } from "@/lib/school";

export const metadata: Metadata = {
  title: "School Gallery",
  description: "See campus, courtyard and pupil photographs published by St. Michael’s School in Okpanam.",
};

export default function Gallery() {
  return <>
    <PageIntro
      label="Gallery"
      title={<>A look around <em>St. Michael’s.</em></>}
      description="See the school buildings, courtyard and pupil photographs in the official St. Michael’s gallery."
    />
    <section className="section" aria-labelledby="campus-photos">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Okpanam, Delta State</p><h2 id="campus-photos">The campus <em>in photographs.</em></h2></div>
        </div>
        <div className="info-grid gallery-grid">
          {school.campusPhotos.map(({ title, description, url }) => (
            <a className="info-card gallery-card" key={url} href={url} target="_blank" rel="noreferrer">
              <span className="gallery-icon"><School size={26} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="gallery-action">Open original photo <ArrowUpRight size={17} aria-hidden="true" /></span>
            </a>
          ))}
          <a className="info-card gallery-card gallery-card--collection" href={school.gallery} target="_blank" rel="noreferrer">
            <span className="gallery-icon"><Images size={26} aria-hidden="true" /></span>
            <h3>School photo gallery</h3>
            <p>Browse all six pictures published by the school, including photographs of pupils.</p>
            <span className="gallery-action">Open official gallery <ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
        </div>
        <p className="source-note gallery-credit">Photographs open on the school’s website.</p>
      </div>
    </section>
    <section className="closing"><div className="container closing-inner">
      <div><h2>See the school <em>in person.</em></h2><p>Call the school office to arrange a visit.</p></div>
      <Link className="button button--gold" href="/contact">Contact the school <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div></section>
  </>;
}
