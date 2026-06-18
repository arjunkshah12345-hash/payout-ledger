import Link from "next/link";
import type { Metadata } from "next";

const faqs = [
  {
    question: "What should a Stripe reconciliation template include?",
    answer:
      "At minimum you need transaction type, gross amount, fees, refunds, net payout, payout date, source reference, and an exceptions area for rows that do not match cleanly.",
  },
  {
    question: "Why does a Stripe reconciliation spreadsheet break down?",
    answer:
      "It usually breaks once the close includes mixed transaction types, missing source IDs, payout timing differences, or enough manual formulas that one bad row can throw off the whole month-end tie-out.",
  },
  {
    question: "Do I need to upload Stripe data to use Payout Ledger?",
    answer:
      "No. The CSV is processed in your browser on your machine, so you can review the close without sending the file to an external server.",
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
  title: "Stripe reconciliation template for small SaaS finance teams",
  description:
    "See what a Stripe reconciliation spreadsheet template needs, where manual formulas break, and when to replace the template with a faster close workflow.",
  alternates: {
    canonical: "/stripe-reconciliation-template",
  },
  openGraph: {
    title: "Stripe reconciliation template for small SaaS finance teams",
    description:
      "See what a Stripe reconciliation spreadsheet template needs, where manual formulas break, and when to replace the template with a faster close workflow.",
    url: "https://payout-ledger-seven.vercel.app/stripe-reconciliation-template",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Stripe reconciliation template for small SaaS finance teams",
    description:
      "See what a Stripe reconciliation spreadsheet template needs, where manual formulas break, and when to replace the template with a faster close workflow.",
  },
};

const templateTabs = [
  "A raw Stripe export tab so the source file stays untouched.",
  "A normalized transactions tab with gross, fee, refund, and net columns.",
  "A payout matching tab that ties deposits back to the transaction batch.",
  "An exceptions tab for missing source IDs, timing mismatches, and uncategorized rows.",
  "A month-end summary tab that explains gross volume, fees, refunds, and expected cash.",
];

const replacementSignals = [
  "You keep rewriting formulas when Stripe adds or changes transaction types.",
  "One missing transaction ID turns the close into row-by-row cleanup.",
  "The payout that hits the bank does not match the first spreadsheet total.",
  "Different operators edit different worksheet copies and the close drifts.",
  "The exception list lives in comments or side tabs instead of a visible review queue.",
];

const comparisonRows = [
  ["Setup", "Build and maintain workbook tabs, formulas, and lookup logic", "Open the CSV and get a reconciliation view immediately"],
  ["Exception handling", "Manual notes and hidden spreadsheet tabs", "Visible exceptions ledger for missing references and uncategorized rows"],
  ["Payout tie-out", "Rework formulas whenever the export shape changes", "Net payout, fees, refunds, and gross volume are separated in one pass"],
  ["Data handling", "Shared file copies and version drift", "CSV stays in the browser on the local device"],
];

export default function StripeReconciliationTemplatePage() {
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
          <i /> Spreadsheet replacement
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Stripe reconciliation template</p>
        <h1>What a Stripe reconciliation template needs before it turns into close-week busywork.</h1>
        <p className="seo-lead">
          Many small SaaS teams start with a Stripe reconciliation spreadsheet template. This page shows the tabs,
          checks, and exception handling that template needs, plus the point where the workbook costs more time than it
          saves.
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
          <Link className="seo-secondary" href="/stripe-payout-reconciliation-report">
            Review the report structure
          </Link>
          <Link className="seo-secondary" href="/quickbooks-online-stripe-payout-reconciliation">
            See the QuickBooks Online workflow
          </Link>
          <Link className="seo-secondary" href="/freshbooks-stripe-payout-reconciliation">
            See the FreshBooks workflow
          </Link>
          <Link className="seo-secondary" href="/wave-stripe-payout-reconciliation">
            See the Wave workflow
          </Link>
          <Link className="seo-secondary" href="/zoho-books-stripe-payout-reconciliation">
            See the Zoho Books workflow
          </Link>
          <Link className="seo-secondary" href="/netsuite-stripe-payout-reconciliation">
            See the NetSuite workflow
          </Link>
        </div>
        <ul className="seo-points">
          <li>Built for small SaaS finance operators working from Stripe exports.</li>
          <li>Covers gross volume, fees, refunds, payout matching, and exceptions.</li>
          <li>Explains when to keep the spreadsheet and when to replace it.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Template structure</p>
          <h2>The tabs most teams end up building anyway</h2>
          <ol className="seo-steps">
            {templateTabs.map((tab) => (
              <li key={tab}>{tab}</li>
            ))}
          </ol>
        </article>

        <article className="seo-card">
          <p className="step">Break point</p>
          <h2>Signs the spreadsheet template has stopped being the cheaper option</h2>
          <ul>
            {replacementSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">What buyers compare</p>
        <h2>Spreadsheet template vs. Payout Ledger</h2>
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
              {comparisonRows.map(([area, template, product]) => (
                <tr key={area}>
                  <td>{area}</td>
                  <td>{template}</td>
                  <td>{product}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="seo-section">
        <p className="step">Manual fallback</p>
        <h2>If you keep the template, these are the checks the close still has to pass</h2>
        <ol className="seo-steps">
          <li>Confirm the export includes the full close period and not only payout dates.</li>
          <li>Separate charges, fees, refunds, disputes, reserves, and adjustments into distinct categories.</li>
          <li>Match each payout deposit back to the net of its underlying transactions.</li>
          <li>Flag missing source references before the month-end summary is finalized.</li>
          <li>Review the exceptions list before the close leaves finance.</li>
        </ol>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before replacing the template</h2>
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
        <p className="step">When the template stops paying for itself</p>
        <h2>Run the reconciliation in the browser instead of maintaining another workbook.</h2>
        <p>
          Payout Ledger is a $19 per month Stripe reconciliation workflow for small SaaS teams that want the numbers,
          the payout tie-out, and the exceptions in one place without another spreadsheet rebuild.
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
