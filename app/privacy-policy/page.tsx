import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the SimpleSign Privacy Policy: what data Document Signer: SimpleSign collects, how Google Drive backup works, data retention, security, and how to contact Zion Studios LLC.",
  alternates: {
    canonical: `${siteConfig.url}/privacy-policy/`,
  },
  openGraph: {
    title: "Privacy Policy | SimpleSign",
    description:
      "How SimpleSign handles your documents, Google Drive data, retention and security.",
    url: `${siteConfig.url}/privacy-policy/`,
    type: "article",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container section prose">
      <h1 className="mb-4">Privacy Policy</h1>
      <p className="mb-4">
        <strong>Last updated:</strong> June 01, 2025
      </p>

      <p className="mb-8">
        Thank you for choosing Document Signer: SimpleSign (“we,” “us,” or
        “our”). This Privacy Policy explains how we collect, use, disclose,
        and safeguard your information when you use our mobile application
        (the “App”).
      </p>

      <h2>1. Information We Collect</h2>
      <p className="mb-4">
        <strong>Personal Data:</strong> We do not collect personally
        identifiable information (PII) such as your name, email address, or
        phone number unless you voluntarily provide it to us (e.g., when
        contacting support).
      </p>
      <p className="mb-4">
        <strong>Document Data:</strong> The App processes documents you scan
        or import. These documents are stored locally on your device. We do
        not have access to your documents unless you explicitly share them
        with us for support purposes.
      </p>
      <p className="mb-8">
        <strong>Information from Third-Party Services:</strong> If you choose
        to link the App to your Google Drive account for backup purposes, we
        will access your Google Drive to upload and download specific files
        related to the App. We do not access other files in your Google
        Drive. We store this authentication token locally on your device.
      </p>

      <h2>2. Use of Your Information</h2>
      <p className="mb-8">
        We use the information we collect primarily to provide, maintain, and
        improve the App. Specifically:
      </p>
      <ul className="mb-8">
        <li>To enable the document scanning and signing functionality.</li>
        <li>
          To facilitate the backup and sync of your documents to your own
          Google Drive account.
        </li>
        <li>To respond to your comments and questions (customer support).</li>
      </ul>

      <h2>3. Google User Data</h2>
      <p className="mb-8">
        If you connect the App to your Google account:
        <br />
        <br />
        <strong>Access:</strong> The App will have access to the specific
        folders or files it creates in your Google Drive, as well as files
        you explicitly select to import.
        <br />
        <strong>Use:</strong> This access is strictly used to perform the
        backup and restore functions you initiate.
        <br />
        <strong>Storage:</strong> We do not store your Google credentials on
        our servers. Authentication is handled directly with Google, and
        tokens are stored securely on your device.
        <br />
        <strong>Sharing:</strong> We do not share your Google User Data with
        any third parties, including for advertising purposes.
      </p>

      <h2>4. Data Retention</h2>
      <p className="mb-8">
        All documents created or imported into the App are stored locally on
        your device. If you delete the App, this data may be lost unless you
        have enabled cloud backup.
      </p>

      <h2>5. Security</h2>
      <p className="mb-8">
        We take reasonable measures to help protect information about you
        from loss, theft, misuse, and unauthorized access. However, no
        security system is impenetrable, and we cannot guarantee the security
        of our systems 100%.
      </p>

      <h2>6. Contact Us</h2>
      <p className="mb-8">
        If you have questions or comments about this Privacy Policy, please
        contact us at:
        <br />
        <strong>Zion Studios LLC</strong>
        <br />
        Email: {siteConfig.supportEmail}
      </p>
    </div>
  );
}
