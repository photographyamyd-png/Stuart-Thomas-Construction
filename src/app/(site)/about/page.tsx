import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/site/CtaBand";
import { Film } from "@/components/site/Film";
import { Kicker } from "@/components/site/Kicker";
import { PageHead } from "@/components/site/PageHead";
import { Reveal } from "@/components/site/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos, press } from "@/data/rebuild";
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
            <Kicker>Our story</Kicker>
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

      {/* 3. Featured + film */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker>As featured in {press.magazine}</Kicker>
              <h2 className="sx-h2">{press.feature}</h2>
            </div>
            <p className="sx-lede">{press.summary}</p>
          </div>
          <Film src={photos.filmVideo} poster={photos.filmPoster} label="Watch a Tiny Township build" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
