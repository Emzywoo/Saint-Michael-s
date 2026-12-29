"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import { schoolPhotos } from "@/lib/school";

export function PhotoGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const photo = schoolPhotos[index];

  function changePhoto(step: number) {
    setIndex(current => (current + step + schoolPhotos.length) % schoolPhotos.length);
  }

  return <>
    <div className="school-photo-grid">
      {schoolPhotos.map((item, position) => (
        <button className="school-photo-card" type="button" key={item.file} onClick={event => {
          opener.current = event.currentTarget;
          setIndex(position);
          dialog.current?.showModal();
        }}>
          <span className="school-photo-frame">
            <Image src={`/images/${item.file}.webp`} alt={item.alt} fill sizes="(max-width: 520px) 92vw, (max-width: 860px) 45vw, 29vw" />
          </span>
          <span className="school-photo-label">{item.title}<Maximize2 size={17} aria-hidden="true" /></span>
        </button>
      ))}
    </div>
    <dialog
      className="photo-dialog"
      ref={dialog}
      aria-label="School photographs"
      onClose={() => opener.current?.focus()}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          changePhoto(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <button className="dialog-close" type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
      <div className="photo-dialog-frame">
        <Image src={`/images/${photo.file}.webp`} alt={photo.alt} fill sizes="(max-width: 900px) 92vw, 55rem" />
      </div>
      <div className="photo-dialog-bar">
        <button className="button button--outline button--small" type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
        <p aria-live="polite" aria-atomic="true"><strong>{photo.title}</strong><small>{index + 1} / {schoolPhotos.length}</small></p>
        <button className="button button--outline button--small" type="button" aria-label="Next photo" onClick={() => changePhoto(1)}><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </dialog>
  </>;
}
