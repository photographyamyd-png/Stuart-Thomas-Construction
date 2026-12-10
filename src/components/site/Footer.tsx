import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { areas } from "@/data/areas";
import { services } from "@/data/services";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sx-footer">
      <div className="sx-topo" aria-hidden />
      <div className="sx-wrap sx-footer__grid">
        <div>
          <Image
            src="/brand/logo-tight-light.png"
            alt={site.name}
            width={839}
            height={487}
            className="sx-footer__logo"
            sizes="160px"
          />
          <p style={{ maxWidth: "22rem", margin: "0 0 1.5rem" }}>
            Armour stone, waterfront stone work, landscaping, hardscaping and excavation from a
            Tiny Township crew. Commercial snow removal across North Simcoe.
          </p>
          <ul>
            <li style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
              <Phone size={16} aria-hidden />
              <a href={`tel:${site.phoneTel}`} style={{ color: "#fff", fontWeight: 600 }}>
                {site.phoneDisplay}
              </a>
            </li>
            <li style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
              <MapPin size={16} aria-hidden />
              {site.address.area}, {site.address.region}
            </li>
          </ul>
        </div>

        <div>
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/materials/redi-rock">Redi-Rock installation</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Service areas</h2>
          <ul>
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`}>{a.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services/commercial-snow-removal">Midland &amp; Penetanguishene (snow)</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/projects">Our work</Link></li>
            <li><Link href="/contact">Contact &amp; quotes</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/terms">Terms of use</Link></li>
          </ul>
        </div>
      </div>
      <div className="sx-wrap sx-footer__bar">
        <span>
          © {year} {site.name}. {site.address.area}, Ontario.
        </span>
        <span>Landscape. Build. Elevate.</span>
      </div>
    </footer>
  );
}

export function CallBar() {
  return (
    <div className="sx-callbar">
      <a href={`tel:${site.phoneTel}`}>
        <Phone size={18} aria-hidden /> Call now
      </a>
      <Link href="/contact#quote">Free site visit</Link>
    </div>
  );
}
