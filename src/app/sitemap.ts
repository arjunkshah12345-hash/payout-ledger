import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-06-21T17:10:00.000Z");

  return [
    {
      url: "https://payout-ledger-seven.vercel.app/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/stripe-payout-reconciliation-software",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/stripe-reconciliation-template",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/stripe-payout-reconciliation-report",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/quickbooks-online-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/xero-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/freshbooks-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/wave-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/zoho-books-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/sage-intacct-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/netsuite-stripe-payout-reconciliation",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.76,
    },
    {
      url: "https://payout-ledger-seven.vercel.app/stripe-connector-for-netsuite-alternative",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.77,
    },
  ];
}
