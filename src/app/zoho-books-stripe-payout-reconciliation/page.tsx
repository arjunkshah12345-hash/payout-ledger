import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "Why does the Stripe deposit not match invoice or sales activity in Zoho Books?",
    answer:
      "Because the bank deposit is net of Stripe fees, refunds, disputes, and payout timing differences while Zoho Books still needs the underlying gross activity explained before close.",
  },
  {
    question: "Can I reconcile Stripe payouts in Zoho Books with a spreadsheet?",
    answer:
      "Yes, but most teams end up rebuilding fee rows, refund adjustments, and an exceptions list by hand whenever the Stripe payout does not tie back to the activity behind it.",
  },
  {
    question: "Where does Payout Ledger fit if Zoho Books is still my accounting system?",
    answer:
      "Payout Ledger sits before the accounting handoff. You reconcile the Stripe CSV in the browser, separate gross volume, fees, refunds, and exceptions, then bring a cleaner summary into Zoho Books.",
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
  title: "Zoho Books Stripe payout reconciliation for small SaaS teams",
  description:
    "Fix Zoho Books Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close turns into spreadsheet cleanup.",
  alternates: {
    canonical: "/zoho-books-stripe-payout-reconciliation",
  },
  openGraph: {
    title: "Zoho Books Stripe payout reconciliation for small SaaS teams",
    description:
      "Fix Zoho Books Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close turns into spreadsheet cleanup.",
    url: "https://payout-ledger-seven.vercel.app/zoho-books-stripe-payout-reconciliation",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Zoho Books Stripe payout reconciliation for small SaaS teams",
    description:
      "Fix Zoho Books Stripe payout reconciliation by separating gross sales, fees, refunds, and payout exceptions before the close turns into spreadsheet cleanup.",
  },
};

const zohoSteps = [
  "Export the Stripe payout or balance transaction data for the close period.",
  "Split gross charges, fees, refunds, disputes, and reserve movements into explicit buckets.",
  "Match the net payout that hit the bank back to the Stripe activity Zoho Books cannot see directly.",
  "Prepare the cleaner reconciliation summary finance can record in Zoho Books.",
  "Hold back missing references and timing mismatches in an exceptions list before close.",
];

const failureSignals = [
  "The Stripe deposit in Zoho Books never matches the invoice or sales activity you expected.",
  "Operators keep adding manual fee, refund, or clearing rows to force the tie-out.",
  "Refund timing crosses periods and makes the month-end close noisy.",
  "One missing Stripe reference turns the reconciliation into row-by-row cleanup.",
];

const comparisonRows = [
  ["Deposit tie-out", "Manual fee rows and spreadsheet cleanup around Zoho Books", "Gross, fees, refunds, and net payout separated in one pass"],
  ["Exception review", "Notes split across Zoho Books and a workbook", "Visible exceptions ledger before accounting entry"],
  ["Close speed", "Repeat the same Stripe cleanup every month", "Open the Stripe CSV and reconcile in minutes"],
  ["Data handling", "Workbook copies shared around close", "CSV stays in the browser on the local device"],
];

export default function ZohoBooksStripePayoutReconciliationPage() {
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
          <i /> Zoho Books close workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Zoho Books Stripe payout reconciliation</p>
        <h1>Fix Stripe payout reconciliation before Zoho Books turns the close into spreadsheet cleanup.</h1>
        <p className="seo-lead">
          If the Stripe deposit in Zoho Books never matches the sales activity behind it, the break usually happens
          before the accounting entry. This page shows the workflow, the usual failure points, and the faster path to
          a cleaner Stripe handoff.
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
          <li>Built for small SaaS teams that still close Stripe into Zoho Books.</li>
          <li>Separates gross sales, fees, refunds, and net payout before the accounting entry.</li>
          <li>Keeps the Stripe CSV in the browser on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Why this breaks</p>
          <h2>Why Zoho Books and Stripe payouts drift apart</h2>
          <p>
            Zoho Books sees the accounting side of the close. Stripe sees the full payment history behind the deposit.
            Fees, refunds, disputes, and payout timing differences sit between those views and create month-end noise.
          </p>
          <ul>
            {failureSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">Manual workflow</p>
          <h2>The Stripe-to-Zoho Books reconciliation steps most teams still do by hand</h2>
          <ol className="seo-steps">
            {zohoSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>Zoho Books spreadsheet cleanup vs. Payout Ledger</h2>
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
                <th>Manual Zoho Books workflow</th>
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
        <h2>What finance should have before posting the Stripe month-end entry into Zoho Books</h2>
        <ol className="seo-steps">
          <li>Gross Stripe volume separated from fees deducted before payout.</li>
          <li>Refunds, disputes, and reserve movements isolated into explicit buckets.</li>
          <li>The expected net payout matched to the bank deposit that lands beside Zoho Books.</li>
          <li>A short exceptions list for rows that still need review before sign-off.</li>
          <li>A handoff summary accounting can use without another spreadsheet pass.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the manual Zoho Books workflow</h2>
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
        <h2>Reconcile the Stripe payout first, then hand Zoho Books a cleaner close.</h2>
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
