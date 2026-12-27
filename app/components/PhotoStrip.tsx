"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "../../lib/photos";

const TILTS = ["-2deg", "2deg", "-1.5deg", "2deg"] as const;

export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const items = photos.slice(0, 4);
  const [index, setIndex] = useState<number | null>(null);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const current = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIndex(null);
        event.preventDefault();
      }
      if (event.key === "ArrowRight") {
        setIndex((index + 1) % items.length);
        event.preventDefault();
      }
      if (event.key === "ArrowLeft") {
        setIndex((index - 1 + items.length) % items.length);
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
  }, [index, items.length]);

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
    if (delta < 0) setIndex((index + 1) % items.length);
    else setIndex((index - 1 + items.length) % items.length);
  };

  if (items.length === 0) return null;

  return (
    <>
      <section
        aria-label="Photography"
        className="w-screen max-w-[960px] relative left-1/2 -translate-x-1/2 px-4 sm:px-8"
      >
        <div className="photo-strip grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 md:gap-7 py-2 sm:py-3">
          {items.map((photo, photoIndex) => (
            <button
              key={photo.slug}
              type="button"
              style={
                {
                  "--tilt": TILTS[photoIndex % TILTS.length],
                  zIndex: photoIndex + 1,
                } as React.CSSProperties
              }
              className="photo-tilt-card aspect-[9/10] w-full rounded-2xl overflow-hidden cursor-zoom-in p-0 border-0"
              onClick={() => setIndex(photoIndex)}
              aria-label={`View photo ${photo.slug}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt=""
                className="w-full h-full object-cover pointer-events-none block"
              />
            </button>
          ))}
        </div>
      </section>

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
