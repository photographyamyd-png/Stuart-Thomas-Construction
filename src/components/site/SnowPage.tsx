import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { Faq } from "./Faq";
import { HoverList } from "@/components/fx/HoverList";
import { Snowfall } from "@/components/fx/Snowfall";
import { StickySteps } from "@/components/fx/StickySteps";
import { getServiceBySlug } from "@/data/services";
import { photos } from "@/data/rebuild";
import { site } from "@/data/site";
import { snowTowns, type SnowTown } from "@/data/snow-towns";

const base = "/services/commercial-snow-removal";

const serviceImages = [photos.snowPush, photos.snowLot, photos.snowHero, photos.snowYardNight, photos.snowNight, photos.snowFleet];

const storm = [
  {
    label: "Before the season",
    title: "We walk your site",
    body: "Before the first snowfall we walk the property with you: entrances, fire routes, loading docks, truck paths and where snow can be stored without blocking drainage or sight lines. The plan and the price are agreed in writing.",
    image: photos.snowLot,
    alt: "Commercial parking lot after a snowfall",
  },
  {
    label: "Storm watch",
    title: "Crews on standby",
    body: "We watch the forecast through the night. When a system rolls in off Georgian Bay, operators and loaders are ready to go, day or night, weekends and holidays.",
    image: photos.snowYardNight,
    alt: "Equipment working a snowy yard at night",
  },
  {
    label: "During the storm",
    title: "Lots, docks and doors kept open",
    body: "Plowing, walkway clearing and salting or sanding are timed around your opening hours and shift changes, so staff, customers and deliveries can get in safely.",
    image: photos.snowPush,
    alt: "Wheel loader pushing snow",
  },
  {
    label: "After the storm",
    title: "Clean-up and haul-outs",
    body: "Banks are pushed back, ice is treated, and when there is simply too much snow on site we load it and haul it away so you do not lose parking for the rest of the winter.",
    image: photos.snowFleet,
    alt: "Loader filling a dump truck with snow",
  },
];

const properties = [
  { href: "#quote", title: "Factories & manufacturing", note: "Shift changes and truck courts", image: photos.snowYardNight, alt: "Industrial yard in snow" },
  { href: "#quote", title: "Warehouses & logistics", note: "Docks and trailer access", image: photos.snowFleet, alt: "Loaders and a dump truck" },
  { href: "#quote", title: "Retail plazas & restaurants", note: "Parking, walkways and entrances", image: photos.snowLot, alt: "Retail parking lot being cleared" },
  { href: "#quote", title: "Offices & medical buildings", note: "Safe access before opening", image: photos.snowPush, alt: "Loader clearing a lot" },
  { href: "#quote", title: "Industrial yards", note: "Heavy equipment, heavy snow", image: photos.snowRoad, alt: "Loader clearing deep snow" },
];

/** Main snow page and the four town landing pages share this layout. */
export function SnowPage({ town }: { town?: SnowTown }) {
  const service = getServiceBySlug("commercial-snow-removal")!;
  const where = town ? town.inName : "Midland, Penetanguishene, Tay & Tiny Township";
  const faqs = town ? [...town.faqs, ...service.faqs.slice(0, 3)] : service.faqs;

  return (
    <div className="fx fx-winter">
      {/* 1. Hero with live snowfall and town picker */}
      <section className="fx-hero fx-hero--snow" data-fx="hero">
        <div className="fx-hero__media" data-fx-media>
          <Image src={town ? photos.snowNight : photos.snowPush} alt="Wheel loader clearing snow on a commercial property" fill preload sizes="100vw" className="fx-hero__still" />
          <div className="fx-hero__shade" />
          <Snowfall />
        </div>
        <div className="fx-hero__copy fx-wrap" data-fx-copy>
          <nav aria-label="Breadcrumb" className="fx-crumbs">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            {town ? <Link href={base}>Commercial snow removal</Link> : <span aria-current="page">Commercial snow removal</span>}
            {town ? <span aria-current="page">{town.name}</span> : null}
          </nav>
          <p className="fx-label fx-label--ice">24/7 storm response, November to April</p>
          <h1 className="fx-display fx-display--snow" data-fx="lines">
            Commercial snow removal in {where}
          </h1>
          <div className="fx-hero__row">
            <p className="fx-hero__lede" data-fx="rise" data-delay="0.4">
              {town
                ? town.intro
                : "Plowing, salting, sanding, walkways, loading docks and haul-outs for factories, warehouses, offices and retail lots across North Simcoe. Commercial and industrial properties only."}
            </p>
            <div className="fx-btns" data-fx="rise" data-delay="0.55">
              <a href="#quote" className="fx-btn fx-btn--brass">
                Get a seasonal quote
              </a>
              <a href={`tel:${site.phoneTel}`} className="fx-btn fx-btn--line">
                {site.phoneDisplay}
              </a>
            </div>
          </div>
          <nav className="fx-townbar" aria-label="Snow removal by town">
            {snowTowns.map((t) => (
              <Link key={t.slug} href={`${base}/${t.slug}`} aria-current={town?.slug === t.slug ? "page" : undefined}>
                <span>{t.name}</span>
                <small>{t.communities[1] ?? t.communities[0]}</small>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. Statement */}
      <section className="fx-sec fx-statement fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="30">Winter</span>
        <div className="fx-wrap fx-comp">
          <span className="fx-comp__plane" aria-hidden />
          <figure className="fx-img fx-comp__main" data-fx="reveal">
            <Image src={photos.snowLot} alt="Skid steer clearing a snow-covered commercial lot" fill sizes="(min-width: 900px) 65vw, 100vw" />
          </figure>
          <figure className="fx-img fx-comp__small" data-fx="parallax" data-speed="16">
            <Image src={photos.snowYardNight} alt="Excavator moving snow in an industrial yard" fill sizes="(min-width: 900px) 25vw, 45vw" />
          </figure>
          <div className="fx-comp__card">
            <p className="fx-label fx-label--ice">{town ? `${town.name}, Ontario` : "Why businesses call us"}</p>
            <h2 className="fx-h2" data-fx="lines">{town ? `Your ${town.name} lot, open by morning` : "Your lot, open by morning"}</h2>
            <p className="fx-statement__text">
            {town
              ? town.local
              : "When a storm comes off Georgian Bay overnight, your lot still has to open in the morning. We bring loaders and plow equipment sized for factory yards, plazas and truck courts, and we only do commercial work, so our crews are never tied up on driveways when you need them."}
            </p>
          </div>
        </div>
        <div className="fx-wrap fx-statement__after">
          <dl className="fx-facts">
            <div data-fx="rise">
              <dt>Response</dt>
              <dd>24/7, all winter</dd>
            </div>
            <div data-fx="rise" data-delay="0.08">
              <dt>Clients</dt>
              <dd>Commercial and industrial only</dd>
            </div>
            <div data-fx="rise" data-delay="0.16">
              <dt>Cover</dt>
              <dd>Commercial liability insured</dd>
            </div>
            <div data-fx="rise" data-delay="0.24">
              <dt>Base</dt>
              <dd>Tiny Township, minutes from Midland</dd>
            </div>
          </dl>
          {town ? (
            <div className="fx-communities">
              <p className="fx-label fx-label--ice">Areas we cover in and around {town.name}</p>
              <ul>
                {town.communities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* 3. Services */}
      <section className="fx-hs" data-fx="hscroll" aria-label="Snow services">
        <div className="fx-hs__track" data-fx-track>
          <div className="fx-hs__intro">
            <p className="fx-label fx-label--ice">Snow and ice control</p>
            <h2 className="fx-h2">Everything a commercial lot needs, all season</h2>
            <p className="fx-body">One contract, one crew, one number to call. Swipe or scroll through the services.</p>
          </div>
          {service.subServices.map((s, i) => (
            <div key={s.title} className="fx-card fx-card--static" data-tilt>
              <Image src={serviceImages[i % serviceImages.length]} alt="" fill sizes="(min-width: 900px) 34vw, 85vw" />
              <span className="fx-card__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="fx-card__body">
                <span className="fx-card__title">{s.title}</span>
                <span className="fx-card__text">{s.description}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Storm timeline */}
      <section className="fx-sec fx-process">
        <div className="fx-wrap">
          <div className="fx-head">
            <p className="fx-label fx-label--ice">How a winter with us works</p>
            <h2 className="fx-h2" data-fx="lines">
              From the first site walk to the last haul-out
            </h2>
          </div>
          <StickySteps steps={storm} />
        </div>
      </section>

      {/* 5. Who we serve */}
      <section className="fx-sec fx-places fx-has-ghost">
        <span className="fx-ghost" aria-hidden data-fx="parallax" data-speed="24">Commercial</span>
        <div className="fx-wrap">
          <div className="fx-head fx-head--split">
            <div>
              <p className="fx-label fx-label--ice">Who we serve</p>
              <h2 className="fx-h2">Built for businesses that can&apos;t close</h2>
            </div>
            <p className="fx-body">
              We don&apos;t plow residential driveways. Our equipment and crews are set up for commercial and industrial
              sites, where a missed entrance or an iced dock costs real money.
            </p>
          </div>
          <HoverList items={properties} />
        </div>
      </section>

      {/* 6. Towns (main page) */}
      {!town ? (
        <section className="fx-sec fx-towns2 fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="24">Four towns</span>
          <div className="fx-wrap">
            <div className="fx-head">
              <p className="fx-label fx-label--ice">Service area</p>
              <h2 className="fx-h2">Four towns, one local crew</h2>
            </div>
            <div className="fx-towns2__grid">
              {snowTowns.map((t, i) => (
                <Link key={t.slug} href={`${base}/${t.slug}`} className="fx-town" data-tilt data-fx="rise" data-delay={String(i * 0.08)}>
                  <span className="fx-town__name">{t.name}</span>
                  <span className="fx-town__text">{t.intro}</span>
                  <span className="fx-card__more">Snow removal in {t.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. FAQ */}
      <section className="fx-sec fx-faqband fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="24">Answers</span>
        <div className="fx-wrap fx-faqband__grid">
          <div>
            <p className="fx-label fx-label--ice">Questions</p>
            <h2 className="fx-h2">Snow removal{town ? ` in ${town.name}` : ""}, answered</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* 8. Quote */}
      <section id="quote" className="fx-sec fx-close" style={{ scrollMarginTop: "5rem" }}>
        <figure className="fx-close__bg" data-fx="parallax" data-speed="10" aria-hidden>
          <Image src={photos.snowRoad} alt="" fill sizes="100vw" />
        </figure>
        <div className="fx-wrap fx-close__grid">
          <div>
            <h2 className="fx-display fx-display--md" data-fx="lines">
              Get a seasonal quote{town ? ` in ${town.name}` : ""}
            </h2>
            <p className="fx-body fx-body--lg">
              Tell us about your property. We&apos;ll walk the site and send a written proposal for the season.
            </p>
            <a href={`tel:${site.phoneTel}`} className="fx-phone">
              {site.phoneDisplay}
            </a>
            <p className="fx-body">Serving Tiny Township, Midland, Tay and Penetanguishene.</p>
          </div>
          <div className="fx-formwrap">
            <ContactForm variant="snow" defaultTown={town?.name} title="Commercial snow quote" />
          </div>
        </div>
      </section>
    </div>
  );
}
