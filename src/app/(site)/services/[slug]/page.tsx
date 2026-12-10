import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/site/Faq";
import { StickySteps } from "@/components/fx/StickySteps";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { portfolio, serviceCover, serviceDisplayName, serviceGallery, servicePitch } from "@/data/rebuild";
import { serviceDeep } from "@/data/service-deep";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";
import { site } from "@/data/site";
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

const areas = [
  { name: "Tiny Township", href: "/areas/tiny-township" },
  { name: "Wasaga Beach", href: "/areas/wasaga-beach" },
  { name: "Collingwood", href: "/areas/collingwood" },
];

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || service.slug === SNOW) notFound();
  const gallery = serviceGallery[service.slug];
  const cover = serviceCover[service.slug];
  const name = serviceDisplayName[service.slug];
  const deep = serviceDeep[service.slug];
  const statement = deep?.statement ?? service.overview.join(" ");
  const pool = [cover, ...gallery];
  const reel = [
    ...pool,
    ...portfolio.filter((p) => !pool.some((g) => g.src === p.src)).slice(0, 5).map((p) => ({ src: p.src, alt: p.title })),
  ];
  const stepImages = [gallery[0], gallery[1] ?? cover, gallery[2] ?? cover, cover];

  return (
    <div className="fx">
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

      {/* 1. Hero */}
      <section className="fx-hero fx-hero--page" data-fx="hero">
        <div className="fx-hero__media" data-fx-media>
          <Image src={cover.src} alt={cover.alt} fill preload sizes="100vw" className="fx-hero__still" />
          <div className="fx-hero__shade" />
        </div>
        <div className="fx-hero__copy fx-wrap" data-fx-copy>
          <nav aria-label="Breadcrumb" className="fx-crumbs">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <span aria-current="page">{name}</span>
          </nav>
          <p className="fx-label fx-label--brass">{service.statementEyebrow}</p>
          <h1 className="fx-display" data-fx="lines">
            {name}
          </h1>
          <div className="fx-hero__row">
            <p className="fx-hero__lede" data-fx="rise" data-delay="0.4">
              {servicePitch[service.slug]}
            </p>
            <div className="fx-btns" data-fx="rise" data-delay="0.55">
              <Link href="/contact#quote" className="fx-btn fx-btn--brass">
                Book a site visit
              </Link>
              <a href={`tel:${site.phoneTel}`} className="fx-btn fx-btn--line">
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statement + what we stand for */}
      <section className="fx-sec fx-statement fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="30">Stone</span>
        <div className="fx-wrap fx-comp">
          <span className="fx-comp__plane" aria-hidden />
          <figure className="fx-img fx-comp__main" data-fx="reveal">
            <Image src={pool[2 % pool.length].src} alt={pool[2 % pool.length].alt} fill sizes="(min-width: 900px) 65vw, 100vw" />
          </figure>
          <figure className="fx-img fx-comp__small" data-fx="parallax" data-speed="16">
            <Image src={pool[3 % pool.length].src} alt={pool[3 % pool.length].alt} fill sizes="(min-width: 900px) 25vw, 45vw" />
          </figure>
          <div className="fx-comp__card">
            <p className="fx-label fx-label--brass">Why it matters</p>
            <h2 className="fx-h2" data-fx="lines">{deep?.title ?? `Why ${name.toLowerCase()} is worth doing right`}</h2>
            <p className="fx-statement__text">{statement}</p>
          </div>
        </div>
        <div className="fx-wrap">
          <dl className="fx-facts">
            {service.benefits.slice(0, 4).map((b, i) => (
              <div key={b} data-fx="rise" data-delay={String(i * 0.08)}>
                <dt>{String(i + 1).padStart(2, "0")}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. What we build: alternating image rows */}
      <section className="fx-sec fx-rows">
        <span className="fx-ghost" aria-hidden data-fx="parallax" data-speed="40">{name}</span>
        <div className="fx-wrap">
          <div className="fx-head">
            <p className="fx-label fx-label--brass">What we build</p>
            <h2 className="fx-h2" data-fx="lines">
              {service.statementHeadline.before} {service.statementHeadline.accent}
            </h2>
          </div>
          <div className="fx-stack" data-fx="stack">
          {service.subServices.map((s, i) => {
            const img = pool[(i + 1) % pool.length];
            const inset = pool[(i + 4) % pool.length];
            return (
              <article key={s.title} className={`fx-row fx-layer${i % 2 ? " fx-row--flip" : ""}`} data-fx-card>
                <figure className="fx-img fx-row__img">
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" />
                </figure>
                <span className="fx-row__wash" aria-hidden />
                <span className="fx-row__num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <figure className="fx-img fx-row__inset" aria-hidden>
                  <Image src={inset.src} alt="" fill sizes="20vw" />
                </figure>
                <div className="fx-row__text">
                  <h3>{s.title}</h3>
                  <p className="fx-body fx-body--lg">{s.description}</p>
                  {deep?.subDetail?.[i] ? <p className="fx-body">{deep.subDetail[i]}</p> : null}
                </div>
              </article>
            );
          })}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="fx-break" aria-label="Project photograph">
        <figure className="fx-break__bg" data-fx="parallax" data-speed="12">
          <Image src={pool[Math.min(4, pool.length - 1)].src} alt={pool[Math.min(4, pool.length - 1)].alt} fill sizes="100vw" />
        </figure>
        <div className="fx-wrap fx-break__inner">
          <div className="fx-break__panel" data-fx="rise">
            <p className="fx-break__line">{deep?.pull ?? service.shortDescription}</p>
            <Link href="/projects" className="fx-btn fx-btn--line">See the project gallery</Link>
          </div>
        </div>
      </section>

      {/* 4. Craft */}
      {deep?.craft ? (
        <section className="fx-sec fx-craft fx-light fx-has-ghost">
          <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="24">Craft</span>
          <div className="fx-wrap fx-craft__grid">
            <div className="fx-craft__head">
              <div className="fx-craft__media" aria-hidden>
                <span className="fx-comp__plane" />
                <figure className="fx-img fx-craft__img" data-fx="parallax" data-speed="8">
                  <Image src={pool[5 % pool.length].src} alt="" fill sizes="(min-width: 900px) 35vw, 100vw" />
                </figure>
              </div>
              <p className="fx-label fx-label--brass">The craft</p>
              <h2 className="fx-h2">What goes into a wall that lasts</h2>
              {deep.uses ? (
                <ul className="fx-uses">
                  {deep.uses.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            <ol className="fx-craft__list">
              {deep.craft.map((c, i) => (
                <li key={c.title} data-fx="rise">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* 5. Process */}
      <section className="fx-sec fx-process">
        <div className="fx-wrap">
          <div className="fx-head">
            <p className="fx-label fx-label--brass">How we build it</p>
            <h2 className="fx-h2" data-fx="lines">
              From site walk to final finish
            </h2>
          </div>
          <StickySteps
            steps={service.process.map((p, i) => ({
              title: p.title,
              body: p.description,
              image: stepImages[i % stepImages.length].src,
              alt: stepImages[i % stepImages.length].alt,
            }))}
          />
        </div>
      </section>

      {/* 6. Work reel */}
      <section className="fx-hs fx-hs--reel" data-fx="hscroll" aria-label={`${name} projects`}>
        <div className="fx-hs__track" data-fx-track>
          <div className="fx-hs__intro">
            <p className="fx-label fx-label--brass">Recent work</p>
            <h2 className="fx-h2">{name} on Georgian Bay</h2>
            <p className="fx-body">
              A selection from Tiny Township, Wasaga Beach and Collingwood. <Link href="/projects">See the full gallery</Link>
            </p>
          </div>
          {reel.map((g, i) => (
            <figure key={g.src} className={`fx-img fx-reel__item${i % 3 === 1 ? " fx-reel__item--tall" : ""}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(min-width: 900px) 40vw, 85vw" />
              <figcaption>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 7. FAQ + areas */}
      <section className="fx-sec fx-faqband fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="24">Answers</span>
        <div className="fx-wrap fx-faqband__grid">
          <div>
            <p className="fx-label fx-label--brass">Questions</p>
            <h2 className="fx-h2">{name}, answered</h2>
            <p className="fx-label" style={{ marginTop: "3rem" }}>Where we build</p>
            <ul className="fx-arealinks">
              {areas.map((a) => (
                <li key={a.href}>
                  <Link href={a.href}>{a.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <Faq items={service.faqs} />
        </div>
      </section>

      {/* 8. Related + close */}
      <section className="fx-sec fx-related fx-has-ghost">
        <span className="fx-ghost" aria-hidden data-fx="parallax" data-speed="24">Together</span>
        <div className="fx-wrap">
          <p className="fx-label fx-label--brass">Often built together</p>
          <div className="fx-related__grid">
            {service.relatedSlugs.map((r) => (
              <Link key={r} href={`/services/${r}`} className="fx-related__card" data-tilt>
                <span className="fx-img">
                  <Image src={serviceCover[r].src} alt={serviceCover[r].alt} fill sizes="(min-width: 900px) 30vw, 100vw" />
                </span>
                <span className="fx-related__name">{serviceDisplayName[r]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="fx-cta">
        <figure className="fx-cta__bg" data-fx="parallax" data-speed="10" aria-hidden>
          <Image src={gallery[0].src} alt="" fill sizes="100vw" />
        </figure>
        <div className="fx-wrap fx-cta__inner">
          <h2 className="fx-display fx-display--md" data-fx="lines">
            Planning {name.toLowerCase()}?
          </h2>
          <p className="fx-body fx-body--lg">
            Free site visit and an itemized quote: materials, labour, equipment and timeline. We reply within one business day.
          </p>
          <div className="fx-btns" style={{ marginTop: "2rem" }}>
            <Link href="/contact#quote" className="fx-btn fx-btn--brass">
              Book a site visit
            </Link>
            <a href={`tel:${site.phoneTel}`} className="fx-btn fx-btn--line">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
