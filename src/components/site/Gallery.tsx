"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { portfolio, portfolioFilters, type PortfolioCategory } from "@/data/rebuild";

export function Gallery() {
  const [filter, setFilter] = useState<"all" | PortfolioCategory>("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(
    () => (filter === "all" ? portfolio : portfolio.filter((p) => p.category === filter)),
    [filter],
  );

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      <div className="sx-filters" role="group" aria-label="Filter projects">
        {portfolioFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="sx-filter"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="sx-gallery">
        {items.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setOpen(i)} aria-label={`View larger: ${p.title}`}>
            <Image src={p.src} alt={p.title} width={1200} height={p.tall ? 1500 : 800} sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw" style={{ objectFit: "cover", aspectRatio: p.tall ? "4 / 5" : "3 / 2" }} />
          </button>
        ))}
      </div>
      {current ? (
        <div className="sx-lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpen(null)}>
          <button type="button" className="sx-lightbox__close" aria-label="Close" onClick={() => setOpen(null)}>
            <X size={22} />
          </button>
          <button type="button" className="sx-lightbox__nav sx-lightbox__nav--prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}>
            <ChevronLeft size={24} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.title} width={1600} height={1100} sizes="100vw" style={{ objectFit: "contain", height: "auto" }} />
            <figcaption>{current.title}</figcaption>
          </figure>
          <button type="button" className="sx-lightbox__nav sx-lightbox__nav--next" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}>
            <ChevronRight size={24} />
          </button>
        </div>
      ) : null}
    </>
  );
}
