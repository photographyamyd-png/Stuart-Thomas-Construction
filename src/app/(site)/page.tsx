import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { Faq } from "@/components/site/Faq";
import { HoverList } from "@/components/fx/HoverList";
import { StickySteps } from "@/components/fx/StickySteps";
import { homeFaqs, photos, portfolio, press, serviceCover, serviceDisplayName, servicePitch } from "@/data/rebuild";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Waterfront Armour Stone & Landscape Design | Tiny Township & Georgian Bay",
  description:
    "Magazine-featured waterfront armour stone, landscape design and outdoor living spaces in Tiny Township, Wasaga Beach and Collingwood. Plus excavation and commercial snow removal. Free site visit.",
  path: "/",
});

const marquee = ["Armour stone", "Waterfront stairs", "Garden living", "Outdoor rooms", "Excavation", "Commercial snow"];

const steps = [
  {
    label: "Week one",
    title: "Walk the land",
    body: "We start on your property, not on a screen. The shoreline, the slope, where the light falls in the evening, how water moves after a storm, and how you actually want to live outside. The first visit is free.",
    image: photos.woodedPath,
    alt: "Path winding through a wooded Georgian Bay lot",
  },
  {
    label: "Design",
    title: "Design in depth",
    body: "Stone selection, levels, drainage, planting and the way each space connects to the next are worked out before a machine arrives. You see how the shoreline, stairs, terraces and gardens read as one place.",
    image: photos.gardenPath,
    alt: "Stepping-stone garden path through planting beds",
  },
  {
    label: "The build",
    title: "Build with patience",
    body: "Our own crew and our own excavators handle the digging, base, drainage and every stone. Signature projects are a full season of work, up to six months on one outdoor space, and we give it the time it needs.",
    image: photos.excavatorDig,
    alt: "Excavator and track loader working on a residential lot",
  },
  {
    label: "Hand-over",
    title: "Live in it",
    body: "Final grade, planting and finishing, then a walk-through together. What you are left with is a place built to be used and enjoyed for decades, through Georgian Bay ice, wind and freeze-thaw.",
    image: photos.waterfrontPatio,
    alt: "Finished stone patio facing the water",
  },
];

const places = [
  { href: "/areas/tiny-township", title: "Tiny Township", note: "Home base. Shorelines, forest lots and cottages.", image: photos.stoneStairs, alt: "Armour stone stairs in Tiny Township" },
  { href: "/areas/wasaga-beach", title: "Wasaga Beach", note: "Sandy lots, wind off the bay, waterfront patios.", image: photos.beachArmour, alt: "Armour stone above a beach" },
  { href: "/areas/collingwood", title: "Collingwood", note: "Retaining walls and gardens for slope and view.", image: photos.flagstoneYard, alt: "Flagstone path through a landscaped yard" },
  { href: "/services/commercial-snow-removal/midland", title: "Midland", note: "Commercial snow removal", image: photos.snowPush, alt: "Loader clearing snow" },
  { href: "/services/commercial-snow-removal/penetanguishene", title: "Penetanguishene", note: "Commercial snow removal", image: photos.snowLot, alt: "Commercial lot being cleared" },
  { href: "/services/commercial-snow-removal/tay", title: "Tay Township", note: "Commercial snow removal", image: photos.snowFleet, alt: "Loaders hauling snow" },
];

export default function HomePage() {
  const wall = portfolio.filter((p) => p.category !== "excavation").slice(0, 9);
  return (
    <div className="fx">
      {/* 1. Film hero */}
      <section className="fx-hero" data-fx="hero">
        <div className="fx-hero__media" data-fx-media>
          <video
            className="fx-hero__video"
            src="/video/garden-walk-720.mp4"
            poster="/images/garden-walk-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <div className="fx-hero__shade" />
        </div>
        <div className="fx-hero__copy fx-wrap" data-fx-copy>
          <p className="fx-label fx-label--brass">Design-build on Georgian Bay since 2004</p>
          <h1 className="fx-display" data-fx="lines">
            Waterfront stone and garden living on Georgian Bay
          </h1>
          <div className="fx-hero__row">
            <p className="fx-hero__lede" data-fx="rise" data-delay="0.5">
              Armour stone shorelines, stairs to the water and complete outdoor living spaces, designed and built by one
              Tiny Township crew.
            </p>
            <div className="fx-btns" data-fx="rise" data-delay="0.65">
              <Link href="/contact#quote" className="fx-btn fx-btn--brass">
                Book a site visit
              </Link>
              <Link href="/projects" className="fx-btn fx-btn--line">
                View the work
              </Link>
            </div>
          </div>
        </div>
        <Link href="#cover-garden" className="fx-hero__credit">
          <span className="fx-hero__credit-img">
            <Image src={press.image} alt="" fill sizes="96px" />
          </span>
          <span>
            <span className="fx-label">As seen on the cover</span>
            <em>{press.magazine}</em>, Summer 2025
          </span>
        </Link>
        <span className="fx-hero__cue" aria-hidden>
          Scroll
        </span>
      </section>

      {/* 2. Marquee */}
      <div className="fx-marquee" aria-hidden>
        <div className="fx-marquee__track">
          {[...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      {/* 3. Statement */}
      <section className="fx-sec fx-statement fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="30">Georgian Bay</span>
        <div className="fx-wrap fx-comp">
          <span className="fx-comp__plane" aria-hidden />
          <figure className="fx-img fx-comp__main" data-fx="reveal">
            <Image src={photos.beachArmour} alt="Armour stone terrace above a Georgian Bay beach" fill sizes="(min-width: 900px) 65vw, 100vw" />
          </figure>
          <figure className="fx-img fx-comp__small" data-fx="parallax" data-speed="16">
            <Image src={photos.mossBoulders} alt="Moss-covered boulders in a planted garden" fill sizes="(min-width: 900px) 25vw, 45vw" />
          </figure>
          <div className="fx-comp__card">
            <p className="fx-label fx-label--brass">The studio</p>
            <h2 className="fx-h2" data-fx="lines">Not a lawn crew. A studio for the water&apos;s edge.</h2>
            <p className="fx-statement__text">
              We design and build the places where Georgian Bay properties are lived in: armour stone shorelines that
              hold through ice and storm, stairs that carry you down to the water, and gardens composed over a full
              season until they look as if they were always there.
            </p>
          </div>
        </div>
        <div className="fx-wrap">
          <dl className="fx-facts">
            <div data-fx="rise">
              <dt>Founded</dt>
              <dd>2004, Tiny Township</dd>
            </div>
            <div data-fx="rise" data-delay="0.1">
              <dt>In print</dt>
              <dd>Cover of {press.magazine}, Summer 2025</dd>
            </div>
            <div data-fx="rise" data-delay="0.2">
              <dt>One crew</dt>
              <dd>Design, excavation, stone and planting</dd>
            </div>
            <div data-fx="rise" data-delay="0.3">
              <dt>Scale</dt>
              <dd>Signature builds run up to six months</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 4. Services: pinned horizontal scroller */}
      <section className="fx-hs" data-fx="hscroll" aria-label="Services">
        <div className="fx-hs__track" data-fx-track>
          <div className="fx-hs__intro">
            <p className="fx-label fx-label--brass">What we build</p>
            <h2 className="fx-h2">From the first dig to the final stone</h2>
            <p className="fx-body">
              Six disciplines, one crew. Nothing is lost between trades because there are no other trades: the people
              who dig your foundation are the people who set your last stone.
            </p>
          </div>
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="fx-card" data-tilt>
              <Image src={serviceCover[s.slug].src} alt={serviceCover[s.slug].alt} fill sizes="(min-width: 900px) 34vw, 85vw" />
              <span className="fx-card__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="fx-card__body">
                <span className="fx-card__title">{serviceDisplayName[s.slug]}</span>
                <span className="fx-card__text">{servicePitch[s.slug]}</span>
                <span className="fx-card__more">Explore the service</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured: the cover garden */}
      <section id="cover-garden" className="fx-sec fx-feature">
        <figure className="fx-feature__hero fx-img" data-fx="reveal">
          <Image src={press.image} alt={press.imageAlt} fill sizes="100vw" />
        </figure>
        <div className="fx-wrap fx-feature__grid">
          <div className="fx-feature__story">
            <p className="fx-label fx-label--brass">Featured work</p>
            <h2 className="fx-h2" data-fx="lines">
              The cover of the Georgian Bay Garden Tour
            </h2>
            <p className="fx-body fx-body--lg">
              When {press.magazine} magazine profiled gardens around Barrie, Orillia, Midland and Innisfil for its
              Summer 2025 issue, a Stuart Thomas garden became the cover: a stepping-stone path and river-rock bed
              winding through a forested lot, framed by moss, fern and natural stone.
            </p>
            <p className="fx-body">
              Two more of our projects were featured inside the same issue. Both are in Georgian Heights, and both show
              what we mean by building a place rather than installing a product.
            </p>
            <ul className="fx-stories">
              {press.stories.slice(1).map((s) => (
                <li key={s.title} data-fx="rise">
                  <h3>{s.title}</h3>
                  <p>{s.note.replace(" · ", ". ")}</p>
                </li>
              ))}
            </ul>
            <Link href="/projects" className="fx-btn fx-btn--line">
              See the full gallery
            </Link>
          </div>
          <div className="fx-feature__stack">
            <figure className="fx-img fx-feature__s1" data-fx="parallax" data-speed="8">
              <Image src={photos.woodedPath} alt="Stone path through a wooded garden" fill sizes="(min-width: 900px) 36vw, 90vw" />
            </figure>
            <figure className="fx-img fx-feature__s2" data-fx="parallax" data-speed="18">
              <Image src={photos.plantingBed} alt="Stone-edged planting bed" fill sizes="(min-width: 900px) 22vw, 50vw" />
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Process */}
      <section className="fx-sec fx-process">
        <div className="fx-wrap">
          <div className="fx-head">
            <p className="fx-label fx-label--brass">How a project unfolds</p>
            <h2 className="fx-h2" data-fx="lines">
              One outdoor space can take a full season. We give it that.
            </h2>
          </div>
          <StickySteps steps={steps} />
        </div>
      </section>

      {/* 7. Work wall with parallax columns */}
      <section className="fx-sec fx-wall fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="30">Stonework</span>
        <div className="fx-wrap">
          <div className="fx-head fx-head--split">
            <h2 className="fx-h2" data-fx="lines">
              Stone that reads as if it was always there
            </h2>
            <p className="fx-body">
              Every stone is chosen and placed by eye, for fit, scale and line. Underneath, the base, drainage and
              compaction are engineered so walls and terraces hold through ice push and freeze-thaw.
            </p>
          </div>
          <div className="fx-wall__cols">
            {[0, 1, 2].map((c) => (
              <div key={c} className="fx-wall__col" data-fx="parallax" data-speed={c === 1 ? -10 : 8}>
                {wall
                  .filter((_, i) => i % 3 === c)
                  .map((p) => (
                    <Link key={p.src} href="/projects" className="fx-img fx-wall__item">
                      <Image src={p.src} alt={p.title} fill sizes="(min-width: 900px) 30vw, 50vw" />
                      <span>{p.title}</span>
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Where we work */}
      <section className="fx-sec fx-places fx-has-ghost">
        <span className="fx-ghost" aria-hidden data-fx="parallax" data-speed="24">North Simcoe</span>
        <div className="fx-wrap">
          <div className="fx-head fx-head--split">
            <div>
              <p className="fx-label fx-label--brass">Where we work</p>
              <h2 className="fx-h2">South Georgian Bay and North Simcoe</h2>
            </div>
            <p className="fx-body">
              Stone, landscape and excavation projects from our base in Tiny Township to Wasaga Beach and Collingwood.
              In winter our loaders keep commercial properties open across Midland, Penetanguishene, Tay and Tiny.
            </p>
          </div>
          <HoverList items={places} />
        </div>
      </section>

      {/* 9. Questions */}
      <section className="fx-sec fx-faqband fx-light fx-has-ghost">
        <span className="fx-ghost fx-ghost--light" aria-hidden data-fx="parallax" data-speed="24">Answers</span>
        <div className="fx-wrap fx-faqband__grid">
          <div>
            <p className="fx-label fx-label--brass">Questions</p>
            <h2 className="fx-h2">Good to know before we meet</h2>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      {/* 10. Contact */}
      <section id="contact" className="fx-sec fx-close">
        <figure className="fx-close__bg" data-fx="parallax" data-speed="10" aria-hidden>
          <Image src={photos.stoneStairsSlope} alt="" fill sizes="100vw" />
        </figure>
        <div className="fx-wrap fx-close__grid">
          <div>
            <h2 className="fx-display fx-display--md" data-fx="lines">
              Let&apos;s walk your property
            </h2>
            <p className="fx-body fx-body--lg">
              The first site visit is free. We walk the land with you, talk through what is possible and map out the
              next steps, with no pressure.
            </p>
            <a href={`tel:${site.phoneTel}`} className="fx-phone">
              {site.phoneDisplay}
            </a>
            <p className="fx-body">
              Commercial property? <Link href="/services/commercial-snow-removal#quote">Get a snow removal quote</Link>
            </p>
          </div>
          <div className="fx-formwrap">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
