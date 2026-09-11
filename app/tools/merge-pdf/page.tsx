import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import MergePdfTool from "@/components/MergePdfTool";
import { ToolBreadcrumbs, RelatedTools } from "@/components/ToolSeo";

export const metadata: Metadata = {
  title: "Merge PDF Free — Combine PDFs Online",
  description:
    "Merge PDF free in your browser: drop up to 20 PDFs, reorder them, and download one combined file. 100% private, lossless, no signup, no watermark. Then sign with SimpleSign on iPhone.",
  keywords: [
    "merge pdf free",
    "combine pdf files",
    "merge pdf online",
    "join pdf files",
    "combine pdfs into one",
    "combine scanned pages into one pdf",
    "pdf merger free",
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/merge-pdf/`,
  },
  openGraph: {
    title: "Merge PDF Free — Combine PDFs Online",
    description:
      "Drop PDFs, drag into order, download one merged file. Free, private, no signup.",
    url: `${siteConfig.url}/tools/merge-pdf/`,
    type: "website",
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "Is this PDF merger really free?",
    a: "Yes — merge up to 20 PDFs (100 MB each, 500 pages total) as often as you like. No account, no watermark, no email required.",
  },
  {
    q: "Are my files uploaded anywhere?",
    a: "No. Merging runs entirely in your browser. Your PDFs never leave your device, which makes it safer than server-side tools for sensitive documents.",
  },
  {
    q: "Will merging reduce quality?",
    a: "No. Pages are combined losslessly in the order you set — text stays selectable and images keep full quality.",
  },
  {
    q: "How do I change the page order?",
    a: "Use the up/down arrows on each file to reorder before merging. Files merge top to bottom, exactly as listed.",
  },
  {
    q: "Can I remove a file I added by mistake?",
    a: "Yes — press the ✕ button on any file to drop it from the merge, or Clear all to start over.",
  },
  {
    q: "Can I combine single-page scans into one PDF?",
    a: "That's the most popular use: scan each page, drop all the one-pagers here in order, and merge. Then optionally compress the result if it's too big to email.",
  },
  {
    q: "What do I do after merging?",
    a: "Download the combined PDF, then open it in SimpleSign on iPhone to sign, annotate, or back it up to Google Drive.",
  },
];

export default function MergePdfPage() {
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to merge PDFs for free",
    description: "Combine multiple PDFs into one file in your browser.",
    step: [
      { "@type": "HowToStep", name: "Drop your PDFs", text: "Drag up to 20 PDFs onto the tool (100 MB each)." },
      { "@type": "HowToStep", name: "Order them", text: "Use the arrows to arrange files top to bottom in merge order." },
      { "@type": "HowToStep", name: "Download", text: "Press Merge and download the single combined PDF." },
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

      <ToolBreadcrumbs current="Merge PDF" />

      <p className="eyebrow">Free tool • No signup • Private</p>
      <h1>Merge PDF free — combine files in seconds</h1>
      <p className="lead">
        Drop up to 20 PDFs below, arrange them in order, and download one combined file.
        Runs 100% in your browser — nothing is uploaded, so it&apos;s safe for contracts
        and personal documents.
      </p>

      <MergePdfTool />

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>How to merge PDFs</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">STEP 1</div>
            <h3>Drop your PDFs</h3>
            <p>Drag & drop or click to choose. Up to 20 files, 100 MB each, 500 pages total.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 2</div>
            <h3>Arrange in order</h3>
            <p>Use the ↑ ↓ arrows to set merge order — files combine top to bottom.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 3</div>
            <h3>Download</h3>
            <p>Press Merge and save the single combined PDF, losslessly.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Why merge here?</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Free, no watermark</h3><p>Unlimited merges within fair limits. No account, no email, no surprise fees.</p></div>
          <div className="feature-card"><h3>Private by design</h3><p>Server-side tools upload your files. This one never lets them leave your device.</p></div>
          <div className="feature-card"><h3>Reorder with one click</h3><p>Numbered list with arrows shows exact merge order before you commit.</p></div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Popular uses for merging PDFs</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Assemble applications</h3><p>Combine resume, certificates, and IDs into one file for job and visa portals.</p></div>
          <div className="feature-card"><h3>Join scanned pages</h3><p>Turn a stack of one-page scans into a single ordered document in seconds.</p></div>
          <div className="feature-card"><h3>Bundle contracts</h3><p>Merge agreement, annexes, and signed pages into one complete package.</p></div>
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
            href: "/tools/compress-pdf/",
            title: "Compress PDF — free",
            text: "Merged file too big to send? Shrink it for email and upload limits.",
            cta: "Compress PDF",
          },
          {
            href: "/tools/split-pdf/",
            title: "Remove pages from PDF — free",
            text: "Wrong file in the mix? Split it out or delete unwanted pages first.",
            cta: "Remove pages",
          },
        ]}
      />

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="cta-band">
          <h2>Need to sign the result?</h2>
          <p>Open your merged PDF in SimpleSign on iPhone — free e-signature, scanner, and Google Drive backup.</p>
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
