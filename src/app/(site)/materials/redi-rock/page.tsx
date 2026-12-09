import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";
import { Kicker } from "@/components/site/Kicker";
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
        title={<>Engineered walls, <span className="sx-accent">natural look</span></>}
        lede="When drawings call for modular retaining, we install Redi-Rock systems supplied by The Sarjeant Co., with the same site prep and drainage we bring to natural stone."
        image={photos.riverRockDrive}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Redi-Rock", href: "/materials/redi-rock" },
        ]}
      />
      <section className="sx-section">
        <div className="sx-wrap sx-split">
          <div>
            <Kicker num="01">What we install</Kicker>
            <h2 className="sx-h2">Installer scope</h2>
            <ul className="sx-checks">
              {rediRockInstallerScope.map((s) => (
                <li key={s}>
                  <Check size={20} aria-hidden />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sx-partner" style={{ gridTemplateColumns: "1fr" }}>
            <div className="sx-partner__logos">
              <Image src={photos.rediRockLogo} alt="Redi-Rock" width={240} height={80} style={{ height: "3.5rem", width: "auto" }} />
              <Image src={photos.sarjeantLogo} alt="The Sarjeant Co." width={240} height={80} style={{ height: "3rem", width: "auto" }} />
            </div>
            <p className="sx-body">{rediRockAttribution.disclaimer}</p>
            <p className="sx-body" style={{ fontSize: "0.9rem" }}>{rediRockAttribution.supplierNote}</p>
          </div>
        </div>
      </section>
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker num="02">Systems</Kicker>
            <h2 className="sx-h2">Redi-Rock product lines</h2>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {rediRockProductLines.map((p) => (
              <div key={p.title} className="sx-sub">
                <h3 className="sx-h3">{p.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker num="03">Compare</Kicker>
            <h2 className="sx-h2">Armour stone or Redi-Rock?</h2>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {compare.map((c) => (
              <div key={c.title} className="sx-sub">
                <p className="sx-kicker" style={{ marginBottom: "0.75rem" }}>{c.eyebrow}</p>
                <h3 className="sx-h3">{c.title}</h3>
                <p className="sx-body" style={{ margin: "0.4rem 0 1rem", fontWeight: 600 }}>{c.tagline}</p>
                <ul className="sx-checks" style={{ marginTop: 0 }}>
                  {c.items.map((i) => (
                    <li key={i}>
                      <Check size={18} aria-hidden />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="resources" className="sx-section" style={{ paddingTop: 0 }}>
        <div className="sx-wrap">
          <div className="sx-head">
            <Kicker num="04">Resources</Kicker>
            <h2 className="sx-h2">Brochures</h2>
            <p className="sx-body">{rediRockAttribution.brochureLabel}</p>
          </div>
          <div className="sx-subs" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {rediRockBrochures.map((b) => (
              <a key={b.href} href={b.href} className="sx-sub" style={{ display: "block" }} target="_blank" rel="noopener">
                <span className="sx-sub__icon"><FileText size={20} aria-hidden /></span>
                <h3 className="sx-h3">{b.shortLabel}</h3>
                <p className="sx-body" style={{ margin: "0.5rem 0 0.75rem" }}>{b.description}</p>
                <span className="sx-link">Download PDF</span>
              </a>
            ))}
          </div>
          <p className="sx-body" style={{ marginTop: "2rem" }}>
            <a href={rediRockLinks.product} target="_blank" rel="noopener" className="sx-link">
              Redi-Rock website <ArrowRight size={16} aria-hidden />
            </a>{" "}
            &nbsp;{" "}
            <Link href="/services/armour-stone" className="sx-link">
              Natural armour stone <ArrowRight size={16} aria-hidden />
            </Link>
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
