"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "Screenshots" },
  { href: "/#faq", label: "FAQ" },
  { href: "/tools/", label: "Tools" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav">
      <div className="container nav-inner">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          <img
            src="/icon.jpg"
            alt="SimpleSign app icon - document signer app"
            style={{ height: "32px", width: "32px", borderRadius: "8px" }}
            width={32}
            height={32}
          />
          SimpleSign
        </Link>

        {/* Desktop links */}
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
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

        {/* Mobile hamburger */}
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile dropdown panel */}
      {open && (
        <div className="container">
          <div className="mobile-menu">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ marginTop: "0.5rem", width: "100%" }}
            >
              Get the app
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
