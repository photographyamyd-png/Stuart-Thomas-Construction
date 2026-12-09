"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { services } from "@/data/services";
import { serviceCover, serviceDisplayName, servicePitch } from "@/data/rebuild";

/**
 * Editorial service index: one large photo beside a list of services set in
 * the display serif. Hovering or focusing a service swaps the photo.
 * On phones each service shows its own full-width photo instead.
 */
export function ServiceCards({ title, lede }: { title?: ReactNode; lede?: ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className="sx-index">
      {title ? (
        <div className="sx-index__mhead">
          <h2 className="sx-h2">{title}</h2>
          {lede ? <p className="sx-lede">{lede}</p> : null}
        </div>
      ) : null}
      <div className="sx-index__media sx-on-dark">
        {services.map((s, i) => (
          <Image
            key={s.slug}
            src={serviceCover[s.slug].src}
            alt=""
            fill
            sizes="(min-width: 1000px) 50vw, 1px"
            className={i === active ? "is-active" : undefined}
          />
        ))}
        {title ? (
          <div className="sx-index__overlay" aria-hidden>
            <p className="sx-h2">{title}</p>
            {lede ? <p className="sx-lede">{lede}</p> : null}
          </div>
        ) : null}
      </div>
      <ul className="sx-index__list">
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="sx-index__row"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="sx-index__thumb">
                <Image src={serviceCover[s.slug].src} alt={serviceCover[s.slug].alt} fill sizes="(max-width: 999px) 100vw, 1px" />
              </span>
              <span className="sx-index__name">{serviceDisplayName[s.slug]}</span>
              <span className="sx-index__pitch">{servicePitch[s.slug]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
