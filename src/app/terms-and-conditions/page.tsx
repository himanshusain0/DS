import type { Metadata } from "next";
import { LegalBulletList, LegalDocumentLayout, type LegalSection } from "@/components/legal/legal-document-layout";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Review the terms that govern the use of the DIOMIR Professional website and product information.",
};

const sections: LegalSection[] = [
  {
    id: "about-diomir",
    title: "About DIOMIR Professional",
    content: <>
      <p>DIOMIR Professional offers professional hair care products, including:</p>
      <LegalBulletList items={["Advance Repair Shampoo", "Advance Repair Conditioner", "Advance Repair Hair Serum", "Other hair care products introduced from time to time"]} />
    </>,
  },
  {
    id: "website-usage",
    title: "Website Usage",
    content: <>
      <p>You agree to use this website only for lawful purposes.</p>
      <p>You must not:</p>
      <LegalBulletList items={["Provide false or misleading information.", "Attempt unauthorized access to website systems.", "Distribute harmful software or malicious content.", "Misuse our brand name, images or product information.", "Interfere with the operation or security of the website."]} />
    </>,
  },
  {
    id: "product-information",
    title: "Product Information",
    content: <p>We make reasonable efforts to ensure that product descriptions, ingredients, packaging images and other information are accurate. Product packaging, appearance and formulations may change over time. Please refer to the actual product label for the latest information, ingredients, warnings and directions for use.</p>,
  },
  {
    id: "product-usage-safety",
    title: "Product Usage and Safety",
    content: <>
      <p>DIOMIR Professional hair care products should be used according to the instructions provided on their respective packaging.</p>
      <LegalBulletList items={["Products are intended for external use only.", "Avoid direct contact with eyes.", "Keep products out of reach of children.", "Check the ingredient list for known allergies or sensitivities.", "Discontinue use if irritation or an adverse reaction occurs.", "Seek appropriate medical advice if symptoms persist."]} />
      <p>Individual results may vary depending on hair type, condition, application and usage.</p>
      <p>Our products are cosmetic hair care products and are not intended to diagnose, treat or cure medical conditions.</p>
    </>,
  },
  {
    id: "product-images",
    title: "Product Images and Representation",
    content: <>
      <p>Product images displayed on the website are for illustrative purposes.</p>
      <p>Actual product appearance, colour and packaging may vary slightly due to lighting, screen settings, manufacturing updates or digital image presentation.</p>
    </>,
  },
  {
    id: "pricing-availability",
    title: "Pricing and Availability",
    content: <p>Where products are offered for online purchase, prices will be displayed in Indian Rupees (INR), unless otherwise stated. Prices, promotional offers and product availability may change. Any applicable taxes and delivery charges will be disclosed as required before order confirmation.</p>,
  },
  {
    id: "orders-payments",
    title: "Orders and Payments",
    content: <>
      <p>Where online purchasing is available:</p>
      <LegalBulletList items={["Customers must provide accurate billing and delivery information.", "Orders are subject to product availability and confirmation.", "Payments must be completed through supported payment methods.", "Order cancellation and refund requests will be handled according to applicable law and our published policies."]} />
    </>,
  },
  {
    id: "shipping-returns-refunds",
    title: "Shipping, Returns and Refunds",
    content: <>
      <p>Where applicable, shipping, delivery, cancellation, return and refund conditions will be governed by our separate published policies and applicable consumer protection laws.</p>
      <p>Nothing in these terms limits a customer’s statutory consumer rights.</p>
    </>,
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: <p>Website content, including the DIOMIR Professional brand name, logos, product designs, photographs, graphics and written materials, belongs to DIOMIR Professional or its respective rights holders. Unauthorized copying, reproduction, modification or commercial use is prohibited, except where permitted by law or written authorization.</p>,
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: <p>To the extent permitted by applicable law, DIOMIR Professional shall not be responsible for losses resulting from unauthorized website use, improper product application or use contrary to product instructions. Nothing in these terms excludes liability that cannot lawfully be excluded or restricted.</p>,
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    content: <p>Our website may contain links to external websites or services. We are not responsible for their content, availability or independent practices.</p>,
  },
  {
    id: "privacy",
    title: "Privacy",
    content: <p>Your use of this website is also governed by our <a className="font-medium text-primary underline underline-offset-4" href="/privacy-policy">Privacy Policy</a>, which explains how personal information is collected and processed.</p>,
  },
  {
    id: "changes-to-terms",
    title: "Changes to Terms",
    content: <p>DIOMIR Professional may update these Terms and Conditions from time to time. Revised terms will be published on this page.</p>,
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content: <p>These Terms and Conditions shall be governed by the applicable laws of India, without restricting any mandatory consumer rights or legal remedies available to customers.</p>,
  },
  {
    id: "terms-contact",
    title: "Contact Information",
    content: <>
      <p>For questions regarding these Terms and Conditions, please contact:</p>
      <div className="mt-4 rounded-2xl border border-border bg-secondary/70 p-4 sm:p-5">
        <p className="font-semibold text-foreground">DIOMIR Professional</p>
        <p className="mt-3">Email: <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
        <p>Phone: <a className="font-medium text-primary underline underline-offset-4" href={`tel:${siteConfig.contact.phone}`}>+91 {siteConfig.contact.phone}</a></p>
        <p>Address: {siteConfig.contact.address}</p>
      </div>
    </>,
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      title="Terms and Conditions"
      introduction="Welcome to DIOMIR Professional. These Terms and Conditions govern your access to and use of our website, products and related services. By accessing or using this website, you agree to these terms."
      updatedOn="December 26, 2026"
      sections={sections}
    />
  );
}
