import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, Snowflake } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { Kicker } from "@/components/site/Kicker";
import { PageHead } from "@/components/site/PageHead";
import { JsonLdScript } from "@/components/seo/JsonLd";
import { homeFaqs, photos } from "@/data/rebuild";
import { Faq } from "@/components/site/Faq";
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
        title={<>Let&apos;s walk your <span className="sx-accent">property</span></>}
        lede="The first site visit is free. Tell us a little about the property and what you're dreaming of, and we'll be in touch within one business day."
        image={photos.flagstoneYard}
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}
      />
      <section id="quote" className="sx-section" style={{ scrollMarginTop: "6rem" }}>
        <span id="contact" />
        <div className="sx-wrap sx-contact">
          <div>
            <Kicker>Get in touch</Kicker>
            <h2 className="sx-h2">Talk to the team that will build it</h2>
            <ul className="sx-nap" style={{ color: "var(--sx-ink)" }}>
              {[
                { icon: Phone, label: "Call", value: <a href={`tel:${site.phoneTel}`} style={{ color: "var(--sx-ink)" }}>{site.phoneDisplay}</a> },
                { icon: MapPin, label: "Based in", value: <strong style={{ color: "var(--sx-ink)" }}>{site.address.area}, Ontario</strong> },
                { icon: Clock, label: "Reply time", value: <strong style={{ color: "var(--sx-ink)" }}>Within one business day</strong> },
              ].map(({ icon: Icon, label, value }) => (
                <li key={label}>
                  <span className="sx-nap__icon" style={{ color: "var(--sx-forest)" }}><Icon size={20} aria-hidden /></span>
                  <div>
                    <small style={{ color: "var(--sx-granite)" }}>{label}</small>
                    {value}
                  </div>
                </li>
              ))}
            </ul>
            <div className="sx-sub" style={{ marginTop: "2rem" }}>
              <span className="sx-sub__icon"><Snowflake size={20} aria-hidden /></span>
              <h3 className="sx-h3">Need commercial snow removal?</h3>
              <p className="sx-body" style={{ margin: "0.5rem 0 1rem" }}>Use the dedicated commercial quote form for faster pricing.</p>
              <Link href="/services/commercial-snow-removal#quote" className="sx-link">Commercial snow quote</Link>
            </div>
          </div>
          <div style={{ boxShadow: "none" }}>
            <ContactForm title="Request a site visit" />
          </div>
        </div>
      </section>

      {/* 3. FAQ */}
      <section className="sx-section sx-section--mist sx-section--rounded" style={{ marginBottom: "1.25rem" }}>
        <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
          <div>
            <Kicker>Questions</Kicker>
            <h2 className="sx-h2">Good to know</h2>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>
    </>
  );
}
