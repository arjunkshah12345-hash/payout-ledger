import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "Why does a Stripe deposit not match the sales total in QuickBooks Online?",
    answer:
      "Because the bank deposit is net of Stripe fees, refunds, disputes, and timing differences. QuickBooks only sees the cash deposit unless you break the payout back into its underlying transactions first.",
  },
  {
    question: "Can I reconcile Stripe payouts in QuickBooks Online with a spreadsheet?",
    answer:
      "Yes, but most teams end up maintaining a holding account, fee rows, refund adjustments, and an exceptions list by hand. That works until one missing reference or payout timing mismatch turns the close into cleanup work.",
  },
  {
    question: "Where does Payout Ledger fit if QuickBooks is still my system of record?",
    answer:
      "Payout Ledger sits before the accounting entry. You reconcile the Stripe CSV in the browser, separate gross volume, fees, refunds, and exceptions, then bring a cleaner summary into QuickBooks.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const metadata: Metadata = {
  title: "QuickBooks Online Stripe payout reconciliation for small SaaS teams",
  description:
    "Fix QuickBooks Online Stripe payout reconciliation by separating gross sales, fees, refunds, and exceptions before the month-end close breaks.",
  alternates: {
    canonical: "/quickbooks-online-stripe-payout-reconciliation",
  },
  openGraph: {
    title: "QuickBooks Online Stripe payout reconciliation for small SaaS teams",
    description:
      "Fix QuickBooks Online Stripe payout reconciliation by separating gross sales, fees, refunds, and exceptions before the month-end close breaks.",
    url: "https://payout-ledger-seven.vercel.app/quickbooks-online-stripe-payout-reconciliation",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "QuickBooks Online Stripe payout reconciliation for small SaaS teams",
    description:
      "Fix QuickBooks Online Stripe payout reconciliation by separating gross sales, fees, refunds, and exceptions before the month-end close breaks.",
  },
};

const quickbooksSteps = [
  "Export the Stripe payout or balance transaction data for the close period.",
  "Split gross charges, Stripe fees, refunds, disputes, and reserve movements into separate buckets.",
  "Match the net payout that hit the bank back to the underlying Stripe activity.",
  "Prepare the cleaner summary that finance can post into QuickBooks Online.",
  "Hold back exceptions with missing references or timing mismatches for review before close.",
];

const failureSignals = [
  "The Stripe deposit in QuickBooks Online never equals the visible sales total.",
  "Operators keep adding manual fee, refund, or clearing-account rows to force a tie-out.",
  "Refund timing crosses periods and breaks the month-end close.",
  "One missing Stripe reference turns the reconciliation into row-by-row investigation.",
];

const comparisonRows = [
  ["Deposit tie-out", "Manual holding account and spreadsheet cleanup", "Gross, fees, refunds, and net payout separated in one pass"],
  ["Exception review", "Scattered notes across QuickBooks and spreadsheets", "Visible exceptions ledger before entries reach accounting"],
  ["Close speed", "Repeat the same fee and refund logic each month", "Open the Stripe CSV and reconcile in minutes"],
  ["Data handling", "Shared workbook copies around the accounting close", "CSV stays in the browser on the local device"],
];

export default function QuickBooksOnlineStripePayoutReconciliationPage() {
  return (
    <main className="seo-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="topbar">
        <Link className="brand" href="/">
          <span>PL</span> Payout Ledger
        </Link>
        <div className="status">
          <i /> QuickBooks close workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">QuickBooks Online Stripe payout reconciliation</p>
        <h1>Fix Stripe payout reconciliation before QuickBooks Online turns it into month-end cleanup.</h1>
        <p className="seo-lead">
          If the Stripe deposit in QuickBooks Online never matches the sales total on screen, the problem is usually
          upstream. This page shows the reconciliation workflow, the common breakpoints, and the faster way to hand
          finance a clean Stripe close.
        </p>
        <div className="seo-actions">
          <form action="/api/checkout" method="post">
            <button className="primary seo-primary" type="submit">
              Start monthly subscription
            </button>
          </form>
          <Link className="seo-secondary" href="/stripe-payout-reconciliation">
            Read the core Stripe guide
          </Link>
        </div>
        <ul className="seo-points">
          <li>Built for small SaaS teams that still close Stripe into QuickBooks Online.</li>
          <li>Separates gross sales, fees, refunds, and net payout before accounting entry.</li>
          <li>Keeps the Stripe CSV in the browser on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Why this breaks</p>
          <h2>Why QuickBooks Online and Stripe deposits drift apart</h2>
          <p>
            QuickBooks records the bank deposit. Stripe records the full transaction history behind it. The gap between
            those two views is where fees, refunds, disputes, reserve movements, and timing differences create close
            noise.
          </p>
          <ul>
            {failureSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">Manual workflow</p>
          <h2>The Stripe-to-QuickBooks reconciliation steps most teams still do by hand</h2>
          <ol className="seo-steps">
            {quickbooksSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>QuickBooks spreadsheet cleanup vs. Payout Ledger</h2>
        <p>
          If you are still deciding whether to keep the manual process, compare this workflow against a{" "}
          <Link href="/stripe-reconciliation-template">spreadsheet template</Link> or a{" "}
          <Link href="/stripe-payout-reconciliation-report">manual close report</Link>.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Manual QuickBooks workflow</th>
                <th>Payout Ledger</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([area, manual, product]) => (
                <tr key={area}>
                  <td>{area}</td>
                  <td>{manual}</td>
                  <td>{product}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="seo-section">
        <p className="step">What the close needs</p>
        <h2>What finance should have before posting the Stripe month-end entry</h2>
        <ol className="seo-steps">
          <li>Gross Stripe volume separated from the fees deducted before payout.</li>
          <li>Refunds, disputes, and reserve movements isolated into explicit buckets.</li>
          <li>The expected net payout matched to the bank deposit that hit QuickBooks Online.</li>
          <li>A short exceptions list for rows that still need review before sign-off.</li>
          <li>A handoff summary that accounting can use without rebuilding the spreadsheet.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the manual QuickBooks workflow</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <article className="faq-item" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="seo-cta">
        <p className="step">Ready to stop forcing the deposit to match</p>
        <h2>Reconcile the Stripe payout first, then hand QuickBooks a cleaner close.</h2>
        <p>
          Payout Ledger is a $19 per month Stripe reconciliation workflow for small SaaS teams that need the numbers,
          the payout tie-out, and the exceptions handled before the accounting entry is posted.
        </p>
        <div className="seo-actions">
          <form action="/api/checkout" method="post">
            <button className="primary seo-primary" type="submit">
              Start monthly subscription
            </button>
          </form>
          <Link className="seo-secondary" href="/">
            Open the live product
          </Link>
        </div>
      </section>
    </main>
  );
}
