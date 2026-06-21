import type { Metadata } from "next";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  safeJsonLd,
  siteName,
  siteUrl,
} from "@/lib/seo";
import PayoutLedgerClient from "./payout-ledger-client";

const homeFaqs = [
  {
    question: "What does Payout Ledger do?",
    answer:
      "Payout Ledger reconciles Stripe payout exports into gross sales, fees, refunds, and exceptions so a small finance team can close the books faster.",
  },
  {
    question: "Who is Payout Ledger for?",
    answer:
      "It is built for small SaaS finance operators who still export Stripe data and want a cleaner month-end close without another spreadsheet workflow.",
  },
  {
    question: "Does the Stripe CSV leave my browser?",
    answer:
      "No. The reconciliation runs in the browser so the CSV stays on the local device where you open it.",
  },
];

const homeSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "19",
      priceCurrency: "USD",
      url: siteUrl,
    },
    description:
      "Stripe payout reconciliation software for small SaaS finance teams that need gross sales, fees, refunds, and exceptions separated before month-end close.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
  },
  buildFaqSchema(homeFaqs),
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
  ]),
];

export const metadata: Metadata = buildMetadata({
  title: "Stripe payout reconciliation software for small SaaS teams",
  description:
    "Reconcile Stripe payouts, fees, refunds, and exceptions in minutes with browser-based software built for small SaaS month-end close workflows.",
  path: "/",
  type: "website",
  keywords: [
    "stripe payout reconciliation software",
    "stripe reconciliation software",
    "stripe payout reconciliation",
    "small saas finance software",
  ],
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeSchemas) }}
      />
      <PayoutLedgerClient hasAccess={false} />
    </>
  );
}
