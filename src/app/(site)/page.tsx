import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Droplets, HardHat, Mountain, Phone, Ruler, Snowflake } from "lucide-react";
import { Faq } from "@/components/site/Faq";
import { Film } from "@/components/site/Film";
import { Kicker } from "@/components/site/Kicker";
import { Reveal } from "@/components/site/Reveal";
import { ServiceCards } from "@/components/site/ServiceCards";
import { ContactForm } from "@/components/site/ContactForm";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { areas } from "@/data/areas";
import { media } from "@/data/media";
import { homeFacts, homeFaqs, photos, portfolio, press, processSteps, whyUs } from "@/data/rebuild";
import { site } from "@/data/site";
import { snowTowns } from "@/data/snow-towns";
import { buildFaqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Waterfront Armour Stone & Landscape Design | Tiny Township & Georgian Bay",
  description:
    "Magazine-featured waterfront armour stone, landscape design and outdoor living spaces in Tiny Township, Wasaga Beach and Collingwood. Plus excavation and commercial snow removal. Free site visit.",
  path: "/",
});

const reasonIcons = [Mountain, Droplets, HardHat, Ruler];

export default function HomePage() {
  const featured = portfolio.slice(0, 5);
  return (
    <>
      <JsonLdScript data={buildFaqJsonLd([...homeFaqs])} />

      {/* Hero */}
      <section className="sx-hero sx-on-dark">
        <div className="sx-hero__media">
          <Image src={photos.heroPoster} alt="Finished garden with river rock bed and flagstone path in Tiny Township" fill preload sizes="100vw" />
        </div>
        <div className="sx-hero__shade" aria-hidden />
        <div className="sx-wrap sx-hero__content">
          <div className="sx-hero__copy">
            <p className="sx-hero__tagline">Landscape · Build · Elevate</p>
            <h1 className="sx-h1">
              Waterfront stone &amp; garden living on <span className="sx-accent">Georgian Bay</span>
            </h1>
            <p className="sx-lede">
              Armour stone shorelines, landscape design and complete outdoor living spaces, designed in depth and built
              by one Tiny Township team. As featured on the cover of {press.magazine} magazine.
            </p>
            <div className="sx-btn-row">
              <Link href="/contact#quote" className="sx-btn sx-btn--primary">
                Book a free site visit <ArrowRight size={18} aria-hidden />
              </Link>
              <Link href="/projects" className="sx-btn sx-btn--ghost">
                See our work
              </Link>
            </div>
          </div>
          <div className="sx-hero__facts">
            {homeFacts.map((f) => (
              <div key={f.value} className="sx-hero__fact">
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="sx-section">
        <div className="sx-wrap sx-split">
          <Reveal>
            <div className="sx-stack">
              <div className="sx-stack__main">
                <Image src={photos.beachArmour} alt="Armour stone steps leading down to a Georgian Bay beach" fill sizes="(min-width: 960px) 45vw, 90vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="sx-stack__inset">
                <Image src={photos.mossBoulders} alt="Moss-covered boulders and planting in a woodland garden" fill sizes="(min-width: 960px) 22vw, 45vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="sx-stack__badge">
                <strong>2004</strong>
                Building on the Bay
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Kicker num="01">Yard to water</Kicker>
            <h2 className="sx-h2">
              Outdoor spaces that feel like they <span className="paper-accent sx-paper-accent">were always there</span>
            </h2>
            <p className="sx-lede">
              This isn&apos;t weekend landscaping. A signature Stuart Thomas project can be a season-long build of a
              single outdoor space: shoreline armour stone, stairs to the water, terraces, gardens and gathering places,
              composed as one design and built to last generations.
            </p>
            <ul className="sx-checks">
              {[
                "Waterfront armour stone and shoreline stairs",
                "Complete garden living spaces, designed in depth",
                "Our own excavation crew and equipment on every build",
              ].map((t) => (
                <li key={t}>
                  <Check size={20} aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="sx-btn-row">
              <Link href="/about" className="sx-link">
                Our story <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker num="02">What we build</Kicker>
              <h2 className="sx-h2">From the first dig to the final stone</h2>
            </div>
            <p className="sx-lede">
              Six services, one team. Design, excavation, stone and planting stay under one roof, so nothing gets lost
              between trades.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* Press */}
      <section className="sx-section">
        <div className="sx-wrap">
          <Reveal>
            <div className="sx-press">
              <div className="sx-press__img">
                <Image src={press.image} alt={press.imageAlt} fill sizes="(min-width: 900px) 40vw, 90vw" />
              </div>
              <div>
                <Kicker num="03">As featured in</Kicker>
                <p className="sx-press__mag">{press.magazine}</p>
                <p className="sx-body" style={{ marginTop: "0.5rem", fontWeight: 600 }}>
                  {press.edition} · {press.feature}
                </p>
                <p className="sx-lede" style={{ fontSize: "1.05rem" }}>{press.summary}</p>
                <div className="sx-press__stories">
                  {press.stories.map((s) => (
                    <div key={s.title} className="sx-press__story">
                      <strong>{s.title}</strong>
                      <span>{s.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="sx-section sx-section--ink sx-section--rounded" style={{ overflow: "hidden" }}>
        <div className="sx-topo" aria-hidden />
        <div className="sx-wrap" style={{ position: "relative" }}>
          <div className="sx-head sx-head--split">
            <div>
              <Kicker num="04">How we work</Kicker>
              <h2 className="sx-h2">Designed in depth. Built with patience.</h2>
            </div>
            <p className="sx-lede">
              Great outdoor spaces take time. Here&apos;s what working with us looks like, from the first walk on site to
              the day you sit down in your new space.
            </p>
          </div>
          <ol className="sx-steps">
            {processSteps.map((s, i) => (
              <li key={s.title} className="sx-step">
                <span className="sx-step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.6rem" }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker num="05">Recent work</Kicker>
              <h2 className="sx-h2">Stone, gardens &amp; shoreline</h2>
            </div>
            <div>
              <p className="sx-lede" style={{ marginBottom: "1.25rem" }}>
                A look at recent projects across Tiny Township and the South Georgian Bay shoreline.
              </p>
              <Link href="/projects" className="sx-link">
                View the full gallery <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
          <div className="sx-mosaic">
            {featured.map((p) => (
              <Link key={p.src} href="/projects" className="sx-tile">
                <Image src={p.src} alt={p.title} fill sizes="(min-width: 900px) 25vw, 50vw" />
                <span className="sx-tile__cap">{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap sx-split">
          <div>
            <Kicker num="06">Why Stuart Thomas</Kicker>
            <h2 className="sx-h2">Beautiful on top. Engineered underneath.</h2>
            <p className="sx-lede">
              Georgian Bay is a tough place to build: ice push, wind off the water and freeze-thaw. Every project is
              planned for it, so the beauty lasts.
            </p>
            <div className="sx-btn-row">
              <Link href="/contact#quote" className="sx-btn sx-btn--green">
                Start your project
              </Link>
            </div>
          </div>
          <div className="sx-reasons">
            {whyUs.map((w, i) => {
              const Icon = reasonIcons[i] ?? Mountain;
              return (
                <div key={w.title} className="sx-reason">
                  <span className="sx-reason__icon"><Icon size={22} aria-hidden /></span>
                  <h3 className="sx-h3">{w.title}</h3>
                  <p className="sx-body" style={{ marginTop: "0.5rem" }}>{w.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Film */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head" style={{ textAlign: "center", justifyItems: "center" }}>
            <Kicker>On site</Kicker>
            <h2 className="sx-h2">Watch a Tiny Township build</h2>
          </div>
          <Film src={photos.filmVideo} poster={photos.filmPoster} label="Play the film" />
        </div>
      </section>

      {/* Areas */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker num="07">Where we work</Kicker>
              <h2 className="sx-h2">Rooted in Tiny Township</h2>
            </div>
            <p className="sx-lede">
              Landscape and stone projects across the South Georgian Bay shoreline, and commercial snow removal across
              North Simcoe.
            </p>
          </div>
          <div className="sx-areas">
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="sx-area">
                <div className="sx-area__img">
                  <Image src={media.areaHeroes[a.slug]} alt={`Stone and landscape work in ${a.name}`} fill sizes="(min-width: 900px) 33vw, 100vw" />
                </div>
                <div className="sx-area__body">
                  <h3 className="sx-h3">{a.name}</h3>
                  <p className="sx-body">{a.intro[0]}</p>
                  <span className="sx-link">
                    {a.name} projects <ArrowRight size={16} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Winter */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-section--bay" style={{ borderRadius: "var(--sx-radius)", overflow: "hidden", position: "relative" }}>
            <div className="sx-split sx-split--reverse" style={{ padding: "clamp(1.5rem, 4vw, 3.5rem)", gap: "clamp(2rem, 4vw, 3.5rem)" }}>
              <div className="sx-winter__media">
                <Image src={photos.snowHero} alt="Loader clearing snow on a commercial parking lot" fill sizes="(min-width: 960px) 45vw, 90vw" />
              </div>
              <div className="sx-on-dark">
                <Kicker>
                  <Snowflake size={14} aria-hidden /> Winter service
                </Kicker>
                <h2 className="sx-h2">Commercial snow removal, 24/7</h2>
                <p className="sx-lede">
                  Plowing, salting, walkways, loading docks and haul-outs for factories, warehouses, offices and retail
                  lots. Commercial and industrial properties only.
                </p>
                <ul className="sx-chips">
                  {snowTowns.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/services/commercial-snow-removal/${t.slug}`}>{t.name}</Link>
                    </li>
                  ))}
                </ul>
                <div className="sx-btn-row">
                  <Link href="/services/commercial-snow-removal#quote" className="sx-btn sx-btn--primary">
                    Get a commercial quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sx-section" style={{ paddingTop: 0 }}>
        <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
          <div>
            <Kicker>Questions</Kicker>
            <h2 className="sx-h2">Good to know</h2>
            <p className="sx-lede">
              Still wondering about something? Call{" "}
              <a href={`tel:${site.phoneTel}`} style={{ fontWeight: 700, color: "var(--sx-forest)" }}>
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="sx-section sx-section--ink sx-section--rounded" style={{ overflow: "hidden", marginBottom: "1.25rem" }}>
        <div className="sx-topo" aria-hidden />
        <div className="sx-wrap sx-contact" style={{ position: "relative" }}>
          <div>
            <Kicker>Start a conversation</Kicker>
            <h2 className="sx-h2">Tell us about your property</h2>
            <p className="sx-lede">
              The first site visit is free. We&apos;ll walk the land with you, talk through ideas and map out next steps.
            </p>
            <ul className="sx-nap">
              <li>
                <span className="sx-nap__icon"><Phone size={20} aria-hidden /></span>
                <div>
                  <small>Call</small>
                  <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="sx-nap__icon"><Mountain size={20} aria-hidden /></span>
                <div>
                  <small>Based in</small>
                  <strong>{site.address.area}, Ontario</strong>
                </div>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
