import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <div className="container section">
      <h1 className="mb-4">Terms of Service</h1>
      <p className="mb-8"><strong>Effective Date:</strong> June 01, 2025</p>

      <h2>1. Agreement to Terms</h2>
      <p className="mb-8">
        By downloading or using Document Signer: SimpleSign (the "App"), these terms will automatically apply to you – you should make sure therefore that you read them carefully before using the App.
      </p>

      <h2>2. Intellectual Property</h2>
      <p className="mb-8">
        The App itself, and all the trademarks, copyright, database rights, and other intellectual property rights related to it, still belong to Zion Studios LLC. You are not allowed to copy or modify the App, any part of the App, or our trademarks in any way.
      </p>

      <h2>3. Restrictions</h2>
      <p className="mb-8">
        You are not allowed to attempt to extract the source code of the App, and you also shouldn't try to translate the App into other languages or make derivative versions.
      </p>

      <h2>4. App Services</h2>
      <p className="mb-8">
        The App is provided to you to help you sign and manage documents. We reserve the right to make changes to the App or to charge for its services, at any time and for any reason. We will never charge you for the App or its services without making it very clear to you exactly what you're paying for.
      </p>

      <h2>5. Google Drive Integration</h2>
      <p className="mb-8">
        Our App offers integration with Google Drive to allow for cloud backups. By using this feature, you agree to comply with Google's Terms of Service. We are not responsible for any data loss that may occur on Google's platform.
      </p>

      <h2>6. Changes to This Terms of Service</h2>
      <p className="mb-8">
        We may update our Terms of Service from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Terms of Service on this page. These changes are effective immediately after they are posted on this page.
      </p>

      <h2>7. Contact Us</h2>
      <p className="mb-8">
        If you have any questions or suggestions about our Terms of Service, do not hesitate to contact us at support@zionstudios.example.com.
      </p>

      <div className="mb-8">
        <Link to="/" style={{ color: 'var(--primary-color)' }}>← Back to Home</Link>
      </div>
    </div>
  );
}
