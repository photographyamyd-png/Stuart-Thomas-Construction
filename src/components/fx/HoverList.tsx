"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type Item = { href: string; title: string; note?: string; image: string; alt: string };

/**
 * A list of large names. On desktop a photo follows the cursor and changes
 * with the row under it; on phones each row shows its own photo.
 */
export function HoverList({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = floatRef.current;
    if (!el) return;
    const box = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate(${e.clientX - box.left}px, ${e.clientY - box.top}px) translate(-50%, -50%)`;
  };

  return (
    <div className="fx-hlist" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <div ref={floatRef} className={`fx-hlist__float${active !== null ? " is-on" : ""}`} aria-hidden>
        {items.map((it, i) => (
          <Image key={it.href} src={it.image} alt="" fill sizes="360px" className={i === active ? "is-active" : undefined} />
        ))}
      </div>
      <ul>
        {items.map((it, i) => (
          <li key={it.href}>
            <Link href={it.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="fx-hlist__thumb">
                <Image src={it.image} alt={it.alt} fill sizes="(max-width: 899px) 30vw, 1px" />
              </span>
              <span className="fx-hlist__title">{it.title}</span>
              {it.note ? <span className="fx-hlist__note">{it.note}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
