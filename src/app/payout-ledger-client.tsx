"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Row = Record<string, string>;
type BillingState = "cancel" | "error" | "expired" | "setup" | "success";

const SAMPLE_CSV = `type,amount,fee,net,currency,source_id
charge,1200,35,1165,USD,ch_001
charge,850,25,825,USD,ch_002
refund,-150,0,-150,USD,re_003
adjustment,75,0,75,USD,
charge,430,14,416,USD,ch_004`;

const BILLING_MESSAGES: Record<BillingState, { title: string; body: string; tone?: "warn" | "ok" }> = {
  cancel: {
    title: "Checkout canceled",
    body: "No charge was created. The reconciliation tool is still here when you want to subscribe.",
  },
  error: {
    title: "Checkout did not start",
    body: "Stripe returned an error before the subscription page loaded. Try again in a minute.",
    tone: "warn",
  },
  expired: {
    title: "Subscription required",
    body: "Start or restore an active subscription to use the reconciliation workspace.",
    tone: "warn",
  },
  setup: {
    title: "Checkout is not configured yet",
    body: "The paid subscription path is live in the app, but the Stripe production keys still need to be attached.",
    tone: "warn",
  },
  success: {
    title: "Subscription started",
    body: "Your Stripe checkout completed. Keep this tab open if you want to run a reconciliation right away.",
    tone: "ok",
  },
};

function parseCsv(input: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);

  const [headers = [], ...values] = rows;
  return values.map((valuesRow) =>
    Object.fromEntries(headers.map((header, index) => [header.toLowerCase(), valuesRow[index] ?? ""])),
  );
}

function findValue(row: Row, names: string[]) {
  const key = names.find((name) => name in row);
  return key ? row[key] : "";
}

function money(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(value);
}

function numberValue(value: string) {
  const parsed = Number(value.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function PayoutLedgerClient({ hasAccess }: { hasAccess: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isEntitled, setIsEntitled] = useState(hasAccess);
  const [rows, setRows] = useState<Row[]>([]);
  const [fileName, setFileName] = useState("");
  const [isSample, setIsSample] = useState(false);
  const [billingState] = useState<BillingState | null>(() => {
    if (typeof window === "undefined") return null;
    const nextState = new URLSearchParams(window.location.search).get("billing") as BillingState | null;
    return nextState && nextState in BILLING_MESSAGES ? nextState : null;
  });

  const billingMessage = billingState ? BILLING_MESSAGES[billingState] : null;

  useEffect(() => {
    let cancelled = false;

    async function hydrateEntitlement() {
      try {
        const response = await fetch("/api/entitlement", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as { hasAccess?: boolean };
        if (!cancelled) setIsEntitled(Boolean(data.hasAccess));
      } catch {
        // Leave the initial state in place when the entitlement check fails.
      }
    }

    void hydrateEntitlement();

    return () => {
      cancelled = true;
    };
  }, []);

  const report = useMemo(() => {
    const normalized = rows.map((row) => {
      const type = findValue(row, ["type", "reporting category", "transaction type"]).toLowerCase();
      const amount = numberValue(findValue(row, ["amount", "gross", "gross amount"]));
      const fee = Math.abs(numberValue(findValue(row, ["fee", "fees"]))) || (type.includes("fee") ? Math.abs(amount) : 0);
      const netRaw = findValue(row, ["net", "net amount"]);
      const net = netRaw ? numberValue(netRaw) : amount - fee;
      const currency = findValue(row, ["currency"]) || "USD";
      const isRefund = type.includes("refund") || amount < 0;
      const hasReference = Boolean(findValue(row, ["source id", "source_id", "id", "transaction id"]));
      return { row, type: type || "uncategorized", amount, fee, net, currency, isRefund, needsReview: !hasReference || !type };
    });

    return {
      normalized,
      gross: normalized.filter((item) => !item.isRefund).reduce((sum, item) => sum + item.amount, 0),
      fees: normalized.reduce((sum, item) => sum + item.fee, 0),
      refunds: Math.abs(normalized.filter((item) => item.isRefund).reduce((sum, item) => sum + item.amount, 0)),
      net: normalized.reduce((sum, item) => sum + item.net, 0),
      review: normalized.filter((item) => item.needsReview),
      currency: normalized[0]?.currency || "USD",
    };
  }, [rows]);

  async function loadFile(file?: File) {
    if (!file) return;
    setRows(parseCsv(await file.text()));
    setFileName(file.name);
    setIsSample(false);
  }

  function loadSample() {
    setRows(parseCsv(SAMPLE_CSV));
    setFileName("sample-stripe-payout.csv");
    setIsSample(true);
  }

  function exportReport() {
    const header = "type,gross,fee,net,currency,needs_review";
    const body = report.normalized.map((item) =>
      [item.type, item.amount, item.fee, item.net, item.currency, item.needsReview].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    );
    const blob = new Blob([[header, ...body].join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "payout-ledger-reconciliation.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <main>
      <header className="topbar">
        <div className="brand"><span>PL</span> Payout Ledger</div>
        <div className="status"><i /> {isEntitled ? "Paid access active" : "Local processing"}</div>
      </header>

      <section className="workspace">
        {billingMessage && (
          <div className={billingMessage.tone === "ok" ? "flash flash-ok" : "flash"}>
            <strong>{billingMessage.title}</strong>
            <span>{billingMessage.body}</span>
          </div>
        )}

        <div className="intro">
          <p className="eyebrow">Stripe payout reconciliation</p>
          <h1>Close the books without rebuilding the same spreadsheet.</h1>
          <div className="offer-card">
            <p className="step">Subscription</p>
            <div className="offer-header">
              <h2>$19<span>/month</span></h2>
              <p>For small SaaS operators who need a cleaner close process than another Stripe export worksheet.</p>
            </div>
            <ul>
              <li>Run a reconciliation from Stripe CSV exports in minutes.</li>
              <li>Surface missing references and payout exceptions before month-end close.</li>
              <li>Keep checkout in Stripe and cancel anytime.</li>
            </ul>
            {isEntitled ? (
              <a className="primary cta-link" href="/api/portal">Manage subscription</a>
            ) : (
              <div className="offer-actions">
                <form action="/api/checkout" method="post">
                  <button className="primary cta-link" type="submit">Start monthly subscription</button>
                </form>
                <button className="secondary cta-link" type="button" onClick={loadSample}>Preview sample output</button>
              </div>
            )}
          </div>
        </div>

        <p className="intro-copy">Drop in a Stripe balance or payout export. Payout Ledger separates gross volume, fees, refunds, and exceptions in seconds.</p>
        <div className="guide-banner">
          <span>Researching the workflow first?</span>
          <div className="guide-links">
            <a href="/stripe-payout-reconciliation">Read the payout reconciliation guide</a>
            <a href="/stripe-payout-reconciliation-software">Compare software options</a>
            <a href="/stripe-reconciliation-template">Compare against a spreadsheet template</a>
            <a href="/stripe-payout-reconciliation-report">See the close report buyers expect</a>
            <a href="/stripe-connector-for-netsuite-alternative">Compare against Stripe&apos;s NetSuite connector</a>
            <a href="/quickbooks-online-stripe-payout-reconciliation">Fix the QuickBooks Online tie-out</a>
            <a href="/xero-stripe-payout-reconciliation">Fix the Xero tie-out</a>
            <a href="/freshbooks-stripe-payout-reconciliation">Fix the FreshBooks tie-out</a>
            <a href="/wave-stripe-payout-reconciliation">Fix the Wave tie-out</a>
            <a href="/zoho-books-stripe-payout-reconciliation">Fix the Zoho Books tie-out</a>
            <a href="/sage-intacct-stripe-payout-reconciliation">Fix the Sage Intacct tie-out</a>
            <a href="/netsuite-stripe-payout-reconciliation">Fix the NetSuite tie-out</a>
          </div>
        </div>

        <div className="tool-grid">
          <section className="upload-panel">
            <div>
              <p className="step">01 / Import</p>
              <h2>{fileName || "Choose a Stripe CSV"}</h2>
              <p>{isSample ? "Previewing the built-in example. Subscribe to run the same workflow on your own Stripe export." : "Your file stays in this browser. Nothing is uploaded or stored."}</p>
            </div>
            <input ref={inputRef} type="file" accept=".csv,text/csv" hidden onChange={(event) => loadFile(event.target.files?.[0])} />
            {isEntitled ? (
              <button className="primary" onClick={() => inputRef.current?.click()}>Select CSV</button>
            ) : (
              <div className="panel-actions">
                <form action="/api/checkout" method="post">
                  <button className="primary" type="submit">Subscribe to unlock</button>
                </form>
                <button className="secondary" type="button" onClick={loadSample}>Load sample payout</button>
              </div>
            )}
            <div className="accepted">Balance history · Payout reconciliation · Itemized fees</div>
          </section>

          <section className="summary-panel">
            <div className="panel-heading">
              <div><p className="step">02 / Reconcile</p><h2>{rows.length ? `${rows.length} transactions` : "Waiting for data"}</h2></div>
              {rows.length > 0 && <button className="secondary" onClick={exportReport}>Export CSV</button>}
            </div>
            {isSample && <p className="sample-note">This preview shows the exact reconciliation layout buyers get after checkout, including an exception that still needs review.</p>}
            <div className="metrics">
              <Metric label="Gross volume" value={money(report.gross, report.currency)} />
              <Metric label="Stripe fees" value={money(report.fees, report.currency)} />
              <Metric label="Refunds" value={money(report.refunds, report.currency)} />
              <Metric label="Net payout" value={money(report.net, report.currency)} emphasis />
            </div>
          </section>
        </div>

        <section className="ledger">
          <div className="panel-heading">
            <div><p className="step">03 / Review</p><h2>Exceptions ledger</h2></div>
            <span className="count">{report.review.length} need review</span>
          </div>
          {rows.length === 0 ? (
            <div className="empty"><strong>No spreadsheet archaeology.</strong><span>Import a CSV to surface uncategorized transactions and missing references.</span></div>
          ) : report.review.length === 0 ? (
            <div className="empty success"><strong>Everything is accounted for.</strong><span>All transactions have a category and source reference.</span></div>
          ) : (
            <div className="table-wrap"><table><thead><tr><th>Type</th><th>Gross</th><th>Fee</th><th>Net</th><th>Issue</th></tr></thead><tbody>
              {report.review.slice(0, 50).map((item, index) => <tr key={index}><td>{item.type}</td><td>{money(item.amount, item.currency)}</td><td>{money(item.fee, item.currency)}</td><td>{money(item.net, item.currency)}</td><td><span className="flag">Missing reference</span></td></tr>)}
            </tbody></table></div>
          )}
          {isSample && !isEntitled && (
            <div className="sample-cta">
              <div>
                <strong>Use your own Stripe export next.</strong>
                <span>Keep the sample if you want, or start the subscription when you are ready to reconcile a live close.</span>
              </div>
              <form action="/api/checkout" method="post">
                <button className="primary" type="submit">Start monthly subscription</button>
              </form>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

function Metric({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return <div className={emphasis ? "metric emphasis" : "metric"}><span>{label}</span><strong>{value}</strong></div>;
}
