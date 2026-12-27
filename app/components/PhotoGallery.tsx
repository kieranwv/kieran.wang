"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "../../lib/photos";

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const current = index === null ? null : photos[index];

  useEffect(() => {
    if (index === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIndex(null);
        event.preventDefault();
      }
      if (event.key === "ArrowRight") {
        setIndex((index + 1) % photos.length);
        event.preventDefault();
      }
      if (event.key === "ArrowLeft") {
        setIndex((index - 1 + photos.length) % photos.length);
        event.preventDefault();
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    dismissRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
      window.removeEventListener("keydown", onKey);
    };
  }, [index, photos.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (index === null || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) setIndex((index + 1) % photos.length);
    else setIndex((index - 1 + photos.length) % photos.length);
  };

  return (
    <>
      <ul className="photo-grid">
        {photos.map((photo, photoIndex) => (
          <li key={photo.slug}>
            <button
              type="button"
              className="photo-frame"
              onClick={() => setIndex(photoIndex)}
              aria-label={`View photo ${photo.slug}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt="" />
            </button>
          </li>
        ))}
      </ul>
      {current ? (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="photo-lightbox-dismiss"
            aria-label="Close photo"
            onClick={() => setIndex(null)}
            ref={dismissRef}
          />
          <button
            type="button"
            className="photo-lightbox-close"
            aria-label="Close photo"
            onClick={() => setIndex(null)}
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.src} alt="" />
        </div>
      ) : null}
    </>
  );
}
