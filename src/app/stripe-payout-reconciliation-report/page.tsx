import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "What should a Stripe payout reconciliation report show?",
    answer:
      "It should explain gross volume, Stripe fees, refunds, disputes, reserve movements, the expected net payout, and any exceptions finance still needs to review before close.",
  },
  {
    question: "Why is the report hard to maintain in a spreadsheet?",
    answer:
      "The close usually breaks when operators have to normalize mixed Stripe transaction types, fix missing source IDs, and keep payout timing differences aligned by hand.",
  },
  {
    question: "Can finance review the report without uploading data?",
    answer:
      "Yes. Payout Ledger runs in the browser so the Stripe CSV stays on the local machine while the reconciliation report is generated.",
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
  title: "Stripe payout reconciliation report for small SaaS finance teams",
  description:
    "Build a Stripe payout reconciliation report that explains gross sales, fees, refunds, net payout, and exceptions without another close spreadsheet.",
  alternates: {
    canonical: "/stripe-payout-reconciliation-report",
  },
  openGraph: {
    title: "Stripe payout reconciliation report for small SaaS finance teams",
    description:
      "Build a Stripe payout reconciliation report that explains gross sales, fees, refunds, net payout, and exceptions without another close spreadsheet.",
    url: "https://payout-ledger-seven.vercel.app/stripe-payout-reconciliation-report",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Stripe payout reconciliation report for small SaaS finance teams",
    description:
      "Build a Stripe payout reconciliation report that explains gross sales, fees, refunds, net payout, and exceptions without another close spreadsheet.",
  },
};

const reportSections = [
  "Gross payment volume before any Stripe deductions.",
  "Total fees, refunds, disputes, and reserve movements broken out by type.",
  "Expected net payout matched to the bank deposit.",
  "Exceptions that still need finance review before close.",
  "A short summary the operator can hand to accounting without another worksheet rewrite.",
];

const failureSignals = [
  "The payout deposit does not match the first spreadsheet total.",
  "Refunds, disputes, and fees are mixed into one unreconciled tab.",
  "A missing transaction reference forces row-by-row investigation.",
  "Different owners are editing different copies of the month-end report.",
];

const comparisonRows = [
  ["Report prep", "Build formulas and summary tabs manually", "Open a Stripe CSV and generate the reconciliation view immediately"],
  ["Exception review", "Hidden comments or side tabs", "Visible exceptions ledger with missing references highlighted"],
  ["Payout tie-out", "Manual math each close", "Net payout, fees, refunds, and gross volume separated in one pass"],
  ["Data handling", "Shared workbook copies", "CSV stays in the browser on the local device"],
];

export default function StripePayoutReconciliationReportPage() {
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
          <i /> Close report workflow
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Stripe payout reconciliation report</p>
        <h1>Build a Stripe payout reconciliation report without rebuilding the close in Excel.</h1>
        <p className="seo-lead">
          If finance still turns Stripe exports into a manual month-end report, this page shows what the report needs
          to explain, why the spreadsheet drifts, and how to generate the close view faster.
        </p>
        <div className="seo-actions">
          <form action="/api/checkout" method="post">
            <button className="primary seo-primary" type="submit">
              Start monthly subscription
            </button>
          </form>
          <Link className="seo-secondary" href="/stripe-payout-reconciliation">
            Read the payout reconciliation guide
          </Link>
        </div>
        <ul className="seo-points">
          <li>Made for small SaaS finance operators working from Stripe exports.</li>
          <li>Covers gross volume, fees, refunds, net payout, and unresolved exceptions.</li>
          <li>Keeps the Stripe CSV on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Report structure</p>
          <h2>The sections a useful payout reconciliation report has to include</h2>
          <ol className="seo-steps">
            {reportSections.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ol>
        </article>

        <article className="seo-card">
          <p className="step">Failure modes</p>
          <h2>Why the monthly report keeps becoming finance cleanup work</h2>
          <ul>
            {failureSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>Spreadsheet report vs. Payout Ledger</h2>
        <p>
          Teams usually compare this against a <Link href="/stripe-reconciliation-template">spreadsheet template</Link>{" "}
          or a more general <Link href="/stripe-payout-reconciliation">payout reconciliation workflow</Link>. If the
          accounting tie-out breaks downstream, review the{" "}
          <Link href="/wave-stripe-payout-reconciliation">Wave workflow</Link> or the{" "}
          <Link href="/zoho-books-stripe-payout-reconciliation">Zoho Books workflow</Link>.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Spreadsheet report</th>
                <th>Payout Ledger</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([area, report, product]) => (
                <tr key={area}>
                  <td>{area}</td>
                  <td>{report}</td>
                  <td>{product}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="seo-section">
        <p className="step">Close checklist</p>
        <h2>What the report should prove before finance signs off</h2>
        <ol className="seo-steps">
          <li>Gross sales volume ties to the Stripe activity in the close period.</li>
          <li>Fees, refunds, disputes, and reserves are separated into explicit buckets.</li>
          <li>The expected net payout matches the cash deposit that hits the bank.</li>
          <li>Missing references and uncategorized transactions are isolated for review.</li>
          <li>The operator can hand off the report without another spreadsheet pass.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the manual report</h2>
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
        <p className="step">Ready to stop rebuilding the report</p>
        <h2>Generate the Stripe payout close view in the browser instead of another spreadsheet copy.</h2>
        <p>
          Payout Ledger is a $19 per month Stripe reconciliation workflow for small SaaS teams that need a usable
          month-end report, an exceptions ledger, and Stripe-native billing in one place.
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
