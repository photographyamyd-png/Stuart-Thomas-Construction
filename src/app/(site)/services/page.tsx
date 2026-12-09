import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { Kicker } from "@/components/site/Kicker";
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
        title={<>Everything your property needs, <span className="sx-accent">one team</span></>}
        lede="From excavation and drainage to armour stone, planting and outdoor rooms, we design and build the whole space. In winter, our equipment keeps commercial properties open."
        image={photos.stoneStairs}
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]}
      />
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker>Our services</Kicker>
            <h2 className="sx-h2">Choose a service to learn more</h2>
          </div>
          <ServiceCards />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
