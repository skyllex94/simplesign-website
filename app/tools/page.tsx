import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Document Tools",
  description:
    "Free online document tools from SimpleSign: compress PDF, remove pages, and merge PDFs in your browser — private, lossless, no signup, no watermark.",
  alternates: {
    canonical: `${siteConfig.url}/tools/`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const liveTools = [
  {
    href: "/tools/compress-pdf/",
    title: "Compress PDF — free",
    text: "Drop a PDF and shrink it instantly in your browser. Private, no signup, no watermark.",
    badge: "Live",
  },
  {
    href: "/tools/split-pdf/",
    title: "Remove pages from PDF — free",
    text: "Click pages to delete them, extract ranges, or split every N pages into a ZIP. Lossless & private.",
    badge: "Live",
  },
  {
    href: "/tools/merge-pdf/",
    title: "Merge PDF — free",
    text: "Combine up to 20 PDFs into one file, in the order you choose. Lossless & private.",
    badge: "Live",
  },
];

export default function ToolsPage() {
  return (
    <div className="container section">
      <p className="eyebrow">Tools</p>
      <h1>Free document tools</h1>
      <p className="lead" style={{ marginBottom: "2rem" }}>
        Lightweight web companions to the{" "}
        <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary-color)", fontWeight: 700 }}>
          {siteConfig.fullName} iOS app
        </a>
        . Every tool runs 100% in your browser — private, no signup.
      </p>

      <div className="feature-grid" style={{ marginBottom: "2.5rem" }}>
        {liveTools.map((t) => (
          <Link key={t.href} href={t.href} className="feature-card" style={{ display: "block" }}>
            <span className="badge" style={{ marginBottom: "0.75rem", display: "inline-block" }}>{t.badge}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>Try it free →</span>
          </Link>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-secondary">← Back to Home</Link>
        <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Get the iOS app
        </a>
      </div>
    </div>
  );
}
