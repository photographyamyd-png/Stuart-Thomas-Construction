import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Kicker } from "@/components/site/Kicker";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { getAllAreaSlugs, getAreaBySlug } from "@/data/areas";
import { media } from "@/data/media";
import { serviceDisplayName, servicePitch } from "@/data/rebuild";
import { buildAreaJsonLd, buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllAreaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  return pageMetadata({ title: area.metaTitle, description: area.metaDescription, path: `/areas/${slug}`, image: media.areaHeroes[area.slug] });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();
  return (
    <>
      <JsonLdScript
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/areas" },
            { name: area.name, path: `/areas/${area.slug}` },
          ]),
          buildAreaJsonLd({ name: area.name, description: area.metaDescription, path: `/areas/${area.slug}` }),
        ]}
      />
      <PageHead
        kicker={`${area.name}, Ontario`}
        title={area.headline}
        lede={area.intro[0]}
        image={media.areaHeroes[area.slug]}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/areas" },
          { name: area.name, href: `/areas/${area.slug}` },
        ]}
      />
      <section className="sx-section">
        <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
          <div>
            <Kicker num="01">Local knowledge</Kicker>
            <h2 className="sx-h2">Building in {area.name}</h2>
            {area.intro.slice(1).map((p) => (
              <p key={p} className="sx-lede">{p}</p>
            ))}
            <ul className="sx-checks">
              {area.highlights.map((h) => (
                <li key={h}>
                  <Check size={20} aria-hidden />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "1fr" }}>
            {area.relatedServices.map((s) => (
              <Link key={s} href={`/services/${s}`} className="sx-sub" style={{ display: "block" }}>
                <h3 className="sx-h3">{serviceDisplayName[s]}</h3>
                <p className="sx-body" style={{ margin: "0.5rem 0 0.75rem" }}>{servicePitch[s]}</p>
                <span className="sx-link">
                  Learn more <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={`Planning a project in ${area.name}?`} />
    </>
  );
}
