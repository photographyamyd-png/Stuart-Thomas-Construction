"use client";

import { useState, type FormEvent } from "react";
import { submitContactForm } from "@/lib/submit-contact-client";
import type { ContactInput } from "@/lib/contact-email";
import { site } from "@/data/site";
import { snowTownNames } from "@/data/rebuild";

const projectTypes = [
  "Waterfront armour stone",
  "Waterfront stairs & shoreline",
  "Complete outdoor living space",
  "Patio, walkway or hardscape",
  "Landscape design & planting",
  "Excavation & site work",
  "Redi-Rock retaining wall",
  "Something else",
];

const snowPropertyTypes = [
  "Factory / Industrial",
  "Warehouse / Logistics",
  "Commercial Building / Office",
  "Retail / Plaza",
  "Other commercial",
];

const snowServices = [
  "Seasonal plowing & salting contract",
  "Plowing only",
  "Salting / sanding only",
  "Snow haul-out",
  "Loading docks & truck courts",
  "Not sure yet",
];

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "err"; msg: string };

export function ContactForm({
  variant = "general",
  defaultTown,
  title,
}: {
  variant?: "general" | "snow";
  defaultTown?: string;
  title?: string;
}) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isSnow = variant === "snow";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const nextErrors: Record<string, string> = {};
    const required = isSnow
      ? ["name", "company", "email", "phone", "town", "propertyType", "serviceNeeded", "address"]
      : ["name", "email", "phone", "message"];
    for (const k of required) if (!v(k)) nextErrors[k] = "Required";
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) nextErrors.email = "Enter a valid email";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const data: ContactInput = isSnow
      ? {
          kind: "snow-quote",
          name: v("name"),
          company: v("company"),
          email: v("email"),
          phone: v("phone"),
          town: v("town"),
          propertyType: v("propertyType"),
          serviceNeeded: v("serviceNeeded"),
          address: v("address"),
          message: v("message") || undefined,
        }
      : {
          kind: "general-inquiry",
          name: v("name"),
          email: v("email"),
          phone: v("phone"),
          message: v("message"),
          location: v("location") || undefined,
          projectType: v("projectType") || undefined,
        };

    setStatus({ kind: "sending" });
    const res = await submitContactForm(data);
    if (res.ok) {
      setStatus({ kind: "ok" });
      e.currentTarget?.reset?.();
    } else {
      setStatus({ kind: "err", msg: res.error });
    }
  }

  const field = (name: string, label: string, input: React.ReactNode, full = false) => (
    <div className={`sx-field${errors[name] ? " sx-field--error" : ""}${full ? " sx-form__full" : ""}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {input}
      {errors[name] ? <span className="sx-field__err">{errors[name]}</span> : null}
    </div>
  );

  if (status.kind === "ok") {
    return (
      <div className="sx-form" role="status">
        <h3 className="sx-h2" style={{ fontSize: "2rem" }}>Thank you.</h3>
        <p className="sx-body" style={{ marginTop: "1rem" }}>
          Your message is on its way. We usually call back within one business day. If it&apos;s urgent, call{" "}
          <a href={`tel:${site.phoneTel}`} style={{ fontWeight: 700 }}>{site.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="sx-form" onSubmit={onSubmit} noValidate>
      {title ? (
        <h3 className="sx-h3" style={{ marginBottom: "1.25rem", fontSize: "1.4rem" }}>
          {title}
        </h3>
      ) : null}
      <div className="sx-form__grid">
        {field("name", "Your name", <input id="f-name" name="name" autoComplete="name" />)}
        {isSnow
          ? field("company", "Company", <input id="f-company" name="company" autoComplete="organization" />)
          : field("phone", "Phone", <input id="f-phone" name="phone" type="tel" autoComplete="tel" />)}
        {field("email", "Email", <input id="f-email" name="email" type="email" autoComplete="email" />)}
        {isSnow
          ? field("phone", "Phone", <input id="f-phone" name="phone" type="tel" autoComplete="tel" />)
          : field("location", "Property location", <input id="f-location" name="location" placeholder="e.g. Tiny Township waterfront" />)}

        {isSnow ? (
          <>
            {field(
              "town",
              "Town",
              <select id="f-town" name="town" defaultValue={defaultTown ?? ""}>
                <option value="" disabled>Select…</option>
                {snowTownNames.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>,
            )}
            {field(
              "propertyType",
              "Property type",
              <select id="f-propertyType" name="propertyType" defaultValue="">
                <option value="" disabled>Select…</option>
                {snowPropertyTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>,
            )}
            {field(
              "serviceNeeded",
              "Service needed",
              <select id="f-serviceNeeded" name="serviceNeeded" defaultValue="">
                <option value="" disabled>Select…</option>
                {snowServices.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>,
              true,
            )}
            {field("address", "Property address", <input id="f-address" name="address" autoComplete="street-address" />, true)}
            {field("message", "Anything else? (optional)", <textarea id="f-message" name="message" />, true)}
          </>
        ) : (
          <>
            {field(
              "projectType",
              "What are you planning?",
              <select id="f-projectType" name="projectType" defaultValue="">
                <option value="">Choose one (optional)</option>
                {projectTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>,
              true,
            )}
            {field(
              "message",
              "Tell us about the property and your ideas",
              <textarea id="f-message" name="message" />,
              true,
            )}
          </>
        )}
      </div>
      <div style={{ marginTop: "1.5rem" }}>
        <button type="submit" className="sx-btn sx-btn--green sx-btn--block" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : isSnow ? "Request a commercial quote" : "Request a site visit"}
        </button>
      </div>
      {status.kind === "err" ? (
        <p className="sx-form__status sx-form__status--err">
          {status.msg} Please call us at {site.phoneDisplay}.
        </p>
      ) : null}
      <p className="sx-form__note">We reply within one business day. Your details are only used to answer your request.</p>
    </form>
  );
}
