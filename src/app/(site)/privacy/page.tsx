import type { Metadata } from "next";
import { PageHead } from "@/components/site/PageHead";
import { privacyPolicy as content } from "@/data/legal";
import { photos } from "@/data/rebuild";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: content.title,
  description: content.metaDescription,
  path: "/privacy",
});

export default function LegalPage() {
  return (
    <>
      <PageHead
        kicker="Legal"
        title={content.title}
        image={photos.woodedPath}
        crumbs={[{ name: "Home", href: "/" }, { name: content.title, href: "/privacy" }]}
      />
      <section className="sx-section">
        <div className="sx-wrap">
          <div className="sx-prose">
            {content.sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
