import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://payout-ledger-seven.vercel.app"),
  title: "Payout Ledger | Stripe reconciliation without spreadsheets",
  description: "Turn Stripe payout exports into a clean reconciliation ledger in seconds.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Payout Ledger | Stripe reconciliation without spreadsheets",
    description: "Turn Stripe payout exports into a clean reconciliation ledger in seconds.",
    url: "https://payout-ledger-seven.vercel.app/",
    siteName: "Payout Ledger",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Payout Ledger | Stripe reconciliation without spreadsheets",
    description: "Turn Stripe payout exports into a clean reconciliation ledger in seconds.",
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
