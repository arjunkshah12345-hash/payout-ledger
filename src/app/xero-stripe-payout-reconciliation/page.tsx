import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "Why does Stripe reconciliation get messy in Xero?",
    answer:
      "Because the bank deposit lands net of Stripe fees, refunds, disputes, and payout timing differences while Xero still needs the gross activity explained before close.",
  },
  {
    question: "Can I reconcile Stripe payouts in Xero with a spreadsheet?",
    answer:
      "Yes, but most teams end up maintaining clearing-account logic, fee adjustments, refund rows, and an exceptions list by hand every month.",
  },
  {
    question: "Where does Payout Ledger fit if Xero is still the accounting system?",
    answer:
      "Payout Ledger sits before the Xero entry. You reconcile the Stripe CSV in the browser, separate the close components, then hand accounting a cleaner summary.",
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
  title: "Xero Stripe payout reconciliation for small SaaS finance teams",
  description:
    "Fix Xero Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the month-end close turns into spreadsheet cleanup.",
  alternates: {
    canonical: "/xero-stripe-payout-reconciliation",
  },
  openGraph: {
    title: "Xero Stripe payout reconciliation for small SaaS finance teams",
    description:
      "Fix Xero Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the month-end close turns into spreadsheet cleanup.",
    url: "https://payout-ledger-seven.vercel.app/xero-stripe-payout-reconciliation",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Xero Stripe payout reconciliation for small SaaS finance teams",
    description:
      "Fix Xero Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the month-end close turns into spreadsheet cleanup.",
  },
};

const xeroSteps = [
  "Export the Stripe payout or balance transaction data for the close period.",
  "Separate gross charges, fees, refunds, disputes, and reserve movements into explicit categories.",
  "Match the net payout that hit the bank feed back to the underlying Stripe activity.",
  "Prepare the cleaner summary finance can post into Xero without rebuilding the workbook.",
  "Hold back missing references and timing mismatches in an exceptions list before sign-off.",
];

const failureSignals = [
  "The Stripe payout in Xero never matches the visible sales total.",
  "Finance keeps forcing the tie-out with clearing-account or manual journal adjustments.",
  "Refund timing crosses periods and breaks the close review.",
  "One missing Stripe reference turns the reconciliation into row-by-row cleanup.",
];

const comparisonRows = [
  ["Deposit tie-out", "Manual clearing-account logic and spreadsheet cleanup", "Gross, fees, refunds, and net payout separated in one pass"],
  ["Exception review", "Comments split across Xero and a workbook", "Visible exceptions ledger before accounting entry"],
  ["Close speed", "Repeat the same fee and refund logic each month", "Open the Stripe CSV and reconcile in minutes"],
  ["Data handling", "Workbook copies shared around the finance close", "CSV stays in the browser on the local device"],
];

export default function XeroStripePayoutReconciliationPage() {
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
          <i /> Xero close workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Xero Stripe payout reconciliation</p>
        <h1>Fix Stripe payout reconciliation before Xero turns the close into spreadsheet cleanup.</h1>
        <p className="seo-lead">
          If the Stripe deposit in Xero never matches the sales activity behind it, the close usually breaks upstream.
          This page shows the reconciliation workflow, the usual failure points, and the faster path to a cleaner
          Stripe handoff.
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
          <li>Built for small SaaS teams that still close Stripe into Xero.</li>
          <li>Separates gross sales, fees, refunds, and net payout before accounting entry.</li>
          <li>Keeps the Stripe CSV in the browser on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Why this breaks</p>
          <h2>Why Xero and Stripe payouts drift apart</h2>
          <p>
            Xero sees the cash movement. Stripe sees the full payment history behind it. Fees, refunds, disputes, and
            payout timing differences sit between those views and create month-end noise.
          </p>
          <ul>
            {failureSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">Manual workflow</p>
          <h2>The Stripe-to-Xero reconciliation steps most teams still do by hand</h2>
          <ol className="seo-steps">
            {xeroSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>Xero spreadsheet cleanup vs. Payout Ledger</h2>
        <p>
          If you are still deciding whether to keep the manual process, compare this workflow against a{" "}
          <Link href="/stripe-reconciliation-template">spreadsheet template</Link>, a{" "}
          <Link href="/stripe-payout-reconciliation-report">manual close report</Link>, or the{" "}
          <Link href="/quickbooks-online-stripe-payout-reconciliation">QuickBooks Online version of the same problem</Link>.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Manual Xero workflow</th>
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
        <h2>What finance should have before posting the Stripe month-end entry into Xero</h2>
        <ol className="seo-steps">
          <li>Gross Stripe volume separated from fees deducted before payout.</li>
          <li>Refunds, disputes, and reserve movements isolated into explicit buckets.</li>
          <li>The expected net payout matched to the bank feed deposit that hits Xero.</li>
          <li>A short exceptions list for rows that still need review before sign-off.</li>
          <li>A handoff summary accounting can use without another spreadsheet pass.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the manual Xero workflow</h2>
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
        <h2>Reconcile the Stripe payout first, then hand Xero a cleaner close.</h2>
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
