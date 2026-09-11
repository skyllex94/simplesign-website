import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import CompressPdfTool from "@/components/CompressPdfTool";
import { ToolBreadcrumbs, RelatedTools } from "@/components/ToolSeo";

export const metadata: Metadata = {
  title: "Compress PDF Free — No Signup, 100% Private",
  description:
    "Compress PDF free in your browser: drop a PDF and shrink it instantly. 100% private — files never leave your device. No signup, no watermark. Then sign it with SimpleSign on iPhone.",
  keywords: [
    "compress pdf free",
    "reduce pdf size",
    "compress pdf online",
    "shrink pdf",
    "pdf compressor free",
    "reduce pdf file size",
    "compress pdf for email",
    "reduce pdf size without losing quality",
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/compress-pdf/`,
  },
  openGraph: {
    title: "Compress PDF Free — Reduce PDF Size Online",
    description:
      "Drop a PDF, pick a compression level, download a smaller file. Free, private, no signup.",
    url: `${siteConfig.url}/tools/compress-pdf/`,
    type: "website",
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "Is this PDF compressor really free?",
    a: "Yes — compress as many PDFs as you like (up to 100 MB and 100 pages each). No account, no watermark, no email required.",
  },
  {
    q: "Are my files uploaded anywhere?",
    a: "No. Compression runs entirely in your browser with JavaScript. Your PDF never leaves your device, which makes it safer than server-side tools for sensitive documents.",
  },
  {
    q: "How much smaller will my PDF get?",
    a: "Scanned and image-heavy PDFs often shrink 50–80% on Balanced. Already-optimized or text-only PDFs shrink less — try Strong compression if Balanced barely changes the size.",
  },
  {
    q: "Will compression hurt quality?",
    a: "High preserves readability best; Balanced stays crisp for most uses; Strong gives the smallest file with softer text. Pick per file — contracts and forms usually look great on Balanced.",
  },
  {
    q: "Is there anything the tool can't do?",
    a: "Pages are re-saved as optimized images, so selectable text becomes part of the image and very large files (over 100 MB / 100 pages) aren't supported. Password-protected PDFs must be unlocked first.",
  },
  {
    q: "How do I compress a PDF for email attachments?",
    a: "Drop the PDF, choose Balanced, and download — most email limits (10–25 MB) are easy to hit after 50–80% savings on scanned files. If it's still too big, run it once more on Strong.",
  },
  {
    q: "What do I do after compressing?",
    a: "Download the smaller PDF, then open it in SimpleSign on iPhone to sign, annotate, or back it up to Google Drive.",
  },
];

export default function CompressPdfPage() {
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to compress a PDF for free",
    description:
      "Reduce a PDF's file size in your browser without uploading it anywhere.",
    step: [
      { "@type": "HowToStep", name: "Drop your PDF", text: "Drag a PDF onto the tool (max 100 MB, 100 pages)." },
      { "@type": "HowToStep", name: "Pick a level", text: "Choose High, Balanced, or Strong compression." },
      { "@type": "HowToStep", name: "Compress & download", text: "Press Compress PDF, wait for all pages, then download the smaller file." },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="container section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <ToolBreadcrumbs current="Compress PDF" />

      <p className="eyebrow">Free tool • No signup • Private</p>
      <h1>Compress PDF free — shrink it in seconds</h1>
      <p className="lead">
        Drop a PDF below, choose a compression level, and download a smaller file.
        Runs 100% in your browser — nothing is uploaded, so it&apos;s safe for
        contracts, forms, and personal documents.
      </p>

      <CompressPdfTool />

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>How to compress a PDF</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">STEP 1</div>
            <h3>Drop your PDF</h3>
            <p>Drag & drop or click to choose. Up to 100 MB and 100 pages per file.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 2</div>
            <h3>Pick a level</h3>
            <p>High for best readability, Balanced for everyday savings, Strong for the smallest file.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 3</div>
            <h3>Download</h3>
            <p>Press Compress, watch the page progress, then download your smaller PDF.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Why compress here?</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Free, no watermark</h3><p>Unlimited use within fair limits. No account, no email, no surprise fees.</p></div>
          <div className="feature-card"><h3>Private by design</h3><p>Server-side tools upload your file. This one never leaves your device.</p></div>
          <div className="feature-card"><h3>Works everywhere</h3><p>Any modern browser on Mac, Windows, iPhone, or Android — nothing to install.</p></div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Popular uses for PDF compression</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Fit email limits</h3><p>Shrink scans and contracts to slide under 10–25 MB attachment caps without zipping.</p></div>
          <div className="feature-card"><h3>Job & visa applications</h3><p>Portals often cap uploads at a few MB — compress certificates and IDs to pass first try.</p></div>
          <div className="feature-card"><h3>Faster sharing</h3><p>Smaller files upload, download, and open faster on phones and slow connections.</p></div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Frequently asked questions</h2>
        <div className="faq-list" style={{ marginLeft: 0, marginRight: 0, maxWidth: "100%" }}>
          {faqs.map((f) => (
            <div key={f.q} className="faq-item">
              <h3 style={{ fontSize: "1.05rem" }}>{f.q}</h3>
              <p style={{ opacity: 0.85 }}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools
        tools={[
          {
            href: "/tools/split-pdf/",
            title: "Remove pages from PDF — free",
            text: "File still too big? Delete blank or unneeded pages first, then compress what's left.",
            cta: "Remove pages",
          },
          {
            href: "/tools/merge-pdf/",
            title: "Merge PDF — free",
            text: "Combining scans? Merge them into one PDF first, then shrink the result here.",
            cta: "Merge PDFs",
          },
        ]}
      />

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="cta-band">
          <h2>Need to sign it next?</h2>
          <p>Open your compressed PDF in SimpleSign on iPhone — free e-signature, scanner, and Google Drive backup.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Get SimpleSign free
            </a>
            <Link href="/tools/" className="btn" style={{ color: "white", border: "1px solid rgba(255,255,255,0.6)" }}>
              All free tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
