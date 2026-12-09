import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Kicker } from "@/components/site/Kicker";
import { PageHead } from "@/components/site/PageHead";
import { Reveal } from "@/components/site/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos, press, processSteps, whyUs } from "@/data/rebuild";
import { site } from "@/data/site";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us | Tiny Township Stone & Landscape Builders Since 2004",
  description: `${site.name} has been building waterfront stone and outdoor living spaces on Georgian Bay since 2004. Featured in ${press.magazine} magazine.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLdScript data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHead
        kicker="About us"
        title={<>A Tiny Township crew with a <span className="sx-accent">designer&apos;s eye</span></>}
        lede="Since 2004 we've been shaping shorelines, gardens and outdoor living spaces on Georgian Bay, with our own equipment and our own hands."
        image={photos.crewWalk}
        imageAlt="Stuart Thomas Construction crew on a residential project"
        crumbs={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]}
      />

      <section className="sx-section">
        <div className="sx-wrap sx-split">
          <Reveal>
            <Kicker num="01">Our story</Kicker>
            <h2 className="sx-h2">More than landscaping</h2>
            <p className="sx-lede">
              Stuart Thomas Construction started with excavation and stone work in Tiny Township. Over the years, that
              groundwork grew into something bigger: complete outdoor spaces, designed in depth, where armour stone,
              planting, paths and gathering places come together as one.
            </p>
            <p className="sx-lede">
              Some projects are a set of waterfront stairs. Others are a season-long transformation of an entire property.
              Either way, the same crew handles it from the first dig to the final stone, and we take the time to get it
              right.
            </p>
            <p className="sx-lede">
              Our gardens have been featured in <strong>{press.magazine}</strong> magazine&apos;s {press.feature}, including
              the cover of the {press.edition.split(" · ")[0]} issue.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="sx-stack">
              <div className="sx-stack__main">
                <Image src={photos.loaderOperator} alt="Operator in a loader cab on site" fill sizes="(min-width: 960px) 45vw, 90vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="sx-stack__inset">
                <Image src={photos.rockGarden} alt="Armour stone rock garden" fill sizes="(min-width: 960px) 22vw, 45vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="sx-stack__badge">
                <strong>2004</strong>
                Based in Tiny Township
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker num="02">What we stand for</Kicker>
            <h2 className="sx-h2">How we build</h2>
          </div>
          <div className="sx-reasons" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {whyUs.map((w) => (
              <div key={w.title} className="sx-reason">
                <h3 className="sx-h3">{w.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker num="03">Working together</Kicker>
              <h2 className="sx-h2">What to expect</h2>
            </div>
            <Link href="/projects" className="sx-link" style={{ justifySelf: "start" }}>
              See finished projects <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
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
      <CtaBand />
    </>
  );
}
