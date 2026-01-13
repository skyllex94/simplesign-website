

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero section text-center">
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem', background: 'linear-gradient(to right, var(--primary-color), #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Document Signer: SimpleSign
          </h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem', opacity: 0.9 }}>
            The easiest way to sign, scan, and backup your documents securely. 
            Seamlessly integrated with Google Drive for reliable cloud backups.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a 
              href="https://apps.apple.com/us/app/document-signer-simplesign/id6502412936" 
              className="btn btn-primary"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Download on App Store
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features section" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="container">
          <h2 className="text-center mb-8">Key Features</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            <FeatureCard 
              title="Easy Signing" 
              description="Create your signature once and apply it to any document instantly. Support for typing, drawing, or scanning signatures."
            />
            <FeatureCard 
              title="Smart Scanner" 
              description="Turn physical documents into high-quality PDFs with our built-in scanner. Intelligent edge detection included."
            />
            <FeatureCard 
              title="Secure Backup" 
              description="Keep your important signed documents safe. Automatically backup and sync your files with Google Drive."
            />
          </div>
        </div>
      </section>

      {/* Trust/Safety */}
      <section className="section text-center">
        <div className="container">
          <h2>Your Privacy Matters</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            We believe in complete transparency. SimpleSign is designed to keep your data secure and private.
            Your documents belong to you, and we ensure they stay that way.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div style={{ 
      padding: '2rem', 
      borderRadius: '1rem', 
      border: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-color)' 
    }}>
      <h3 className="mb-2">{title}</h3>
      <p style={{ opacity: 0.8 }}>{description}</p>
    </div>
  );
}
