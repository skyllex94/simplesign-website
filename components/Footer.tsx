import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  // Dynamic year with suppression: server prerender year and client year
  // can differ (e.g. cached HTML across New Year) — don't warn.
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        backgroundColor: "var(--bg-color)",
        borderTop: "1px solid var(--border-color)",
        padding: "3rem 0 2rem",
        marginTop: "auto",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                fontWeight: 800,
                marginBottom: "0.75rem",
              }}
            >
              <img
                src="/icon.jpg"
                alt="SimpleSign icon"
                width={28}
                height={28}
                style={{ borderRadius: "7px" }}
              />
              SimpleSign
            </div>
            <p style={{ fontSize: "0.9rem", opacity: 0.75, maxWidth: "320px" }}>
              {siteConfig.fullName} by {siteConfig.author}. Sign PDFs, scan
              documents, and backup to Google Drive on iPhone & iPad.
            </p>
          </div>
          <nav aria-label="Product" style={{ display: "grid", gap: "0.5rem", fontSize: "0.92rem" }}>
            <strong>Product</strong>
            <Link href="/#features">Features</Link>
            <Link href="/#screenshots">Screenshots</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/tools/">Free PDF tools</Link>
          </nav>
          <nav aria-label="Free tools" style={{ display: "grid", gap: "0.5rem", fontSize: "0.92rem" }}>
            <strong>Free tools</strong>
            <Link href="/tools/compress-pdf/">Compress PDF</Link>
            <Link href="/tools/split-pdf/">Remove PDF pages</Link>
            <Link href="/tools/merge-pdf/">Merge PDF</Link>
          </nav>
          <nav aria-label="Legal" style={{ display: "grid", gap: "0.5rem", fontSize: "0.92rem" }}>
            <strong>Legal</strong>
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/terms-of-service/">Terms of Service</Link>
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              App Store listing
            </a>
          </nav>
          <div style={{ fontSize: "0.9rem" }}>
            <strong>App details</strong>
            <p style={{ opacity: 0.75, marginTop: "0.5rem" }}>
              {siteConfig.app.price} • {siteConfig.app.rating.toFixed(1)} stars
              ({siteConfig.app.ratingCount} ratings)
              <br />
              {siteConfig.app.category} • {siteConfig.app.ageRating}
              <br />
              Requires {siteConfig.app.minOs}
            </p>
          </div>
        </div>
        <div
          className="text-center"
          style={{ opacity: 0.65, fontSize: "0.85rem", borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}
        >
          <p className="mb-2" suppressHydrationWarning>
            © {year} {siteConfig.author}. All rights reserved. Apple, iPhone,
            and iPad are trademarks of Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
