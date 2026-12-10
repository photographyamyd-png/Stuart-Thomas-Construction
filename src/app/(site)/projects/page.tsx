import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { Gallery } from "@/components/site/Gallery";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos } from "@/data/rebuild";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work | Waterfront Stone, Gardens & Outdoor Living",
  description:
    "Project gallery: armour stone shorelines, stone stairs, landscape design, outdoor living spaces and excavation across Tiny Township and South Georgian Bay.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLdScript data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Work", path: "/projects" }])} />
      <PageHead
        kicker="Our work"
        title={"Built on Georgian Bay"}
        lede="Shorelines, stone stairs, gardens and the groundwork underneath. Tap any photo to see it larger."
        image={photos.waterfrontPatio}
        crumbs={[{ name: "Home", href: "/" }, { name: "Our Work", href: "/projects" }]}
      />
      <section className="sx-section">
        <div className="sx-wrap">
          <Gallery />
        </div>
      </section>
      <CtaBand title="Picture this on your property?" image={photos.stoneStairs} imageAlt="Armour stone stair run set into a slope" />
    </>
  );
}
