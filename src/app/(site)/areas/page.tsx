import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Kicker } from "@/components/site/Kicker";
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
        title={<>Rooted in <span className="sx-accent">Tiny Township</span></>}
        lede="Stone and landscape projects along the South Georgian Bay shoreline, and commercial snow removal across North Simcoe."
        image={photos.longDrive}
        crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/areas" }]}
      />
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker>Stone, landscape &amp; excavation</Kicker>
            <h2 className="sx-h2">Where we build</h2>
          </div>
          <div className="sx-areas">
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="sx-area">
                <div className="sx-area__img">
                  <Image src={media.areaHeroes[a.slug]} alt={`Stone and landscape work in ${a.name}`} fill sizes="(min-width: 900px) 33vw, 100vw" />
                </div>
                <div className="sx-area__body">
                  <h3 className="sx-h3">{a.name}</h3>
                  <p className="sx-body">{a.intro[0]}</p>
                  <span className="sx-link">
                    Learn more <ArrowRight size={16} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="sx-head" style={{ marginTop: "4rem", marginBottom: "1.5rem" }}>
            <Kicker>Winter</Kicker>
            <h2 className="sx-h2">Commercial snow removal</h2>
          </div>
          <ul className="sx-chips">
            {snowTowns.map((t) => (
              <li key={t.slug}>
                <Link href={`/services/commercial-snow-removal/${t.slug}`}>{t.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
