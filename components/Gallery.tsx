"use client";
import { useCallback, useEffect, useState } from "react";

type Photo = { id: number; src: string };

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, step]);

  return (
    <>
      <div className="gallery-grid">
        {photos.map((p, i) => (
          <button key={p.id} className="gallery-item" onClick={() => setOpen(i)} aria-label={`Foto ${i + 1} van ${photos.length} vergroten`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Foto ${open + 1} van ${photos.length}`} onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photos[open].src} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" onClick={close} aria-label="Sluiten">✕</button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Vorige foto">‹</button>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Volgende foto">›</button>
          <span className="lb-count">{open + 1} / {photos.length}</span>
        </div>
      )}
    </>
  );
}
