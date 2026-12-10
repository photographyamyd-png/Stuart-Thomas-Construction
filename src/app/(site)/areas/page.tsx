import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { areas, areasHubCopy } from "@/data/areas";
import { media } from "@/data/media";
import { photos } from "@/data/rebuild";
import { snowTowns } from "@/data/snow-towns";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas | Tiny Township, Wasaga Beach, Collingwood & North Simcoe",
  description: areasHubCopy.description,
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <JsonLdScript data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/areas" }])} />
      <PageHead
        kicker="Service areas"
        title={"Rooted in Tiny Township"}
        lede="Stone and landscape projects along the South Georgian Bay shoreline, and commercial snow removal across North Simcoe."
        image={photos.longDrive}
        crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/areas" }]}
      />
      {/* 2. Areas: stepped photo tiles with a snow panel set over the last */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-places">
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="sx-place sx-on-dark">
                <Image src={media.areaHeroes[a.slug]} alt={`Stone and landscape work in ${a.name}`} fill sizes="(min-width: 900px) 50vw, 100vw" />
                <span className="sx-place__cap">
                  <strong>{a.name}</strong>
                  <span>{a.intro[0]}</span>
                </span>
              </Link>
            ))}
            <div className="sx-place sx-place--panel sx-panel--forest sx-on-dark">
              <h2 className="sx-h2">Commercial snow removal</h2>
              <p className="sx-body">Seasonal contracts for businesses in four North Simcoe towns.</p>
              <ul className="sx-biglist sx-biglist--links">
                {snowTowns.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/services/commercial-snow-removal/${t.slug}`}>{t.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CtaBand image={photos.flagstoneYard} imageAlt="Flagstone path through a landscaped yard" />
    </>
  );
}
