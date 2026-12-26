import type { Metadata } from "next";
import { LegalBulletList, LegalDocumentLayout, type LegalSection } from "@/components/legal/legal-document-layout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how DIOMIR Professional collects, uses and protects information when you use our website.",
};

const sections: LegalSection[] = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: <>
      <p>We may collect the following information:</p>
      <LegalBulletList items={["Full name", "Email address", "Phone number", "Contact form submissions", "Product and business enquiries", "IP address, browser type and device information", "Website usage and browsing information"]} />
    </>,
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    content: <>
      <p>We may use your information to:</p>
      <LegalBulletList items={["Respond to customer enquiries.", "Provide product information and customer support.", "Process orders, where online purchasing is available.", "Improve our website, products and services.", "Communicate relevant updates and promotional offers, where permitted.", "Prevent fraudulent or unauthorized activities.", "Comply with applicable legal obligations."]} />
    </>,
  },
  {
    id: "cookies-and-tracking",
    title: "Cookies and Tracking Technologies",
    content: <>
      <p>Our website may use cookies and similar technologies to improve browsing experiences, remember preferences and understand website performance.</p>
      <p>You can manage or disable cookies through your browser settings. Certain website features may not function properly if cookies are disabled.</p>
    </>,
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    content: <>
      <p>We do not sell or rent your personal information.</p>
      <p>Where necessary, information may be shared with authorized service providers, including:</p>
      <LegalBulletList items={["Website hosting providers", "Payment service providers, where applicable", "Delivery and logistics partners", "Customer support providers", "Government or regulatory authorities where legally required"]} />
    </>,
  },
  {
    id: "data-security",
    title: "Data Security",
    content: <>
      <p>We take reasonable technical and organizational measures to protect personal information against unauthorized access, misuse, disclosure or loss.</p>
      <p>However, no method of online transmission or electronic storage can guarantee absolute security.</p>
    </>,
  },
  {
    id: "data-retention",
    title: "Data Retention",
    content: <p>Personal information is retained only for as long as reasonably necessary to fulfill the purposes described in this policy or comply with applicable legal requirements.</p>,
  },
  {
    id: "privacy-rights",
    title: "Your Privacy Rights",
    content: <>
      <p>Subject to applicable law, you may have the right to:</p>
      <LegalBulletList items={["Access your personal information.", "Request correction of inaccurate information.", "Request deletion of personal information.", "Withdraw consent where applicable.", "Opt out of promotional communications.", "Raise a privacy-related complaint."]} />
    </>,
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites",
    content: <p>Our website may contain links to third-party websites. DIOMIR Professional is not responsible for their privacy practices or content.</p>,
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    content: <p>Our website is not intended to knowingly collect personal information from children without appropriate parental or guardian consent, where required by law.</p>,
  },
  {
    id: "policy-changes",
    title: "Changes to This Privacy Policy",
    content: <p>We may update this Privacy Policy from time to time. Updated versions will be published on this page with the revised date.</p>,
  },
  {
    id: "privacy-contact",
    title: "Contact Us",
    content: <>
      <p>For privacy-related questions, requests or complaints, please contact:</p>
      <div className="mt-4 rounded-2xl border border-border bg-secondary/70 p-4 sm:p-5">
        <p className="font-semibold text-foreground">DIOMIR Professional</p>
        <p className="mt-3">Email: <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
        <p>Phone: <a className="font-medium text-primary underline underline-offset-4" href={`tel:${siteConfig.contact.phone}`}>+91 {siteConfig.contact.phone}</a></p>
        <p>Address: {siteConfig.contact.address}</p>
        <p className="mt-3">Privacy/Grievance Contact: Please use the email or phone number above.</p>
      </div>
    </>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      introduction="At DIOMIR Professional, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store and protect information when you visit or interact with our website."
      updatedOn="December 26, 2026"
      sections={sections}
    />
  );
}
