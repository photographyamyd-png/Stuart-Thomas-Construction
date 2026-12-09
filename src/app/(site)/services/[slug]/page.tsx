import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { Kicker } from "@/components/site/Kicker";
import { PageHead } from "@/components/site/PageHead";
import { Reveal } from "@/components/site/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { serviceCover, serviceDisplayName, serviceGallery, servicePitch } from "@/data/rebuild";
import { getAdjacentServices, getAllServiceSlugs, getServiceBySlug } from "@/data/services";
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
  const { prev, next } = getAdjacentServices(service.slug);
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

      <section className="sx-section">
        <div className="sx-wrap sx-split">
          <Reveal>
            <Kicker num="01">Overview</Kicker>
            <h2 className="sx-h2">
              {service.statementHeadline.before} <span className="sx-paper-accent">{service.statementHeadline.accent}</span>
            </h2>
            {service.overview.map((p) => (
              <p key={p} className="sx-lede">
                {p}
              </p>
            ))}
            <ul className="sx-checks">
              {service.benefits.map((b) => (
                <li key={b}>
                  <Check size={20} aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="sx-stack">
              <div className="sx-stack__main">
                <Image src={gallery[0].src} alt={gallery[0].alt} fill sizes="(min-width: 960px) 45vw, 90vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="sx-stack__inset">
                <Image src={gallery[1].src} alt={gallery[1].alt} fill sizes="(min-width: 960px) 22vw, 45vw" style={{ objectFit: "cover" }} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker num="02">What&apos;s included</Kicker>
            <h2 className="sx-h2">What we build</h2>
          </div>
          <div className="sx-subs">
            {service.subServices.map((s) => (
              <div key={s.title} className="sx-sub">
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-section sx-section--ink sx-section--rounded" style={{ overflow: "hidden", marginTop: "1.25rem" }}>
        <div className="sx-topo" aria-hidden />
        <div className="sx-wrap" style={{ position: "relative" }}>
          <div className="sx-head">
            <Kicker num="03">Process</Kicker>
            <h2 className="sx-h2">How the work comes together</h2>
          </div>
          <ol className="sx-steps">
            {service.process.map((s, i) => (
              <li key={s.title} className="sx-step">
                <span className="sx-step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.6rem" }}>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-photostrip">
            {gallery.map((g) => (
              <div key={g.src}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 700px) 33vw, 100vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.faqs.length ? (
        <section className="sx-section" style={{ paddingTop: 0 }}>
          <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
            <div>
              <Kicker num="04">FAQ</Kicker>
              <h2 className="sx-h2">Common questions</h2>
            </div>
            <Faq items={service.faqs} />
          </div>
        </section>
      ) : null}

      <nav className="sx-pager" aria-label="More services">
        {prev ? (
          <Link href={`/services/${prev.slug}`}>
            <small><ArrowLeft size={12} aria-hidden /> Previous</small>
            <span className="sx-h3">{serviceDisplayName[prev.slug]}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/services/${next.slug}`}>
            <small>Next <ArrowRight size={12} aria-hidden /></small>
            <span className="sx-h3">{serviceDisplayName[next.slug]}</span>
          </Link>
        ) : null}
      </nav>

      <div style={{ paddingTop: "1.25rem" }}>
        <CtaBand />
      </div>
    </>
  );
}
