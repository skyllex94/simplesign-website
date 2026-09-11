import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { StarRating, AppStoreButtons } from "@/components/AppBadges";

export const metadata: Metadata = {
  title: "Document Signer: SimpleSign – Sign PDFs, Scan & Edit on iPhone",
  description:
    "Sign PDFs on iPhone in seconds with SimpleSign (4.7★, Free). Free e-signature by typing, drawing or scanning, smart camera scanner, PDF editing with text/images/checkboxes, 15+ templates, and Google Drive backup. Download v1.3.2 on the App Store.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Document Signer: SimpleSign – Easy e-Signature & PDF Scanner",
    description:
      "Free e-signature, smart scanner, PDF editing tools, 15+ templates, and Google Drive backup for iPhone & iPad.",
    url: siteConfig.url,
    type: "website",
  },
};

const screenshots = [
  { src: "/screenshots/iphone-1.png", alt: "SimpleSign home screen with document list and signing options", caption: "Home — all your documents in one place" },
  { src: "/screenshots/iphone-2.png", alt: "Signing a PDF by placing e-signature in SimpleSign", caption: "Sign — place your e-signature instantly" },
  { src: "/screenshots/iphone-3.png", alt: "PDF editing tools with text, images and checkboxes in SimpleSign", caption: "Edit — text, images, checkboxes, initials" },
  { src: "/screenshots/iphone-4.png", alt: "Document scanner with edge detection in SimpleSign", caption: "Scan — camera scanner to PDF" },
  { src: "/screenshots/iphone-5.png", alt: "Google Drive backup and settings in SimpleSign", caption: "Backup — sync to your Google Drive" },
];

const features = [
  {
    icon: "S",
    title: "Effortless e-signing",
    text: "Sign PDFs and image files seamlessly. Create your free e-signature once by typing, drawing, or scanning it on paper — then tap to place it anywhere.",
  },
  {
    icon: "E",
    title: "Versatile PDF editing",
    text: "Customize with text, import images, add checkboxes and initials wherever needed. Fill out forms, contracts, and approvals without printing.",
  },
  {
    icon: "C",
    title: "Free camera scanner",
    text: "Capture physical documents and convert them into clean digital PDFs with intelligent edge detection. Receipts, IDs, contracts — digitized in seconds.",
  },
  {
    icon: "T",
    title: "15+ ready templates",
    text: "Save time with pre-designed templates for contracts, forms, and more. Start from a template instead of a blank page.",
  },
  {
    icon: "G",
    title: "Google Drive backup",
    text: "Connect your Google account to backup scanned and signed documents and restore them on a new phone. Tokens stay on your device.",
  },
  {
    icon: "P",
    title: "Private by design",
    text: "No account required to start signing. Documents remain on your device with local storage for maximum privacy. We don't see your files.",
  },
];

const faqs = [
  {
    q: "How do I sign a PDF on iPhone with SimpleSign?",
    a: "Import or scan your PDF, create your signature once by typing, drawing or scanning it on paper, then tap to place it anywhere on the document. Export or share in seconds — no printer needed.",
  },
  {
    q: "What editing tools are included?",
    a: "Add custom text, import images, insert checkboxes and initials. The free plan covers core signing and scanning; advanced editing tools, all templates, and unlimited storage require SimpleSign Pro.",
  },
  {
    q: "Can I scan paper documents into PDF?",
    a: "Yes. The free built-in camera scanner with edge detection turns physical documents — receipts, contracts, IDs — into high-quality digital PDFs you can organize in-app.",
  },
  {
    q: "Are there templates?",
    a: "Yes, 15+ pre-designed templates for contracts, forms and more. Some are free; premium templates require a Pro subscription.",
  },
  {
    q: "Where are my documents stored? Is it private?",
    a: "By default documents are stored locally on your device — no account required. If you enable Google Drive backup, files sync to your own Drive. We do not have access to your documents.",
  },
  {
    q: "How does Google Drive backup work?",
    a: "Link your Google account and SimpleSign backs up scanned and signed documents to your Drive so you never lose them and can recover them on a new phone. Auth is handled directly with Google.",
  },
  {
    q: "What does SimpleSign Pro include? Is there a free trial?",
    a: "Pro unlocks all templates, advanced editing tools, unlimited document storage, more customization, and priority support. New users get a 3-day free trial, then a paid subscription via the App Store.",
  },
  {
    q: "Which devices and iOS versions are supported?",
    a: "SimpleSign v1.3.2 supports iPhone and iPad running iOS 15.1 or later. It's free to download with optional Pro upgrade, rated 4+ for all ages, in English.",
  },
];

export default function HomePage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.fullName,
    operatingSystem: "iOS",
    applicationCategory: "BusinessApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: siteConfig.appStoreUrl,
    url: siteConfig.url,
    image: `${siteConfig.url}/icon.jpg`,
    screenshot: screenshots.map((s) => `${siteConfig.url}${s.src}`),
    softwareVersion: siteConfig.app.version,
    description: siteConfig.description,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.app.rating.toFixed(2),
      ratingCount: siteConfig.app.ratingCount,
    },
    author: { "@type": "Organization", name: siteConfig.author, url: siteConfig.url },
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
    <div className="home-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* HERO */}
      <section className="section" style={{ paddingTop: "3.5rem" }}>
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Free iOS app • Productivity • v{siteConfig.app.version}</p>
            <h1 className="hero-title">
              <span className="gradient">Sign PDFs on iPhone</span> in seconds
            </h1>
            <p className="lead" style={{ marginBottom: "1.5rem" }}>
              {siteConfig.fullName} is your ultimate assistant for electronically
              signing and managing documents. Free e-signature, smart scanner,
              PDF editing tools, 15+ templates, and Google Drive backup — no
              account required.
            </p>
            <StarRating />
            <AppStoreButtons />
            <p className="hero-meta">
              Free download • 3-day free trial of Pro • {siteConfig.app.minOs} • {siteConfig.app.size} • {siteConfig.app.ageRating}
            </p>
            <div className="app-badges">
              <span className="badge">iPhone & iPad</span>
              <span className="badge">{siteConfig.app.category}</span>
              <span className="badge">15+ templates</span>
              <span className="badge">Google Drive sync</span>
            </div>
            <div className="stats-row">
              <div className="stat"><strong>{siteConfig.app.rating.toFixed(1)} ★</strong><span>{siteConfig.app.ratingCount} App Store ratings</span></div>
              <div className="stat"><strong>Free</strong><span>e-sign + scanner included</span></div>
              <div className="stat"><strong>15+</strong><span>ready-to-use templates</span></div>
              <div className="stat"><strong>No account</strong><span>private local storage</span></div>
            </div>
          </div>
          <div className="hero-phones" aria-label="SimpleSign app screenshots">
            <div className="phone-shot">
              <img src="/screenshots/iphone-1.png" alt="SimpleSign home screen with document list" width={392} height={696} fetchPriority="high" />
            </div>
            <div className="phone-shot tall">
              <img src="/screenshots/iphone-2.png" alt="Placing an electronic signature on a PDF in SimpleSign" width={392} height={696} />
            </div>
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section id="screenshots" className="section" style={{ backgroundColor: "var(--card-bg)", scrollMarginTop: "80px" }}>
        <div className="container">
          <p className="eyebrow text-center">Screenshots</p>
          <h2 className="text-center">See SimpleSign in action</h2>
          <p className="lead text-center">
            Real screens from v{siteConfig.app.version} — from signing to scanning
            to Drive backup. Tap through the exact flow your users will love.
          </p>
          <div className="screenshot-strip">
            {screenshots.map((s) => (
              <figure key={s.src}>
                <img src={s.src} alt={s.alt} width={392} height={696} loading="lazy" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section" style={{ scrollMarginTop: "80px" }}>
        <div className="container">
          <p className="eyebrow text-center">Features</p>
          <h2 className="text-center mb-4">Everything you need to sign & manage documents</h2>
          <p className="lead text-center">
            Built from the real App Store feature set — signing, editing, scanning,
            templates, and secure backup in one streamlined iOS workflow.
          </p>
          <div className="feature-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon" aria-hidden="true">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{ backgroundColor: "var(--card-bg)" }}>
        <div className="container text-center">
          <p className="eyebrow">How it works</p>
          <h2>Sign any PDF in three quick steps</h2>
          <p className="lead">No printer, no scanner, no tech headaches.</p>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">STEP 1</div>
              <h3>Import or scan</h3>
              <p>Import a PDF or image, pick a template, or scan paper with the free camera scanner.</p>
            </div>
            <div className="step-card">
              <div className="step-num">STEP 2</div>
              <h3>Sign & edit</h3>
              <p>Create your signature once — type, draw, or scan — then add text, images, checkboxes, and initials.</p>
            </div>
            <div className="step-card">
              <div className="step-num">STEP 3</div>
              <h3>Save & backup</h3>
              <p>Organize in-app, export or share, and auto-backup to your Google Drive for safekeeping.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRO */}
      <section className="section">
        <div className="container">
          <p className="eyebrow text-center">SimpleSign Pro</p>
          <h2 className="text-center">Start free, upgrade when you need more</h2>
          <div className="pro-grid">
            <div className="pro-card">
              <h3>Free</h3>
              <p style={{ opacity: 0.8 }}>Everything to get signing today.</p>
              <ul>
                <li>Free e-signature (type, draw, scan)</li>
                <li>Free camera scanner</li>
                <li>Core signing for PDFs & images</li>
                <li>Local private storage, no account</li>
                <li>Selected free templates</li>
              </ul>
              <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Download free</a>
            </div>
            <div className="pro-card highlight">
              <h3>SimpleSign Pro</h3>
              <p style={{ opacity: 0.8 }}>Unlock premium tools, templates & storage. 3-day free trial for new users.</p>
              <ul>
                <li>Access to all 15+ templates</li>
                <li>Advanced editing tools</li>
                <li>Unlimited document storage</li>
                <li>More customization options</li>
                <li>Priority support</li>
              </ul>
              <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Start 3-day free trial</a>
            </div>
          </div>
          <p className="text-center" style={{ marginTop: "1.25rem", fontSize: "0.85rem", opacity: 0.65 }}>
            Subscriptions billed via the App Store after trial. See App Store listing for current pricing.
          </p>
        </div>
      </section>

      {/* FREE TOOLS */}
      <section className="section" style={{ backgroundColor: "var(--card-bg)" }}>
        <div className="container">
          <p className="eyebrow text-center">Free online tools</p>
          <h2 className="text-center">Free PDF tools — no signup, private</h2>
          <p className="lead text-center" style={{ marginBottom: "0" }}>
            Compress, trim, and combine PDFs right in your browser — files never
            leave your device. Then sign the result with SimpleSign on iPhone.
          </p>
          <div className="feature-grid">
            <a href="/tools/compress-pdf/" className="feature-card" style={{ display: "block" }}>
              <h3>Compress PDF — free</h3>
              <p>Shrink a PDF instantly to fit email limits and upload forms. Private, no watermark.</p>
              <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>Compress a PDF →</span>
            </a>
            <a href="/tools/split-pdf/" className="feature-card" style={{ display: "block" }}>
              <h3>Remove PDF pages — free</h3>
              <p>Delete unwanted or blank pages in one click, or extract just the pages you need.</p>
              <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>Remove pages →</span>
            </a>
            <a href="/tools/merge-pdf/" className="feature-card" style={{ display: "block" }}>
              <h3>Merge PDF — free</h3>
              <p>Combine up to 20 PDFs into one file, arranged in the order you choose.</p>
              <span style={{ color: "var(--primary-color)", fontWeight: 700 }}>Merge PDFs →</span>
            </a>
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section className="section text-center" style={{ backgroundColor: "var(--card-bg)" }}>
        <div className="container">
          <p className="eyebrow">Privacy</p>
          <h2>Your documents stay yours</h2>
          <p className="lead" style={{ marginBottom: "1.75rem" }}>
            Local storage by default, no account to start, Google tokens kept on-device.
            Transparency you can verify in our policy.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/privacy-policy/" className="btn btn-secondary">Read Privacy Policy</a>
            <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Get SimpleSign for iOS</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section" style={{ scrollMarginTop: "80px" }}>
        <div className="container">
          <p className="eyebrow text-center">FAQ</p>
          <h2 className="text-center">Frequently asked questions</h2>
          <div className="faq-list">
            {faqs.map((f) => (
              <div key={f.q} className="faq-item">
                <h3 style={{ fontSize: "1.05rem" }}>{f.q}</h3>
                <p style={{ opacity: 0.85 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <h2>Ready to ditch the printer?</h2>
            <p>Join users signing PDFs, scanning documents, and backing up to Google Drive with SimpleSign — free to download, rated {siteConfig.app.rating.toFixed(1)} stars.</p>
            <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Download on the App Store</a>
          </div>
        </div>
      </section>
    </div>
  );
}
