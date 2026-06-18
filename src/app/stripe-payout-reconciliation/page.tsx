import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "What is Stripe payout reconciliation?",
    answer:
      "It is the month-end process of tying Stripe balance transactions and payout deposits back to gross sales, fees, refunds, disputes, and missing references.",
  },
  {
    question: "Which Stripe export should I use?",
    answer:
      "Most small SaaS teams start with Stripe balance history or payout exports because they show gross amounts, fee lines, refunds, and payout timing in one place.",
  },
  {
    question: "Can I do this without uploading data to a server?",
    answer:
      "Yes. Payout Ledger runs the reconciliation in your browser so the CSV stays on the device where you open it.",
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
  title: "Stripe payout reconciliation guide for small SaaS finance teams",
  description:
    "Learn the Stripe payout reconciliation workflow, common exceptions, and a faster alternative to maintaining another close spreadsheet.",
  alternates: {
    canonical: "/stripe-payout-reconciliation",
  },
  openGraph: {
    title: "Stripe payout reconciliation guide for small SaaS finance teams",
    description:
      "Learn the Stripe payout reconciliation workflow, common exceptions, and a faster alternative to maintaining another close spreadsheet.",
    url: "https://payout-ledger-seven.vercel.app/stripe-payout-reconciliation",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Stripe payout reconciliation guide for small SaaS finance teams",
    description:
      "Learn the Stripe payout reconciliation workflow, common exceptions, and a faster alternative to maintaining another close spreadsheet.",
  },
};

const manualSteps = [
  "Export Stripe balance history or payout transactions for the close period.",
  "Separate gross volume, Stripe fees, refunds, disputes, and reserve movements.",
  "Match payout deposits back to the net of the underlying transactions.",
  "Flag rows with missing source IDs, uncategorized types, or timing mismatches.",
  "Export an exceptions list for finance review before the month-end close.",
];

const comparisonRows = [
  ["Processing", "Manual formulas and lookup fixes", "Browser-based reconciliation in seconds"],
  ["Exception review", "Hidden inside a spreadsheet tab", "Visible exceptions ledger with missing references highlighted"],
  ["Stripe handoff", "Usually copied into another worksheet", "Checkout and billing stay in Stripe"],
  ["Data handling", "Shared files and version drift", "CSV stays in the browser on the local device"],
];

export default function StripePayoutReconciliationPage() {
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
          <i /> Stripe close workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Stripe payout reconciliation</p>
        <h1>Stripe payout reconciliation without another month-end spreadsheet.</h1>
        <p className="seo-lead">
          If you are closing a small SaaS and still stitching Stripe exports together by hand, this guide shows the
          workflow, the common exceptions, and the faster path when the spreadsheet starts breaking.
        </p>
        <div className="seo-actions">
          <form action="/api/checkout" method="post">
            <button className="primary seo-primary" type="submit">
              Start monthly subscription
            </button>
          </form>
          <a className="seo-secondary" href="#manual-checklist">
            View the reconciliation checklist
          </a>
        </div>
        <ul className="seo-points">
          <li>Built for small SaaS finance operators.</li>
          <li>Separates gross volume, fees, refunds, and net payout.</li>
          <li>CSV stays in the browser on your machine.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Why this breaks</p>
          <h2>Where manual Stripe reconciliation usually goes wrong</h2>
          <p>
            Finance operators usually lose time in three places: mixed transaction types, missing source references,
            and payout timing differences that make the deposit not match the first spreadsheet total.
          </p>
          <ul>
            <li>Fees and refunds hide inside the same export.</li>
            <li>Payout dates do not line up cleanly with booking periods.</li>
            <li>One missing transaction ID forces manual row-by-row cleanup.</li>
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">What to verify</p>
          <h2>The numbers the close has to explain</h2>
          <ul>
            <li>Gross sales volume before fees.</li>
            <li>Total Stripe fees charged across the period.</li>
            <li>Refunds and reversals reducing cash.</li>
            <li>Net payout expected to hit the bank.</li>
            <li>Exceptions that still need finance review.</li>
          </ul>
        </article>
      </section>

      <section className="seo-section" id="manual-checklist">
        <p className="step">Manual checklist</p>
        <h2>Stripe payout reconciliation checklist</h2>
        <ol className="seo-steps">
          {manualSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">Alternative</p>
        <h2>Why teams replace the spreadsheet with Payout Ledger</h2>
        <p>
          If you are still deciding whether to keep the workbook, compare this workflow against a{" "}
          <Link href="/stripe-reconciliation-template">Stripe reconciliation spreadsheet template</Link> or see what a{" "}
          <Link href="/stripe-payout-reconciliation-report">payout reconciliation report</Link> should contain before
          the next close. If the accounting tie-out breaks downstream, review the{" "}
          <Link href="/quickbooks-online-stripe-payout-reconciliation">QuickBooks Online workflow</Link>, the{" "}
          <Link href="/xero-stripe-payout-reconciliation">Xero workflow</Link>, or the{" "}
          <Link href="/freshbooks-stripe-payout-reconciliation">FreshBooks workflow</Link>, or the{" "}
          <Link href="/wave-stripe-payout-reconciliation">Wave workflow</Link>, or the{" "}
          <Link href="/zoho-books-stripe-payout-reconciliation">Zoho Books workflow</Link>, or the{" "}
          <Link href="/netsuite-stripe-payout-reconciliation">NetSuite workflow</Link>.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Spreadsheet template</th>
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
        <p className="step">FAQ</p>
        <h2>Questions finance operators ask before switching</h2>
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
        <p className="step">Ready to stop rebuilding the same worksheet</p>
        <h2>Run the next Stripe payout close in the browser, not in another copy of Excel.</h2>
        <p>
          Payout Ledger is a $19 per month Stripe reconciliation workflow for small SaaS teams that need the numbers,
          the exceptions, and the billing path in one place.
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
