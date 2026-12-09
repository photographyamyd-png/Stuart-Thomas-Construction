import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHead } from "@/components/site/PageHead";
import { ServiceCards } from "@/components/site/ServiceCards";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos } from "@/data/rebuild";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | Armour Stone, Landscape Design, Excavation & Snow",
  description:
    "Waterfront armour stone, shoreline stone work, landscape design, outdoor living and hardscaping, excavation and commercial snow removal from one Tiny Township team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLdScript data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHead
        kicker="Services"
        title={"Everything your property needs, one team"}
        lede="From excavation and drainage to armour stone, planting and outdoor rooms, we design and build the whole space. In winter, our equipment keeps commercial properties open."
        image={photos.stoneStairs}
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]}
      />
      <section className="sx-section">
        <div className="sx-wrap">
          <ServiceCards title="Choose a service" lede="Each one is designed and built by the same Tiny Township crew." />
        </div>
      </section>
      <CtaBand image={photos.firePit} imageAlt="Gravel patio with fire pit and stone border" />
    </>
  );
}
