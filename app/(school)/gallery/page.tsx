import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PhotoGallery } from "@/components/photo-gallery";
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
        <PhotoGallery />
        <p className="source-note gallery-credit">Photos published by St. Michael’s School. <a href={school.gallery} target="_blank" rel="noreferrer">View the official gallery <ArrowUpRight size={15} aria-hidden="true" /></a></p>
      </div>
    </section>
    <section className="closing"><div className="container closing-inner">
      <div><h2>See the school <em>in person.</em></h2><p>Call the school office to arrange a visit.</p></div>
      <Link className="button button--gold" href="/contact">Contact the school <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div></section>
  </>;
}
