import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { FaqSplit } from "@/components/site/Layers";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { homeFaqs, photos } from "@/data/rebuild";
import { site } from "@/data/site";
import { buildBreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Free Site Visit | Tiny Township",
  description:
    "Book a free site visit with Stuart Thomas Construction. Waterfront stone, landscape design, outdoor living and excavation in Tiny Township, Wasaga Beach and Collingwood. Call (705) 727-7308.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLdScript data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHead
        kicker="Contact"
        title={"Let's walk your property"}
        lede="The first site visit is free. Tell us a little about the property and what you're dreaming of, and we'll be in touch within one business day."
        image={photos.flagstoneYard}
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}
      />
      {/* 2. Form layered over a full-bleed photo */}
      <section id="quote" className="sx-duo" style={{ scrollMarginTop: "5rem" }}>
        <span id="contact" />
        <Image src={photos.stoneStairsSlope} alt="" fill sizes="100vw" className="sx-duo__img" />
        <div className="sx-wrap sx-duo__inner">
          <div className="sx-duo__info sx-on-dark">
            <h2 className="sx-h2">Talk to the team that will build it</h2>
            <a className="sx-enquire__phone" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
            <dl className="sx-facts">
              <div>
                <dt>Based in</dt>
                <dd>{site.address.area}, Ontario</dd>
              </div>
              <div>
                <dt>We build in</dt>
                <dd>Tiny Township, Wasaga Beach and Collingwood</dd>
              </div>
              <div>
                <dt>Reply time</dt>
                <dd>Within one business day</dd>
              </div>
            </dl>
            <p className="sx-body">
              Commercial property? <Link href="/services/commercial-snow-removal#quote">Use the snow quote form</Link>
            </p>
          </div>
          <div className="sx-duo__form">
            <ContactForm title="Request a site visit" />
          </div>
        </div>
      </section>

      {/* 3. FAQ */}
      <FaqSplit image={{ src: photos.firePit, alt: "Gravel patio with fire pit and stone border" }} title="Good to know" items={homeFaqs} />
    </>
  );
}
