import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import SplitPdfTool from "@/components/SplitPdfTool";
import { ToolBreadcrumbs, RelatedTools } from "@/components/ToolSeo";

export const metadata: Metadata = {
  title: "Remove Pages from PDF Free — No Signup",
  description:
    "Remove pages from PDF free in your browser: click pages to delete them, or extract ranges and split every N pages into a ZIP. 100% private, lossless, no signup, no watermark. Then sign with SimpleSign on iPhone.",
  keywords: [
    "remove pages from pdf",
    "delete pdf pages",
    "delete pages from pdf free",
    "delete blank pages pdf",
    "split pdf free",
    "extract pages from pdf",
    "split pdf online",
    "separate pdf pages",
    "pdf splitter free",
  ],
  alternates: {
    canonical: `${siteConfig.url}/tools/split-pdf/`,
  },
  openGraph: {
    title: "Remove Pages from PDF Free — Delete & Split Online",
    description:
      "Click pages to remove them, or extract ranges and split into a ZIP. Free, private, no signup.",
    url: `${siteConfig.url}/tools/split-pdf/`,
    type: "website",
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "How do I remove pages from a PDF?",
    a: "Drop your PDF, make sure “Remove them” is selected, then click the thumbnails of the pages you want to delete (or type ranges like 2, 5-7). Press “Remove & download” — the remaining pages save as a new PDF.",
  },
  {
    q: "Is this PDF remover really free?",
    a: "Yes — remove or extract pages from as many PDFs as you like (up to 100 MB and 200 pages each). No account, no watermark, no email required.",
  },
  {
    q: "Are my files uploaded anywhere?",
    a: "No. Splitting runs entirely in your browser. Your PDF never leaves your device, which makes it safer than server-side tools for sensitive documents.",
  },
  {
    q: "Will splitting reduce quality?",
    a: "No. Pages are copied losslessly — text stays selectable and images keep full quality, unlike compression which re-saves pages.",
  },
  {
    q: "How do I extract specific pages instead?",
    a: "Switch to “Keep only them”, click the thumbnails you want to keep (or type ranges like 1-3, 5), then download. Your selected pages save as one new PDF in original order.",
  },
  {
    q: "How do I split a PDF into multiple files?",
    a: "Use “Split every N pages”: N=1 gives one file per page, N=5 gives 5-page chunks. Everything downloads as a ZIP, with individual links for the first files.",
  },
  {
    q: "Can I delete blank pages from a scanned PDF?",
    a: "Yes — thumbnails make blank or separator pages easy to spot. Mark them for removal and download the cleaned file. For a 50-page scan with 5 blank pages, it takes under a minute.",
  },
  {
    q: "What do I do after splitting?",
    a: "Download your new PDFs, then open them in SimpleSign on iPhone to sign, annotate, or back them up to Google Drive.",
  },
];

export default function SplitPdfPage() {
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to remove pages from a PDF for free",
    description: "Delete unwanted pages from a PDF in your browser without uploading it anywhere.",
    step: [
      { "@type": "HowToStep", name: "Drop your PDF", text: "Drag a PDF onto the tool (max 100 MB, 200 pages)." },
      { "@type": "HowToStep", name: "Mark pages to remove", text: "Click page thumbnails or type ranges like 2, 5-7." },
      { "@type": "HowToStep", name: "Download", text: "Press Remove & download to save the remaining pages as a new PDF." },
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

      <ToolBreadcrumbs current="Remove pages from PDF" />

      <p className="eyebrow">Free tool • No signup • Private</p>
      <h1>Remove pages from PDF — free & instant</h1>
      <p className="lead">
        Drop a PDF below, click the pages you want to delete, and download the cleaned file.
        Prefer the opposite? Switch to “Keep only them” to extract pages instead — or split
        the whole file into parts as a ZIP. Runs 100% in your browser, losslessly.
      </p>

      <SplitPdfTool />

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>How to delete pages from a PDF</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">STEP 1</div>
            <h3>Drop your PDF</h3>
            <p>Drag & drop or click to choose. Up to 100 MB and 200 pages per file.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 2</div>
            <h3>Mark pages to remove</h3>
            <p>Click thumbnails to mark pages for deletion, or type ranges like 2, 5-7. Switch modes to extract instead.</p>
          </div>
          <div className="step-card">
            <div className="step-num">STEP 3</div>
            <h3>Download</h3>
            <p>Press Remove & download to save the remaining pages — or split every N pages into a ZIP.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Why remove pages here?</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Delete in one click</h3><p>Mark unwanted pages visually — no range syntax required, no software to install.</p></div>
          <div className="feature-card"><h3>Lossless, not re-printed</h3><p>Remaining pages are copied exactly — text stays selectable, quality unchanged.</p></div>
          <div className="feature-card"><h3>Private by design</h3><p>Server tools upload your file. This one never leaves your device.</p></div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <h2>Popular uses for removing PDF pages</h2>
        <div className="feature-grid">
          <div className="feature-card"><h3>Clean up scans</h3><p>Delete blank pages, covers, and separator sheets from bulk scans before sharing.</p></div>
          <div className="feature-card"><h3>Cut sensitive pages</h3><p>Strip bank statements or IDs out of a file before sending the rest to someone.</p></div>
          <div className="feature-card"><h3>Split chapters apart</h3><p>Break a long PDF into per-chapter files with “split every N pages” ZIP download.</p></div>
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
            text: "Cleaned file still too big? Shrink it to fit email limits without re-uploading anywhere.",
            cta: "Compress PDF",
          },
          {
            href: "/tools/merge-pdf/",
            title: "Merge PDF — free",
            text: "Split the wrong way? Recombine the parts — or merge several cleaned files into one.",
            cta: "Merge PDFs",
          },
        ]}
      />

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="cta-band">
          <h2>Need to sign the result?</h2>
          <p>Open your split PDFs in SimpleSign on iPhone — free e-signature, scanner, and Google Drive backup.</p>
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
