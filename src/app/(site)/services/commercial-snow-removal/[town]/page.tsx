import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SnowPage } from "@/components/site/SnowPage";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos } from "@/data/rebuild";
import { getServiceBySlug } from "@/data/services";
import { getSnowTown, snowTowns } from "@/data/snow-towns";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ town: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return snowTowns.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getSnowTown(slug);
  if (!town) return {};
  return pageMetadata({
    title: town.metaTitle,
    description: town.metaDescription,
    path: `/services/commercial-snow-removal/${town.slug}`,
    image: photos.snowNight,
  });
}

export default async function SnowTownPage({ params }: Props) {
  const { town: slug } = await params;
  const town = getSnowTown(slug);
  if (!town) notFound();
  const service = getServiceBySlug("commercial-snow-removal")!;
  const path = `/services/commercial-snow-removal/${town.slug}`;
  return (
    <>
      <JsonLdScript
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Commercial Snow Removal", path: "/services/commercial-snow-removal" },
            { name: town.name, path },
          ]),
          buildServiceJsonLd({
            name: `Commercial Snow Removal in ${town.name}`,
            description: town.metaDescription,
            path,
            areaServed: [town.name, ...town.communities.filter((c) => c !== town.name)],
          }),
          buildFaqJsonLd([...town.faqs, ...service.faqs.slice(0, 2)]),
        ]}
      />
      <SnowPage town={town} />
    </>
  );
}
