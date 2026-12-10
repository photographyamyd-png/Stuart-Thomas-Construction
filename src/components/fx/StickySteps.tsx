"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Step = { title: string; body: string; image: string; alt: string; label?: string };

/**
 * Layered sequence: a full-screen photo stays pinned behind, washed in colour,
 * with a giant outlined step number, while glass step panels scroll over it.
 */
export function StickySteps({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="fx-steps">
      <div className="fx-steps__media" aria-hidden>
        {steps.map((s, i) => (
          <Image key={s.title} src={s.image} alt="" fill sizes="100vw" className={i === active ? "is-active" : undefined} />
        ))}
        <span className="fx-steps__wash" />
        <span className="fx-steps__big">{String(active + 1).padStart(2, "0")}</span>
        <span className="fx-steps__count">
          {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="fx-steps__list">
        <span className="fx-steps__line" data-fx="draw" aria-hidden />
        {steps.map((s, i) => (
          <li key={s.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === active ? "is-active" : undefined}>
            <span className="fx-steps__num">{String(i + 1).padStart(2, "0")}</span>
            {s.label ? <span className="fx-label">{s.label}</span> : null}
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <span className="fx-steps__mthumb">
              <Image src={s.image} alt={s.alt} fill sizes="100vw" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
