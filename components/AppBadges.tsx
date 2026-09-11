import { siteConfig } from "@/lib/site";

export function StarRating({ compact = false }: { compact?: boolean }) {
  const full = Math.round(siteConfig.app.rating);
  return (
    <span
      className="rating-row"
      style={compact ? { marginBottom: 0 } : undefined}
      aria-label={`Rated ${siteConfig.app.rating.toFixed(2)} out of 5 from ${siteConfig.app.ratingCount} ratings`}
    >
      <span className="stars" aria-hidden="true">
        {"★".repeat(full)}
        {"☆".repeat(Math.max(0, 5 - full))}
      </span>
      <span>
        {siteConfig.app.rating.toFixed(1)} • {siteConfig.app.ratingCount} ratings
      </span>
    </span>
  );
}

export function AppStoreButtons() {
  return (
    <div className="hero-cta">
      <a
        href={siteConfig.appStoreUrl}
        className="btn btn-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Download on the App Store
      </a>
      <a href="#screenshots" className="btn btn-secondary">
        See screenshots
      </a>
    </div>
  );
}
