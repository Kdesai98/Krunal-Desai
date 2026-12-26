"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Imgix from "./Imgix";

export type Photo = { filename: string; alt: string; width?: number | null; height?: number | null };

function coverSize(photo: Photo) {
  const ratio = photo.width && photo.height ? photo.width / photo.height : 1.5;
  return "max(100vw, " + Math.ceil(100 * ratio) + "vh)";
}

export default function Portfolio({ photos, hero = false }: { photos: Photo[]; hero?: boolean }) {
  const [show, setShow] = useState(false);
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const photo = photos[index] || photos[0];
  if (!photo) return null;
  const move = (n: number) => setIndex(i => (i + n + photos.length) % photos.length);
  const controls = photos.length > 1 && (
    <div className="steps">
      <span aria-live="polite">{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
      {[-1, 1].map(n => (
        <button key={n} className="glass" aria-label={n < 0 ? "Previous photograph" : "Next photograph"}
          onClick={() => move(n)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
            <path transform={n < 0 ? "rotate(180 12 12)" : undefined} d="M3 12h18m-8-8 8 8-8 8"/>
          </svg>
        </button>
      ))}
    </div>
  );
  return (
    <section aria-label={hero ? "Featured photography" : "Photographs"}
      onKeyDown={e => {
        if (!hero && !modal.current?.open) return;
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={e => {
        if (start.current === null || (!hero && !modal.current?.open)) return;
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) move(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
      {hero ? (
        <div className="wild">
          <Imgix key={photo.filename} src={photo.filename} alt={photo.alt} priority fill
            sizes={coverSize(photo)} quality={90} />
          <div className="wild-title">
            <p className="eyebrow">Wildlife photography</p>
            <h1>Krunal Desai</h1>
            <Link className="glass action" href="/gallery">Explore gallery <span>↗</span></Link>
          </div>
          {controls}
        </div>
      ) : (
        <div className="prints">
          {photos.map((item, i) => (
            <button key={i} onClick={() => { setIndex(i); setShow(true); modal.current?.showModal(); }}
              aria-label={"Enlarge " + item.alt}>
              <Imgix src={item.filename} alt={item.alt} fill sizes="(max-width: 720px) 94vw, 32vw" />
            </button>
          ))}
        </div>
      )}
      <dialog onClose={() => setShow(false)} ref={modal} aria-label="Photo viewer" className="viewer">
        { show && <div className="frame"><Imgix key={photo.filename} src={photo.filename} alt={photo.alt} fill sizes="100vw" quality={92} /></div> }
        <button className="glass close" aria-label="Close viewer" onClick={() => modal.current?.close()}>×</button>
        <div className="caption">
          <a href={"https://krunal-desai.imgix.net/" + encodeURIComponent(photo.filename)}
            target="_blank" rel="noreferrer">{photo.alt} ↗</a>
          {controls}
        </div>
      </dialog>
    </section>
  );
}
