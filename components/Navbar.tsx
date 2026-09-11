import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        backgroundColor: "var(--nav-bg)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border-color)",
        zIndex: 1000,
        padding: "0.85rem 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: "1.2rem",
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
          }}
        >
          <img
            src="/icon.jpg"
            alt="SimpleSign app icon - document signer app"
            style={{ height: "32px", width: "32px", borderRadius: "8px" }}
            width={32}
            height={32}
          />
          SimpleSign
        </Link>
        <div
          style={{
            display: "flex",
            gap: "1.4rem",
            alignItems: "center",
            fontSize: "0.95rem",
            fontWeight: 600,
          }}
        >
          <Link href="/#features">Features</Link>
          <Link href="/#screenshots">Screenshots</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/tools/">Tools</Link>
          <a
            href={siteConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: "0.55rem 1rem", fontSize: "0.9rem" }}
          >
            Get the app
          </a>
        </div>
      </div>
    </nav>
  );
}
