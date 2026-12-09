import type { Metadata } from "next";
import { CtaBand } from "@/components/site/CtaBand";
import { Film } from "@/components/site/Film";
import { Overlap } from "@/components/site/Layers";
import { PageHead } from "@/components/site/PageHead";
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
        title={"A Tiny Township crew with a designer's eye"}
        lede="Since 2004 we've been shaping shorelines, gardens and outdoor living spaces on Georgian Bay, with our own equipment and our own hands."
        image={photos.crewWalk}
        imageAlt="Stuart Thomas Construction crew on a residential project"
        crumbs={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]}
      />

      {/* 2. Story */}
      <section className="sx-section">
        <div className="sx-wrap">
          <Overlap
            image={{ src: photos.rockGarden, alt: "Armour stone rock garden under a pergola" }}
            inset={{ src: photos.loaderOperator, alt: "Operator in a loader cab on site" }}
            side="right"
            tone="paper"
            caption="Since 2004, Tiny Township"
          >
            <h2 className="sx-h2">More than landscaping</h2>
            <p className="sx-lede">
              Stuart Thomas Construction started with excavation and stone work in Tiny Township. That groundwork grew
              into complete outdoor spaces, designed in depth, where armour stone, planting, paths and gathering places
              come together as one.
            </p>
            <p className="sx-body" style={{ marginTop: "1rem" }}>
              Some projects are a set of waterfront stairs. Others are a season-long transformation of an entire
              property. The same crew handles it from the first dig to the final stone.
            </p>
          </Overlap>
        </div>
      </section>

      {/* 3. Featured + film */}
      <section className="sx-filmband">
        <div className="sx-wrap sx-filmband__inner">
          <div className="sx-filmband__panel">
            <p className="sx-kicker">On the cover of {press.magazine}, Summer 2025</p>
            <h2 className="sx-h2">{press.feature}</h2>
            <p className="sx-lede">{press.summary}</p>
          </div>
          <div className="sx-filmband__film">
            <Film src={photos.filmVideo} poster={photos.filmPoster} label="Watch a Tiny Township build" />
          </div>
        </div>
      </section>
      <CtaBand image={photos.gardenPath} imageAlt="Stepping-stone path through a wooded garden" />
    </>
  );
}
