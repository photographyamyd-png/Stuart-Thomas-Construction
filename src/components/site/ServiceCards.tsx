import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { serviceCover, serviceDisplayName, servicePitch } from "@/data/rebuild";

export function ServiceCards() {
  return (
    <div className="sx-services">
      {services.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="sx-svc">
          <Image src={serviceCover[s.slug].src} alt={serviceCover[s.slug].alt} fill sizes="(min-width: 1080px) 50vw, 100vw" />
          <span className="sx-svc__num">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="sx-svc__title">
            {serviceDisplayName[s.slug]}
          </h3>
          <p>{servicePitch[s.slug]}</p>
          <span className="sx-svc__more">
            Explore <ArrowRight size={16} aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
