"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { services } from "@/data/services";

const nav = [
  { label: "Services", href: "/services", menu: true },
  { label: "Our Work", href: "/projects" },
  { label: "Service Areas", href: "/areas" },
  { label: "Redi-Rock", href: "/materials/redi-rock" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
      <div className="sx-utility">
        <div className="sx-wrap sx-utility__inner">
          <p className="sx-utility__areas" style={{ margin: 0 }}>
            <span className="sx-utility__dot" aria-hidden />
            Tiny Township · Wasaga Beach · Collingwood · Commercial snow across North Simcoe
          </p>
          <p style={{ margin: 0 }}>
            Free site visits ·{" "}
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
        </div>
      </div>

      <header className={`sx-header${scrolled ? " sx-header--scrolled" : ""}`}>
        <div className="sx-wrap sx-header__inner">
          <Link href="/" className="sx-header__logo" aria-label={`${site.name} home`}>
            <Image src="/brand/logo-tight.png" alt={site.name} width={839} height={487} preload sizes="120px" />
          </Link>

          <nav className="sx-nav" aria-label="Main">
            {nav.map((item) =>
              "menu" in item ? (
                <div key={item.href} className="sx-nav__item">
                  <Link
                    href={item.href}
                    className="sx-nav__link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  <div className="sx-nav__menu">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`}>
                        {s.title}
                        <small>{s.shortDescription.split(" — ")[0]}</small>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="sx-nav__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="sx-header__actions">
            <a href={`tel:${site.phoneTel}`} className="sx-header__phone">
              <Phone size={18} aria-hidden /> {site.phoneDisplay}
            </a>
            <Link href="/contact#quote" className="sx-btn sx-btn--green sx-header__cta">
              Free site visit
            </Link>
            <button
              type="button"
              className="sx-burger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="sx-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sx-drawer__top">
            <Image src="/brand/logo-tight-light.png" alt={site.name} width={839} height={487} style={{ width: "7rem", height: "auto" }} />
            <button type="button" className="sx-burger" style={{ background: "#74bd32", color: "#0f1a13" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              <X size={22} />
            </button>
          </div>
          <nav className="sx-drawer__nav" aria-label="Mobile">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            {nav.map((item) => (
              <div key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {"menu" in item ? (
                  <div className="sx-drawer__sub">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)}>
                        {s.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <div className="sx-drawer__foot">
            <a href={`tel:${site.phoneTel}`} className="sx-btn sx-btn--ghost">
              <Phone size={18} aria-hidden /> Call {site.phoneDisplay}
            </a>
            <Link href="/contact#quote" className="sx-btn sx-btn--primary" onClick={() => setOpen(false)}>
              Book a free site visit
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
