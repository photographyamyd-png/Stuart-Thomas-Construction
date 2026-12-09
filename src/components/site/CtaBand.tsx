import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/data/site";

export function CtaBand({
  title = "Let's walk your property",
  text = "Free site visit and an itemized quote: materials, labour, equipment and timeline. We call back within one business day.",
  href = "/contact#quote",
  label = "Book a free site visit",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="sx-cta sx-on-dark">
      <div className="sx-topo" aria-hidden />
      <div className="sx-wrap sx-cta__inner">
        <div>
          <h2 className="sx-h2">{title}</h2>
          <p className="sx-lede">{text}</p>
        </div>
        <div className="sx-btn-row">
          <Link href={href} className="sx-btn sx-btn--primary">
            {label}
          </Link>
          <a href={`tel:${site.phoneTel}`} className="sx-btn sx-btn--ghost">
            <Phone size={18} aria-hidden /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
