import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "Why does the Stripe payout not match what finance expects in Sage Intacct?",
    answer:
      "Because the bank deposit is net of Stripe fees, refunds, disputes, and payout timing differences while Sage Intacct still needs the underlying gross activity explained before the close.",
  },
  {
    question: "Can Sage Intacct reconcile Stripe payouts on its own?",
    answer:
      "It can record the accounting result, but most teams still have to separate gross sales, fees, refunds, and exceptions before they have a clean month-end Stripe handoff.",
  },
  {
    question: "Where does Payout Ledger fit if Sage Intacct stays the system of record?",
    answer:
      "Payout Ledger sits before the accounting handoff. You reconcile the Stripe CSV in the browser, isolate the payout drivers, and then bring a cleaner summary into Sage Intacct.",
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
  title: "Sage Intacct Stripe payout reconciliation for SaaS finance teams",
  description:
    "Fix Sage Intacct Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close becomes a manual cleanup loop.",
  alternates: {
    canonical: "/sage-intacct-stripe-payout-reconciliation",
  },
  openGraph: {
    title: "Sage Intacct Stripe payout reconciliation for SaaS finance teams",
    description:
      "Fix Sage Intacct Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close becomes a manual cleanup loop.",
    url: "https://payout-ledger-seven.vercel.app/sage-intacct-stripe-payout-reconciliation",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Sage Intacct Stripe payout reconciliation for SaaS finance teams",
    description:
      "Fix Sage Intacct Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close becomes a manual cleanup loop.",
  },
};

const reconciliationSteps = [
  "Export the Stripe payout or balance transaction data for the close period.",
  "Separate gross charges, fees, refunds, disputes, and reserve movements into explicit buckets.",
  "Match the expected net payout back to the bank deposit finance is tying out in Sage Intacct.",
  "Prepare the cleaner reconciliation summary that can be posted without another spreadsheet pass.",
  "Hold back missing references and timing mismatches in an exceptions list before close sign-off.",
];

const failureSignals = [
  "The Stripe deposit lands in the bank, but Sage Intacct still cannot explain the difference without spreadsheet cleanup.",
  "Finance rebuilds fee, refund, and payout timing rows by hand each close.",
  "Refund or dispute timing crosses periods and muddies the monthly tie-out.",
  "One missing Stripe reference forces a row-by-row investigation before the entry can be posted.",
];

const comparisonRows = [
  ["Deposit tie-out", "Manual workbook cleanup around the Sage Intacct posting", "Gross, fees, refunds, and net payout separated in one pass"],
  ["Exception review", "Close notes split across sheets and accounting workpapers", "Visible exceptions ledger before the accounting entry"],
  ["Close speed", "Repeat the same Stripe cleanup every month", "Open the Stripe CSV and reconcile in minutes"],
  ["Data handling", "CSV copies and workbooks passed around finance", "CSV stays in the browser on the local device"],
];

export default function SageIntacctStripePayoutReconciliationPage() {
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
          <i /> Sage Intacct close workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Sage Intacct Stripe payout reconciliation</p>
        <h1>Fix Stripe payout reconciliation before Sage Intacct inherits a spreadsheet mess.</h1>
        <p className="seo-lead">
          If the Stripe deposit never cleanly ties back to the activity finance needs to post in Sage Intacct, the
          problem usually starts before the accounting entry. This page shows the workflow, the failure points, and
          the faster way to hand finance a cleaner Stripe close.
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
          <li>Built for SaaS finance teams closing Stripe into Sage Intacct.</li>
          <li>Separates gross sales, fees, refunds, and net payout before the accounting handoff.</li>
          <li>Keeps the Stripe CSV in the browser on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Why this breaks</p>
          <h2>Why Sage Intacct and Stripe payouts drift apart</h2>
          <p>
            Sage Intacct handles the accounting entry. Stripe holds the payment-level activity behind the deposit.
            Fees, refunds, disputes, and payout timing differences sit between those views and create close friction.
          </p>
          <ul>
            {failureSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">Manual workflow</p>
          <h2>The Stripe-to-Sage Intacct reconciliation steps most teams still do by hand</h2>
          <ol className="seo-steps">
            {reconciliationSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>Sage Intacct spreadsheet cleanup vs. Payout Ledger</h2>
        <p>
          If you are still deciding whether to keep the manual process, compare this workflow against a{" "}
          <Link href="/stripe-reconciliation-template">spreadsheet template</Link>, a{" "}
          <Link href="/stripe-payout-reconciliation-report">manual close report</Link>, or the{" "}
          <Link href="/xero-stripe-payout-reconciliation">Xero version of the same problem</Link>.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Manual Sage Intacct workflow</th>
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
        <h2>What finance should have before posting the Stripe month-end entry into Sage Intacct</h2>
        <ol className="seo-steps">
          <li>Gross Stripe volume separated from fees deducted before payout.</li>
          <li>Refunds, disputes, and reserve movements isolated into explicit buckets.</li>
          <li>The expected net payout matched to the bank deposit Sage Intacct sits beside.</li>
          <li>A short exceptions list for rows that still need review before sign-off.</li>
          <li>A handoff summary accounting can use without another spreadsheet cleanup pass.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the manual Sage Intacct workflow</h2>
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
        <p className="step">Ready to stop rebuilding the payout tie-out</p>
        <h2>Reconcile the Stripe payout first, then hand Sage Intacct a cleaner close.</h2>
        <p>
          Payout Ledger is a $19 per month Stripe reconciliation workflow for SaaS finance teams that need the
          numbers, the payout tie-out, and the exceptions handled before the accounting entry is posted.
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
