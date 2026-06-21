import Link from "next/link";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  safeJsonLd,
} from "@/lib/seo";

const faqs = [
  {
    question: "What should Stripe payout reconciliation software actually solve?",
    answer:
      "It should separate gross sales, fees, refunds, disputes, and exceptions quickly enough that finance can explain the payout before month-end close without rebuilding another spreadsheet.",
  },
  {
    question: "Who needs dedicated Stripe payout reconciliation software?",
    answer:
      "Small SaaS teams and finance operators who already use Stripe but still rely on exports, clearing accounts, and manual workbook cleanup to tie the payout back to the bank and accounting system.",
  },
  {
    question: "How is Payout Ledger different from a full accounting integration?",
    answer:
      "Payout Ledger handles the reconciliation step before the accounting handoff. It is not a fake all-in-one ERP sync claim. It is built for buyers who need the payout explained fast and locally in the browser.",
  },
];

const pageSchemas = [
  buildFaqSchema(faqs),
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Stripe payout reconciliation software", path: "/stripe-payout-reconciliation-software" },
  ]),
];

export const metadata = buildMetadata({
  title: "Stripe payout reconciliation software for small SaaS finance teams",
  description:
    "Compare Stripe payout reconciliation software options and see when a browser-based workflow beats spreadsheet cleanup for small SaaS month-end close.",
  path: "/stripe-payout-reconciliation-software",
  keywords: [
    "stripe payout reconciliation software",
    "stripe reconciliation software",
    "stripe finance software",
    "payout reconciliation tool",
  ],
});

const comparisonRows = [
  [
    "Native Stripe reports",
    "Accurate source data, but still manual to turn into a finance-ready tie-out.",
    "Teams that only need raw payout details.",
  ],
  [
    "Spreadsheet template",
    "Cheap to start, but repeats fee, refund, and exception cleanup every month.",
    "Very low volume teams still testing the workflow.",
  ],
  [
    "Full accounting connector",
    "Broader sync, more setup, and usually more scope than a one-payout close problem needs.",
    "Larger teams already justifying a systems rollout.",
  ],
  [
    "Payout Ledger",
    "Browser-based Stripe payout reconciliation built for the handoff before accounting entry.",
    "Small SaaS teams that want the payout explained fast without another workbook.",
  ],
];

const buyingSignals = [
  "Month-end close still depends on one finance person cleaning up Stripe exports.",
  "The bank deposit lands net, but accounting still needs the gross story behind it.",
  "Refunds, fees, and disputes keep breaking the tie-out.",
  "The team wants a small tool before committing to a larger integration project.",
];

export default function StripePayoutReconciliationSoftwarePage() {
  return (
    <main className="seo-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(pageSchemas) }}
      />

      <header className="topbar">
        <Link className="brand" href="/">
          <span>PL</span> Payout Ledger
        </Link>
        <div className="status">
          <i /> Buyer comparison page
        </div>
      </header>

      <section className="seo-hero">
        <p className="seo-kicker">Stripe payout reconciliation software</p>
        <h1>Choose Stripe payout reconciliation software that fixes the close, not just the export.</h1>
        <p className="seo-lead">
          Buyers searching for Stripe payout reconciliation software usually do not need another generic dashboard.
          They need the payout explained before month-end close, with gross sales, fees, refunds, and exceptions made
          obvious enough that finance can move.
        </p>
        <div className="seo-actions">
          <form action="/api/checkout" method="post">
            <button className="primary seo-primary" type="submit">
              Start monthly subscription
            </button>
          </form>
          <Link className="seo-secondary" href="/stripe-payout-reconciliation">
            Read the reconciliation guide
          </Link>
        </div>
        <ul className="seo-points">
          <li>Built for small SaaS finance teams.</li>
          <li>Separates payout components before the accounting handoff.</li>
          <li>Keeps the Stripe CSV in the browser on the local device.</li>
        </ul>
      </section>

      <section className="seo-grid">
        <article className="seo-card">
          <p className="step">Buying signals</p>
          <h2>When a team starts looking for Stripe payout reconciliation software</h2>
          <ul>
            {buyingSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </article>

        <article className="seo-card">
          <p className="step">Decision rule</p>
          <h2>Pick the smallest tool that removes the month-end bottleneck</h2>
          <p>
            If the actual pain is explaining the payout before posting into QuickBooks, Xero, NetSuite, or another
            ledger, the highest-value software is the one that solves that tie-out first without dragging the team into
            another implementation project.
          </p>
        </article>
      </section>

      <section className="seo-section">
        <p className="step">Comparison</p>
        <h2>How buyers compare Stripe payout reconciliation software options</h2>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Option</th>
                <th>What it really solves</th>
                <th>Best fit</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([option, solves, fit]) => (
                <tr key={option}>
                  <td>{option}</td>
                  <td>{solves}</td>
                  <td>{fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="seo-section">
        <p className="step">Related paths</p>
        <h2>Start from the workflow that matches your accounting stack</h2>
        <p>
          If the reconciliation pain is already showing up in accounting, jump to the{" "}
          <Link href="/quickbooks-online-stripe-payout-reconciliation">QuickBooks Online workflow</Link>, the{" "}
          <Link href="/xero-stripe-payout-reconciliation">Xero workflow</Link>, the{" "}
          <Link href="/netsuite-stripe-payout-reconciliation">NetSuite workflow</Link>, or compare against the{" "}
          <Link href="/stripe-connector-for-netsuite-alternative">lighter NetSuite connector alternative</Link>.
        </p>
      </section>

      <section className="seo-section">
        <p className="step">FAQ</p>
        <h2>Questions buyers ask before choosing the software</h2>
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
        <p className="step">Ready to stop closing Stripe in a spreadsheet</p>
        <h2>Use software that explains the payout before the close slips again.</h2>
        <p>
          Payout Ledger is a $19 per month browser-based Stripe reconciliation workflow for small SaaS teams that need
          a cleaner payout tie-out before the accounting entry is posted.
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
