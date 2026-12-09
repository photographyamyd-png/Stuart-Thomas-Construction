import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Kicker } from "./Kicker";

export function PageHead({
  kicker,
  title,
  lede,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lede?: string;
  image: string;
  imageAlt?: string;
  crumbs: { name: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="sx-pagehead sx-on-dark">
      <div className="sx-pagehead__img">
        <Image src={image} alt={imageAlt} fill preload sizes="100vw" />
      </div>
      <div className="sx-pagehead__shade" aria-hidden />
      <div className="sx-wrap">
        <div className="sx-pagehead__inner">
          <nav aria-label="Breadcrumb">
            <ol className="sx-crumbs">
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <Kicker>{kicker}</Kicker>
          <h1 className="sx-h1">{title}</h1>
          {lede ? <p className="sx-lede">{lede}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
