"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectScreenshot } from "../../../data/portfolio";

type ScreenshotCarouselProps = {
  screenshots: ProjectScreenshot[];
  labelledBy: string;
};

export default function ScreenshotCarousel({ screenshots, labelledBy }: ScreenshotCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      track.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollByItem = (direction: 1 | -1) => {
    const track = trackRef.current;
    const item = track?.querySelector("li");
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * (item.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "auto" : "smooth"
    });
  };

  const hasOverflow = canPrev || canNext;

  return (
    <div className="screenshot-carousel">
      <ul
        ref={trackRef}
        className="screenshot-track"
        aria-labelledby={labelledBy}
        tabIndex={hasOverflow ? 0 : -1}
      >
        {screenshots.map((shot) => (
          <li key={shot.src} className="screenshot-item">
            <figure>
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 640px) 70vw, 276px"
                className="screenshot-image"
              />
              <figcaption className="screenshot-caption">{shot.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {hasOverflow ? (
        <div className="screenshot-controls">
          <button
            type="button"
            className="screenshot-button"
            onClick={() => scrollByItem(-1)}
            disabled={!canPrev}
            aria-label="이전 화면"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="screenshot-button"
            onClick={() => scrollByItem(1)}
            disabled={!canNext}
            aria-label="다음 화면"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
