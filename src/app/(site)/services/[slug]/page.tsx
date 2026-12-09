import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { Collage, FaqSplit, Ledger, Overlap } from "@/components/site/Layers";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { serviceCover, serviceDisplayName, serviceGallery, servicePitch } from "@/data/rebuild";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Snow removal has its own dedicated page at /services/commercial-snow-removal.
const SNOW = "commercial-snow-removal";

export function generateStaticParams() {
  return getAllServiceSlugs()
    .filter((slug) => slug !== SNOW)
    .map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
    image: serviceCover[service.slug].src,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || service.slug === SNOW) notFound();
  const gallery = serviceGallery[service.slug];
  const name = serviceDisplayName[service.slug];

  return (
    <>
      <JsonLdScript
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          buildServiceJsonLd({ name: service.title, description: service.metaDescription, path: `/services/${service.slug}` }),
          ...(service.faqs.length ? [buildFaqJsonLd(service.faqs)] : []),
        ]}
      />
      <PageHead
        kicker={service.statementEyebrow}
        title={name}
        lede={servicePitch[service.slug]}
        image={serviceCover[service.slug].src}
        imageAlt={serviceCover[service.slug].alt}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: name, href: `/services/${service.slug}` },
        ]}
      >
        <div className="sx-btn-row">
          <Link href="/contact#quote" className="sx-btn sx-btn--primary">
            Book a free site visit
          </Link>
          <Link href="/projects" className="sx-btn sx-btn--ghost">
            See our work
          </Link>
        </div>
      </PageHead>

      {/* 2. Overview: text panel laid over the main photo */}
      <section className="sx-section">
        <div className="sx-wrap">
          <Overlap image={gallery[0]} side="left" tone="paper">
            <h2 className="sx-h2">
              {service.statementHeadline.before} {service.statementHeadline.accent}
            </h2>
            <p className="sx-lede">{service.overview[0]}</p>
          </Overlap>
          <div className="sx-afterlap">
            <Ledger items={service.subServices.map((s) => ({ title: s.title, body: s.description }))} />
          </div>
        </div>
      </section>

      {/* 3. Work */}
      <section className="sx-section sx-section--forest">
        <div className="sx-wrap">
          <Collage
            images={[serviceCover[service.slug], gallery[1], gallery[2] ?? gallery[0]]}
            note={
              <>
                <p className="sx-h2">Recent {name.toLowerCase()}</p>
                <Link href="/projects" className="sx-link">
                  See the full gallery
                </Link>
              </>
            }
          />
        </div>
      </section>

      {/* 4. FAQ */}
      {service.faqs.length ? (
        <FaqSplit image={gallery[1]} title="Common questions" items={service.faqs} />
      ) : null}

      {/* 5. Call to action */}
      <CtaBand
        title={`Planning ${name.toLowerCase()}?`}
        image={serviceCover[service.slug].src}
        imageAlt={serviceCover[service.slug].alt}
      />
    </>
  );
}
