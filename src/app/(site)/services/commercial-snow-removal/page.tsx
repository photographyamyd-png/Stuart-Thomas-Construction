import type { Metadata } from "next";
import { SnowPage } from "@/components/site/SnowPage";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos } from "@/data/rebuild";
import { getServiceBySlug } from "@/data/services";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd, pageMetadata } from "@/lib/seo";

const path = "/services/commercial-snow-removal";

export const metadata: Metadata = pageMetadata({
  title: "Commercial Snow Removal Midland, Penetanguishene, Tay & Tiny Township",
  description:
    "Commercial and industrial snow removal in Midland, Penetanguishene, Tay and Tiny Township, Ontario. Plowing, salting, walkways, loading docks and haul-outs with 24/7 storm response. Request a seasonal quote.",
  path,
  image: photos.snowHero,
});

export default function SnowRemovalPage() {
  const service = getServiceBySlug("commercial-snow-removal")!;
  return (
    <>
      <JsonLdScript
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Commercial Snow Removal", path },
          ]),
          buildServiceJsonLd({
            name: "Commercial Snow Removal",
            description: service.metaDescription,
            path,
            areaServed: ["Midland", "Penetanguishene", "Tay Township", "Tiny Township"],
          }),
          buildFaqJsonLd(service.faqs),
        ]}
      />
      <SnowPage />
    </>
  );
}
