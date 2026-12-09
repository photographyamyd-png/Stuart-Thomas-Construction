import Image from "next/image";
import Link from "next/link";
import { Check, Clock, MapPin, Phone, ShieldCheck, Snowflake, Tractor } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { Faq } from "./Faq";
import { Kicker } from "./Kicker";
import { PageHead } from "./PageHead";
import { getServiceBySlug } from "@/data/services";
import { photos, serviceGallery } from "@/data/rebuild";
import { site } from "@/data/site";
import { snowTowns, type SnowTown } from "@/data/snow-towns";

const strengths = [
  { icon: Clock, title: "24/7 storm response", body: "Crews respond as storms develop, day or night, so your lot is open before staff arrive." },
  { icon: Tractor, title: "Heavy equipment", body: "Loaders and plow equipment sized for factory yards, plazas and truck courts." },
  { icon: ShieldCheck, title: "Commercial liability insured", body: "Fully insured for commercial and industrial properties." },
  { icon: MapPin, title: "Local to North Simcoe", body: "Based in Tiny Township, minutes from Midland, Penetanguishene and Tay." },
];

/** Shared layout for the main snow page and each town landing page. */
export function SnowPage({ town }: { town?: SnowTown }) {
  const service = getServiceBySlug("commercial-snow-removal")!;
  const where = town ? town.inName : "Midland, Penetanguishene, Tay & Tiny Township";
  const base = "/services/commercial-snow-removal";
  const localTown: SnowTown | undefined = town;
  const faqs = town ? [...town.faqs, ...service.faqs.slice(0, 2)] : service.faqs;

  return (
    <>
      <PageHead
        kicker={town ? `Commercial snow removal · ${town.name}, ON` : "Commercial & industrial snow removal"}
        title={
          <>
            Commercial snow removal in <span className="sx-accent">{where}</span>
          </>
        }
        lede={
          town
            ? town.intro
            : "Plowing, salting, sanding, walkway clearing, loading docks and snow haul-outs for factories, warehouses, offices and retail lots across North Simcoe. 24/7 storm response, all winter."
        }
        image={town ? photos.snowNight : photos.snowHero}
        imageAlt="Commercial snow plowing equipment at work"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: "Commercial snow removal", href: base },
          ...(town ? [{ name: town.name, href: `${base}/${town.slug}` }] : []),
        ]}
      >
        <div className="sx-btn-row">
          <a href="#quote" className="sx-btn sx-btn--primary">
            Request a commercial quote
          </a>
          <a href={`tel:${site.phoneTel}`} className="sx-btn sx-btn--ghost">
            <Phone size={18} aria-hidden /> {site.phoneDisplay}
          </a>
        </div>
        {!town ? (
          <ul className="sx-chips" aria-label="Towns we cover">
            {snowTowns.map((t) => (
              <li key={t.slug}>
                <Link href={`${base}/${t.slug}`}>{t.name}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </PageHead>

      {town ? (
        <>
      {/* Properties + photo */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap sx-split">
          <div className="sx-winter__media" style={{ minHeight: "26rem" }}>
            <Image src={serviceGallery["commercial-snow-removal"][1].src} alt="Loaders ready for commercial snow clearing" fill sizes="(min-width: 960px) 45vw, 90vw" />
          </div>
          <div>
            <Kicker>{localTown ? `${localTown.name}, Ontario` : "Who we serve"}</Kicker>
            <h2 className="sx-h2">{localTown ? `Snow removal built for ${localTown.name}` : "Built for businesses that can't close"}</h2>
            {localTown ? <p className="sx-lede">{localTown.local}</p> : null}
            <ul className="sx-checks">
              {(localTown ? localTown.propertyFocus : ["Factories & manufacturing", "Warehouses & logistics", "Offices & medical buildings", "Retail plazas & restaurants", "Industrial yards & truck courts"]).map((p) => (
                <li key={p}>
                  <Check size={20} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {!localTown ? (
              <div className="sx-reasons" style={{ marginTop: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                {strengths.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="sx-reason" style={{ padding: "1.25rem" }}>
                    <span className="sx-reason__icon"><Icon size={20} aria-hidden /></span>
                    <h3 className="sx-h3">{title}</h3>
                    <p className="sx-body" style={{ marginTop: "0.4rem", fontSize: "0.95rem" }}>{body}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {localTown ? (
              <>
                <p className="sx-body" style={{ marginTop: "1.75rem", fontWeight: 600 }}>Areas we cover in and around {localTown.name}:</p>
                <ul className="sx-chips">
                  {localTown.communities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker>Winter services</Kicker>
              <h2 className="sx-h2">Snow and ice control services</h2>
            </div>
            <p className="sx-lede">
              Commercial and industrial properties only. We don&apos;t plow residential driveways, so our crews stay focused on keeping businesses open.
            </p>
          </div>
          <div className="sx-subs">
            {service.subServices.map((s) => (
              <div key={s.title} className="sx-sub">
                <span className="sx-sub__icon"><Snowflake size={20} aria-hidden /></span>
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        </>
      ) : (
        <>
      {/* Services */}
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-head sx-head--split">
            <div>
              <Kicker>Winter services</Kicker>
              <h2 className="sx-h2">Snow and ice control services</h2>
            </div>
            <p className="sx-lede">
              Commercial and industrial properties only. We don&apos;t plow residential driveways, so our crews stay focused on keeping businesses open.
            </p>
          </div>
          <div className="sx-subs">
            {service.subServices.map((s) => (
              <div key={s.title} className="sx-sub">
                <span className="sx-sub__icon"><Snowflake size={20} aria-hidden /></span>
                <h3 className="sx-h3">{s.title}</h3>
                <p className="sx-body" style={{ marginTop: "0.5rem" }}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties + photo */}
      <section className="sx-section sx-section--mist sx-section--rounded">
        <div className="sx-wrap sx-split">
          <div className="sx-winter__media" style={{ minHeight: "26rem" }}>
            <Image src={serviceGallery["commercial-snow-removal"][1].src} alt="Loaders ready for commercial snow clearing" fill sizes="(min-width: 960px) 45vw, 90vw" />
          </div>
          <div>
            <Kicker>{localTown ? `${localTown.name}, Ontario` : "Who we serve"}</Kicker>
            <h2 className="sx-h2">{localTown ? `Snow removal built for ${localTown.name}` : "Built for businesses that can't close"}</h2>
            {localTown ? <p className="sx-lede">{localTown.local}</p> : null}
            <ul className="sx-checks">
              {(localTown ? localTown.propertyFocus : ["Factories & manufacturing", "Warehouses & logistics", "Offices & medical buildings", "Retail plazas & restaurants", "Industrial yards & truck courts"]).map((p) => (
                <li key={p}>
                  <Check size={20} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            {!localTown ? (
              <div className="sx-reasons" style={{ marginTop: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                {strengths.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="sx-reason" style={{ padding: "1.25rem" }}>
                    <span className="sx-reason__icon"><Icon size={20} aria-hidden /></span>
                    <h3 className="sx-h3">{title}</h3>
                    <p className="sx-body" style={{ marginTop: "0.4rem", fontSize: "0.95rem" }}>{body}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {localTown ? (
              <>
                <p className="sx-body" style={{ marginTop: "1.75rem", fontWeight: 600 }}>Areas we cover in and around {localTown.name}:</p>
                <ul className="sx-chips">
                  {localTown.communities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </section>

        </>
      )}

      {/* FAQ */}
      <section className="sx-section">
        <div className="sx-wrap sx-split" style={{ alignItems: "start" }}>
          <div>
            <Kicker>FAQ</Kicker>
            <h2 className="sx-h2">Snow removal questions</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="sx-section sx-section--ink sx-section--rounded" style={{ overflow: "hidden", marginBottom: "1.25rem", scrollMarginTop: "6rem" }}>
        <div className="sx-topo" aria-hidden />
        <div className="sx-wrap sx-contact" style={{ position: "relative" }}>
          <div>
            <Kicker>Seasonal contracts</Kicker>
            <h2 className="sx-h2">Get a commercial snow quote{town ? ` in ${town.name}` : ""}</h2>
            <p className="sx-lede">
              Tell us about your property. We&apos;ll arrange a site walkthrough and send a written proposal for the season.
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
                <span className="sx-nap__icon"><MapPin size={20} aria-hidden /></span>
                <div>
                  <small>Serving</small>
                  <strong>Tiny Township, Midland, Tay &amp; Penetanguishene</strong>
                </div>
              </li>
            </ul>
            {town ? (
              <p className="sx-body" style={{ marginTop: "1.5rem" }}>
                Also serving{" "}
                {snowTowns
                  .filter((t) => t.slug !== town.slug)
                  .map((t, i, arr) => (
                    <span key={t.slug}>
                      <Link href={`${base}/${t.slug}`} style={{ color: "#fff", textDecoration: "underline" }}>{t.name}</Link>
                      {i < arr.length - 1 ? ", " : ". "}
                    </span>
                  ))}
                <Link href={base} style={{ color: "#fff", textDecoration: "underline" }}>All snow services</Link>
              </p>
            ) : null}
          </div>
          <ContactForm variant="snow" defaultTown={town?.name} title="Commercial snow quote" />
        </div>
      </section>
    </>
  );
}
