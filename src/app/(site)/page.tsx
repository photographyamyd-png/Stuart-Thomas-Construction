import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { Kicker } from "@/components/site/Kicker";
import { ServiceCards } from "@/components/site/ServiceCards";
import { photos, press, processSteps } from "@/data/rebuild";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Waterfront Armour Stone & Landscape Design | Tiny Township & Georgian Bay",
  description:
    "Magazine-featured waterfront armour stone, landscape design and outdoor living spaces in Tiny Township, Wasaga Beach and Collingwood. Plus excavation and commercial snow removal. Free site visit.",
  path: "/",
});

/**
 * Home: 5 sections (see content guide).
 * 1 Cover · 2 Services index · 3 Featured work · 4 How we work · 5 Contact
 */
export default function HomePage() {
  return (
    <>
      {/* 1. Cover */}
      <section className="sx-cover sx-on-dark">
        <Image
          src={photos.beachArmour}
          alt="Armour stone terrace and steps above a Georgian Bay beach"
          fill
          preload
          sizes="100vw"
          className="sx-cover__img"
        />
        <div className="sx-cover__shade" aria-hidden />
        <div className="sx-wrap sx-cover__inner">
          <div className="sx-cover__copy">
            <h1 className="sx-cover__title">Waterfront stone &amp; garden living on Georgian Bay</h1>
            <p className="sx-cover__lede">
              Armour stone shorelines and complete outdoor living spaces, designed and built by one Tiny Township team
              since 2004.
            </p>
            <div className="sx-btn-row">
              <Link href="/contact#quote" className="sx-btn sx-btn--primary">
                Book a site visit
              </Link>
              <Link href="/projects" className="sx-btn sx-btn--ghost">
                See our work
              </Link>
            </div>
          </div>
          <Link href="#featured" className="sx-credit">
            <span className="sx-credit__img">
              <Image src={press.image} alt="" fill sizes="160px" />
            </span>
            <span className="sx-credit__text">
              <span className="sx-credit__mag">{press.magazine}</span>
              <span>Cover garden, Summer 2025</span>
            </span>
          </Link>
        </div>
      </section>

      {/* 2. Services */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <h2 className="sx-h2">From the first dig to the final stone</h2>
            <p className="sx-lede">
              Design, excavation, stone and planting under one roof, so nothing is lost between trades.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* 3. Featured work */}
      <section id="featured" className="sx-feature">
        <div className="sx-feature__hero sx-on-dark">
          <Image src={press.image} alt={press.imageAlt} fill sizes="100vw" />
          <div className="sx-feature__shade" aria-hidden />
          <div className="sx-wrap sx-feature__caption">
            <Kicker>On the cover of {press.magazine}, Summer 2025</Kicker>
            <h2 className="sx-h2">{press.feature}</h2>
            <p className="sx-lede">{press.summary}</p>
          </div>
        </div>

        <div className="sx-wrap sx-spread">
          <figure className="sx-spread__a">
            <Image src={photos.waterfrontPatio} alt="Stone patio and boulder beds facing the water" fill sizes="(min-width: 900px) 58vw, 100vw" />
          </figure>
          <figure className="sx-spread__b">
            <Image src={photos.stoneStairs} alt="Armour stone stair run set into a slope" fill sizes="(min-width: 900px) 34vw, 100vw" />
          </figure>
          <div className="sx-spread__text">
            <p className="sx-spread__label">Also featured inside</p>
            <ul className="sx-stories">
              {press.stories.slice(1).map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.note.replace(" · ", ", ")}</span>
                </li>
              ))}
            </ul>
            <Link href="/projects" className="sx-link">
              See the full gallery
            </Link>
          </div>
          <figure className="sx-spread__c">
            <Image src={photos.gardenPath} alt="Stepping-stone path through a wooded garden" fill sizes="(min-width: 900px) 58vw, 100vw" />
          </figure>
        </div>
      </section>

      {/* 4. How we work */}
      <section className="sx-section sx-section--forest">
        <div className="sx-wrap sx-process">
          <div className="sx-process__intro">
            <h2 className="sx-h2">One outdoor space can take a full season. We give it that.</h2>
            <p className="sx-lede">
              Signature builds run up to six months, with our own crew and machines from the first walk to the last
              planting.
            </p>
          </div>
          <ol className="sx-process__steps">
            {processSteps.map((s, i) => (
              <li key={s.title}>
                <span className="sx-process__num" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="sx-h3">{s.title}</h3>
                  <p className="sx-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Contact */}
      <section id="contact" className="sx-enquire">
        <div className="sx-enquire__media sx-on-dark">
          <Image src={photos.mossBoulders} alt="Moss-covered boulders and planting in a finished garden" fill sizes="(min-width: 960px) 45vw, 100vw" />
          <div className="sx-enquire__shade" aria-hidden />
          <div className="sx-enquire__over">
            <h2 className="sx-h2">Tell us about your property</h2>
            <p className="sx-lede">The first site visit is free. We&apos;ll walk the land with you and map out next steps.</p>
            <a className="sx-enquire__phone" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
            <p className="sx-body">Serving Tiny Township, Wasaga Beach and Collingwood.</p>
            <p className="sx-body">
              Commercial property?{" "}
              <Link href="/services/commercial-snow-removal">Get a snow removal quote</Link>
            </p>
          </div>
        </div>
        <div className="sx-enquire__form">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
