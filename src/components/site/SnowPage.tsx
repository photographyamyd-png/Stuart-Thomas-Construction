import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { FaqSplit, Ledger, Overlap, PhotoBoard } from "./Layers";
import { getServiceBySlug } from "@/data/services";
import { photos } from "@/data/rebuild";
import { site } from "@/data/site";
import { snowTowns, type SnowTown } from "@/data/snow-towns";

const strengths = [
  { title: "24/7 storm response", body: "Crews roll as storms develop, day or night, so your lot is open before staff arrive." },
  { title: "Heavy equipment", body: "Loaders and plow equipment sized for factory yards, plazas and truck courts." },
  { title: "Commercial liability insured", body: "Fully insured for commercial and industrial properties." },
  { title: "Local to North Simcoe", body: "Based in Tiny Township, minutes from Midland, Penetanguishene and Tay." },
];

const propertyTypes = [
  "Factories & manufacturing",
  "Warehouses & logistics",
  "Offices & medical buildings",
  "Retail plazas & restaurants",
  "Industrial yards & truck courts",
];

const base = "/services/commercial-snow-removal";

/** Shared layout for the main snow page and each town landing page (5 sections). */
export function SnowPage({ town }: { town?: SnowTown }) {
  const service = getServiceBySlug("commercial-snow-removal")!;
  const where = town ? town.inName : "Midland, Penetanguishene, Tay & Tiny Township";
  const faqs = town ? [...town.faqs, ...service.faqs.slice(0, 2)] : service.faqs;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Commercial snow removal", href: base },
    ...(town ? [{ name: town.name, href: `${base}/${town.slug}` }] : []),
  ];

  const board = (
    <PhotoBoard
      image={{ src: photos.snowLot, alt: "Skid steer clearing a commercial parking lot after a storm" }}
      title="Snow and ice control services"
      lede="Commercial and industrial properties only. We don't plow residential driveways, so our crews stay focused on keeping businesses open."
      items={service.subServices.map((s) => ({ title: s.title, body: s.description }))}
    />
  );

  return (
    <>
      {/* 1. Hero with town picker */}
      <section className="sx-shero">
        <div className="sx-shero__panel sx-on-dark">
          <nav aria-label="Breadcrumb">
            <ol className="sx-crumbs">
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="sx-shero__title">Commercial snow removal in {where}</h1>
          <p className="sx-lede">
            {town
              ? town.intro
              : "Plowing, salting, sanding, walkways, loading docks and haul-outs for factories, warehouses, offices and retail lots across North Simcoe."}
          </p>
          <div className="sx-btn-row">
            <a href="#quote" className="sx-btn sx-btn--primary">
              Request a commercial quote
            </a>
            <a href={`tel:${site.phoneTel}`} className="sx-btn sx-btn--ghost">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <figure className="sx-shero__fig">
          <Image
            src={town ? photos.snowNight : photos.snowPush}
            alt="Wheel loader pushing snow on a commercial property"
            fill
            preload
            sizes="(min-width: 960px) 60vw, 100vw"
          />
          <span className="sx-shero__tag">On call 24/7, November to April</span>
        </figure>
        <nav className="sx-towns" aria-label="Snow removal by town">
          {snowTowns.map((t) => (
            <Link
              key={t.slug}
              href={`${base}/${t.slug}`}
              aria-current={town?.slug === t.slug ? "page" : undefined}
            >
              <strong>{t.name}</strong>
              <span>{t.communities[1] ?? t.communities[0]}</span>
            </Link>
          ))}
        </nav>
      </section>

      {town ? (
        <>
          {/* 2. Local section */}
          <section className="sx-section">
            <div className="sx-wrap">
              <Overlap
                image={{ src: photos.snowLot, alt: `Commercial lot cleared of snow near ${town.name}` }}
                inset={{ src: photos.snowYardNight, alt: "Excavators working a snowy yard at night" }}
                tone="forest"
                side="right"
              >
                <h2 className="sx-h2">Snow removal built for {town.name}</h2>
                <p className="sx-lede">{town.local}</p>
                <ul className="sx-biglist">
                  {town.propertyFocus.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="sx-body sx-panel__foot">Covering {town.communities.join(", ")}.</p>
              </Overlap>
            </div>
          </section>
          {/* 3. Services */}
          {board}
        </>
      ) : (
        <>
          {/* 2. Services */}
          {board}
          {/* 3. Who we serve */}
          <section className="sx-section">
            <div className="sx-wrap">
              <Overlap
                image={{ src: photos.snowFleet, alt: "Loaders and a dump truck hauling snow off a site" }}
                inset={{ src: photos.snowYardNight, alt: "Excavators working a snowy yard at night" }}
                tone="forest"
                side="left"
              >
                <h2 className="sx-h2">Built for businesses that can&apos;t close</h2>
                <ul className="sx-biglist">
                  {propertyTypes.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Overlap>
              <div className="sx-afterlap">
                <Ledger items={strengths} />
              </div>
            </div>
          </section>
        </>
      )}

      {/* 4. FAQ */}
      <FaqSplit
        tone="mist"
        image={{ src: photos.snowRoad, alt: "Loader with a red plow blade clearing deep snow" }}
        title="Snow removal questions"
        items={faqs}
      />

      {/* 5. Quote */}
      <section id="quote" className="sx-quote" style={{ scrollMarginTop: "5rem" }}>
        <Image src={photos.snowHero} alt="" fill sizes="100vw" className="sx-quote__img" />
        <div className="sx-quote__shade" aria-hidden />
        <div className="sx-wrap sx-quote__inner">
          <div className="sx-quote__copy sx-on-dark">
            <h2 className="sx-h2">Get a commercial snow quote{town ? ` in ${town.name}` : ""}</h2>
            <p className="sx-lede">
              Tell us about your property. We&apos;ll walk the site and send a written proposal for the season.
            </p>
            <a className="sx-enquire__phone" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
            <p className="sx-body">Serving Tiny Township, Midland, Tay and Penetanguishene.</p>
            {town ? (
              <p className="sx-body">
                <Link href={base}>All snow services</Link>
              </p>
            ) : null}
          </div>
          <div className="sx-quote__form">
            <ContactForm variant="snow" defaultTown={town?.name} title="Commercial snow quote" />
          </div>
        </div>
      </section>
    </>
  );
}
