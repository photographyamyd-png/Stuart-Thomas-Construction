import Image from "next/image";
import type { ReactNode } from "react";
import { Faq } from "./Faq";

type Img = { src: string; alt: string };

/**
 * Layered composition: a large photo with a solid panel overlapping it,
 * an offset brass frame behind the photo, and an optional inset photo
 * breaking the opposite corner.
 */
export function Overlap({
  image,
  inset,
  side = "left",
  tone = "paper",
  caption,
  children,
}: {
  image: Img;
  inset?: Img;
  side?: "left" | "right";
  tone?: "paper" | "forest" | "ink";
  caption?: string;
  children: ReactNode;
}) {
  return (
    <div className={`sx-overlap sx-overlap--${side}`}>
      <figure className="sx-overlap__fig">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 960px) 66vw, 100vw" />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
      {inset ? (
        <figure className="sx-overlap__inset">
          <Image src={inset.src} alt={inset.alt} fill sizes="(min-width: 960px) 22vw, 40vw" />
        </figure>
      ) : null}
      <div className={`sx-overlap__panel sx-panel--${tone}${tone !== "paper" ? " sx-on-dark" : ""}`}>{children}</div>
    </div>
  );
}

/** Items set as a two-column ledger with serif titles: replaces icon lists. */
export function Ledger({ items, cols = 2 }: { items: readonly { title: string; body?: string }[]; cols?: 1 | 2 | 3 }) {
  return (
    <ul className={`sx-ledger sx-ledger--${cols}`}>
      {items.map((it) => (
        <li key={it.title}>
          <h3>{it.title}</h3>
          {it.body ? <p>{it.body}</p> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * Full-bleed photo band with a heading panel and a grid of translucent cells
 * laid over the photo.
 */
export function PhotoBoard({
  image,
  title,
  lede,
  items,
}: {
  image: Img;
  title: ReactNode;
  lede?: ReactNode;
  items: readonly { title: string; body: string }[];
}) {
  return (
    <section className="sx-board sx-on-dark">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" className="sx-board__img" />
      <div className="sx-board__shade" aria-hidden />
      <div className="sx-wrap sx-board__inner">
        <div className="sx-board__head">
          <h2 className="sx-h2">{title}</h2>
          {lede ? <p className="sx-lede">{lede}</p> : null}
        </div>
        <ul className="sx-board__grid">
          {items.map((it) => (
            <li key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** FAQ beside a tall photo that carries the heading. */
export function FaqSplit({
  image,
  title,
  items,
  tone = "paper",
  id,
}: {
  image: Img;
  title: ReactNode;
  items: readonly { q: string; a: string }[];
  tone?: "paper" | "mist";
  id?: string;
}) {
  return (
    <section id={id} className={`sx-section${tone === "mist" ? " sx-section--mist" : ""}`}>
      <div className="sx-wrap sx-faqsplit">
        <figure className="sx-faqsplit__fig sx-on-dark">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 960px) 40vw, 100vw" />
          <figcaption>
            <h2 className="sx-h2">{title}</h2>
          </figcaption>
        </figure>
        <Faq items={items} />
      </div>
    </section>
  );
}

/** Three photos layered at different scales and offsets. */
export function Collage({ images, note }: { images: readonly [Img, Img, Img]; note?: ReactNode }) {
  return (
    <div className="sx-collage">
      <figure className="sx-collage__a">
        <Image src={images[0].src} alt={images[0].alt} fill sizes="(min-width: 900px) 62vw, 100vw" />
      </figure>
      <figure className="sx-collage__b">
        <Image src={images[1].src} alt={images[1].alt} fill sizes="(min-width: 900px) 34vw, 60vw" />
      </figure>
      <figure className="sx-collage__c">
        <Image src={images[2].src} alt={images[2].alt} fill sizes="(min-width: 900px) 26vw, 50vw" />
      </figure>
      {note ? <div className="sx-collage__note">{note}</div> : null}
    </div>
  );
}
