import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function ToolBreadcrumbs({ current }: { current: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Free PDF tools", item: `${siteConfig.url}/tools/` },
      { "@type": "ListItem", position: 3, name: current },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", opacity: 0.7, marginBottom: "1rem" }}>
        <Link href="/">Home</Link> {" / "}
        <Link href="/tools/">Free PDF tools</Link> {" / "}
        <span aria-current="page">{current}</span>
      </nav>
    </>
  );
}

type RelatedTool = { href: string; title: string; text: string; cta: string };

export function RelatedTools({ tools }: { tools: RelatedTool[] }) {
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <h2>Related free tools</h2>
      <div className="feature-grid">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="feature-card" style={{ display: "block" }}>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>{t.cta} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
