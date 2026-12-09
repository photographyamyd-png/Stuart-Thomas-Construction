import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { Kicker } from "@/components/site/Kicker";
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

      {/* 2. Overview + what's included */}
      <section className="sx-section">
        <div className="sx-wrap sx-split">
          <div>
            <Kicker>Overview</Kicker>
            <h2 className="sx-h2">
              {service.statementHeadline.before} <span className="sx-paper-accent">{service.statementHeadline.accent}</span>
            </h2>
            <p className="sx-lede">{service.overview[0]}</p>
            <ul className="sx-checks">
              {service.subServices.map((s) => (
                <li key={s.title}>
                  <Check size={20} aria-hidden />
                  <span>
                    <strong>{s.title}.</strong> {s.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sx-winter__media" style={{ minHeight: "30rem" }}>
            <Image src={gallery[0].src} alt={gallery[0].alt} fill sizes="(min-width: 960px) 45vw, 90vw" />
          </div>
        </div>
      </section>

      {/* 3. Photo strip */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-photostrip">
            {[serviceCover[service.slug], ...gallery.slice(1)].map((g) => (
              <div key={g.src}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 700px) 33vw, 100vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      {service.faqs.length ? (
        <section className="sx-section">
          <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
            <div>
              <Kicker>FAQ</Kicker>
              <h2 className="sx-h2">Common questions</h2>
            </div>
            <Faq items={service.faqs} />
          </div>
        </section>
      ) : null}

      {/* 5. Call to action */}
      <CtaBand title={`Planning ${serviceDisplayName[service.slug].toLowerCase()}?`} />
    </>
  );
}
