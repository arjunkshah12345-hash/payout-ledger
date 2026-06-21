import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteName, siteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stripe payout reconciliation software for small SaaS teams",
    template: `%s | ${siteName}`,
  },
  description:
    "Payout Ledger helps small SaaS finance teams reconcile Stripe payouts, fees, refunds, and exceptions without rebuilding another close spreadsheet.",
  applicationName: siteName,
  category: "Accounting software",
  keywords: [
    "stripe payout reconciliation",
    "stripe reconciliation software",
    "stripe payout reconciliation software",
    "xero stripe reconciliation",
    "quickbooks stripe reconciliation",
    "netsuite stripe reconciliation",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Stripe payout reconciliation software for small SaaS teams",
    description:
      "Reconcile Stripe payouts, fees, refunds, and exceptions before month-end close turns into spreadsheet cleanup.",
    url: siteUrl,
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Stripe payout reconciliation software for small SaaS teams",
    description:
      "Reconcile Stripe payouts, fees, refunds, and exceptions before month-end close turns into spreadsheet cleanup.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
