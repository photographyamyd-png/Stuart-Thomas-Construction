import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { Kicker } from "@/components/site/Kicker";
import { ServiceCards } from "@/components/site/ServiceCards";
import { homeFacts, photos, portfolio, press, processSteps } from "@/data/rebuild";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Waterfront Armour Stone & Landscape Design | Tiny Township & Georgian Bay",
  description:
    "Magazine-featured waterfront armour stone, landscape design and outdoor living spaces in Tiny Township, Wasaga Beach and Collingwood. Plus excavation and commercial snow removal. Free site visit.",
  path: "/",
});

/**
 * Home: 5 sections max (see content guide).
 * 1 Hero · 2 Services · 3 Featured work · 4 How we work · 5 Contact
 */
export default function HomePage() {
  const featured = portfolio.slice(0, 5);
  return (
    <>
      {/* 1. Hero */}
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
              Armour stone shorelines and complete outdoor living spaces, designed and built by one Tiny Township team
              since 2004.
            </p>
            <div className="sx-btn-row">
              <Link href="/contact#quote" className="sx-btn sx-btn--primary">
                Book a site visit <ArrowRight size={18} aria-hidden />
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

      {/* 2. Services */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker>What we build</Kicker>
              <h2 className="sx-h2">From the first dig to the final stone</h2>
            </div>
            <p className="sx-lede">Design, excavation, stone and planting under one roof, so nothing is lost between trades.</p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* 3. Featured work */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-press" style={{ marginBottom: "2rem" }}>
            <div className="sx-press__img">
              <Image src={press.image} alt={press.imageAlt} fill sizes="(min-width: 900px) 40vw, 90vw" />
            </div>
            <div>
              <Kicker>As featured in</Kicker>
              <p className="sx-press__mag">{press.magazine}</p>
              <p className="sx-body" style={{ marginTop: "0.5rem", fontWeight: 600 }}>
                {press.edition} · {press.feature}
              </p>
              <p className="sx-lede" style={{ fontSize: "1.05rem" }}>{press.summary}</p>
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
          <div className="sx-btn-row" style={{ justifyContent: "center" }}>
            <Link href="/projects" className="sx-link">
              View the full gallery <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. How we work */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker>How we work</Kicker>
            <h2 className="sx-h2">Designed in depth. Built with patience.</h2>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}>
            {processSteps.map((s, i) => (
              <div key={s.title} className="sx-sub">
                <span className="sx-sub__icon" style={{ fontWeight: 800 }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact */}
      <section id="contact" className="sx-section sx-section--ink sx-section--rounded" style={{ overflow: "hidden", marginBottom: "1.25rem" }}>
        <div className="sx-topo" aria-hidden />
        <div className="sx-wrap sx-contact" style={{ position: "relative" }}>
          <div>
            <Kicker>Start a conversation</Kicker>
            <h2 className="sx-h2">Tell us about your property</h2>
            <p className="sx-lede">The first site visit is free. We&apos;ll walk the land with you and map out next steps.</p>
            <ul className="sx-nap">
              <li>
                <span className="sx-nap__icon"><Phone size={20} aria-hidden /></span>
                <div>
                  <small>Call</small>
                  <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="sx-nap__icon"><MapPin size={20} aria-hidden /></span>
                <div>
                  <small>Serving</small>
                  <strong>Tiny Township, Wasaga Beach &amp; Collingwood</strong>
                </div>
              </li>
            </ul>
            <p className="sx-body" style={{ marginTop: "1.5rem" }}>
              Commercial property?{" "}
              <Link href="/services/commercial-snow-removal" style={{ color: "#fff", textDecoration: "underline" }}>
                Get a snow removal quote
              </Link>
              .
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
