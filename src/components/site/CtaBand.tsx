import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/rebuild";
import { site } from "@/data/site";

/** Closing call to action: full-bleed photo with a green panel set into it. */
export function CtaBand({
  title = "Let's walk your property",
  text = "Free site visit and an itemized quote: materials, labour, equipment and timeline. We call back within one business day.",
  href = "/contact#quote",
  label = "Book a free site visit",
  image = photos.waterfrontPatio,
  imageAlt = "Stone patio facing Georgian Bay",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="sx-cta2">
      <Image src={image} alt={imageAlt} fill sizes="100vw" className="sx-cta2__img" />
      <div className="sx-wrap sx-cta2__inner">
        <div className="sx-cta2__panel sx-on-dark">
          <h2 className="sx-h2">{title}</h2>
          <p className="sx-lede">{text}</p>
          <div className="sx-btn-row">
            <Link href={href} className="sx-btn sx-btn--primary">
              {label}
            </Link>
            <a href={`tel:${site.phoneTel}`} className="sx-btn sx-btn--ghost">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
