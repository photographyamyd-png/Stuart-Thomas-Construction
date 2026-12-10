import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { Overlap } from "@/components/site/Layers";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { getAllAreaSlugs, getAreaBySlug } from "@/data/areas";
import { media } from "@/data/media";
import { photos, serviceCover, serviceDisplayName } from "@/data/rebuild";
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
      {/* 2. Local knowledge over a project photo, then services offered here */}
      <section className="sx-section">
        <div className="sx-wrap">
          <Overlap
            image={serviceCover[area.relatedServices[0]]}
            inset={serviceCover[area.relatedServices[1] ?? area.relatedServices[0]]}
            side="left"
            tone="forest"
          >
            <h2 className="sx-h2">Building in {area.name}</h2>
            {area.intro.slice(1, 2).map((p) => (
              <p key={p} className="sx-lede">{p}</p>
            ))}
            <ul className="sx-biglist">
              {area.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Overlap>
          <div className="sx-afterlap">
            <p className="sx-spread__label">What we build in {area.name}</p>
            <ul className="sx-biglist sx-biglist--links sx-biglist--ink">
              {area.relatedServices.map((s) => (
                <li key={s}>
                  <Link href={`/services/${s}`}>{serviceDisplayName[s]}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title={`Planning a project in ${area.name}?`} image={photos.beachArmour} imageAlt="Armour stone steps above a Georgian Bay beach" />
    </>
  );
}
