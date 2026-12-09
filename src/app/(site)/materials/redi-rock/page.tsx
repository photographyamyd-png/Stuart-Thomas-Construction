import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Ledger, Overlap } from "@/components/site/Layers";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { photos } from "@/data/rebuild";
import {
  rediRockAttribution,
  rediRockBrochures,
  rediRockComparison,
  rediRockInstallerScope,
  rediRockProductLines,
  rediRockLinks,
} from "@/data/redi-rock";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Redi-Rock Installation | Tiny Township & South Georgian Bay",
  description:
    "Stuart Thomas Construction installs Redi-Rock retaining and freestanding wall systems supplied by The Sarjeant Co. across Tiny Township and South Georgian Bay.",
  path: "/materials/redi-rock",
});

export default function RediRockPage() {
  const compare = [rediRockComparison.natural, rediRockComparison.engineered];
  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Redi-Rock", path: "/materials/redi-rock" },
        ])}
      />
      <PageHead
        kicker="Redi-Rock installation"
        title={"Engineered walls, natural look"}
        lede="When drawings call for modular retaining, we install Redi-Rock systems supplied by The Sarjeant Co., with the same site prep and drainage we bring to natural stone."
        image={photos.riverRockDrive}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Redi-Rock", href: "/materials/redi-rock" },
        ]}
      />
      {/* 2. Installer scope */}
      <section className="sx-section">
        <div className="sx-wrap">
          <Overlap
            image={{ src: photos.gradedPad, alt: "Graded and compacted base prepared for a wall" }}
            inset={{ src: photos.excavatorGravel, alt: "Excavator placing gravel base" }}
            side="right"
            tone="paper"
          >
            <h2 className="sx-h2">What we install</h2>
            <ul className="sx-biglist sx-biglist--ink">
              {rediRockInstallerScope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="sx-logos">
              <Image src={photos.rediRockLogo} alt="Redi-Rock" width={240} height={80} />
              <Image src={photos.sarjeantLogo} alt="The Sarjeant Co." width={240} height={80} />
            </div>
            <p className="sx-body sx-panel__foot">{rediRockAttribution.disclaimer}</p>
          </Overlap>
        </div>
      </section>

      {/* 3. Systems and comparison */}
      <section className="sx-section sx-section--forest">
        <div className="sx-wrap">
          <h2 className="sx-h2" style={{ color: "#fff", maxWidth: "18ch" }}>Redi-Rock product lines</h2>
          <div style={{ marginTop: "2.5rem" }}>
            <Ledger cols={3} items={rediRockProductLines.map((p) => ({ title: p.title, body: p.description }))} />
          </div>
          <div className="sx-versus">
            {compare.map((c, i) => (
              <div key={c.title} className={`sx-versus__col${i === 0 ? " sx-on-dark" : ""}`}>
                {i === 0 ? (
                  <Image src={photos.boulderWall} alt="Natural armour stone wall beside a deck" fill sizes="(min-width: 900px) 50vw, 100vw" className="sx-versus__img" />
                ) : null}
                <div className="sx-versus__body">
                  <p className="sx-versus__eyebrow">{c.eyebrow}</p>
                  <h3 className="sx-h2">{c.title}</h3>
                  <p className="sx-body" style={{ margin: "0.5rem 0 1.25rem", fontWeight: 600 }}>{c.tagline}</p>
                  <ul className="sx-ticks">
                    {c.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Resources */}
      <section id="resources" className="sx-section">
        <div className="sx-wrap sx-docs">
          <div>
            <h2 className="sx-h2">Brochures</h2>
            <p className="sx-lede">{rediRockAttribution.brochureLabel}</p>
            <div className="sx-btn-row">
              <Link href="/contact#quote" className="sx-btn sx-btn--green">Book a site visit</Link>
              <a href={rediRockLinks.product} target="_blank" rel="noopener" className="sx-btn sx-btn--outline">
                Redi-Rock website
              </a>
            </div>
          </div>
          <ul className="sx-docs__list">
            {rediRockBrochures.map((b) => (
              <li key={b.href}>
                <a href={b.href} target="_blank" rel="noopener">
                  <strong>{b.shortLabel}</strong>
                  <span>{b.description}</span>
                  <em>Download PDF</em>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
