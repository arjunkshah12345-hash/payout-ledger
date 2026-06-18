"use client";

import { useMemo, useRef, useState } from "react";

type Row = Record<string, string>;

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

export default function Home() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [fileName, setFileName] = useState("");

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
        <div className="status"><i /> Local processing</div>
      </header>

      <section className="workspace">
        <div className="intro">
          <p className="eyebrow">Stripe payout reconciliation</p>
          <h1>Close the books without rebuilding the same spreadsheet.</h1>
          <p>Drop in a Stripe balance or payout export. Payout Ledger separates gross volume, fees, refunds, and exceptions in seconds.</p>
        </div>

        <div className="tool-grid">
          <section className="upload-panel">
            <div>
              <p className="step">01 / Import</p>
              <h2>{fileName || "Choose a Stripe CSV"}</h2>
              <p>Your file stays in this browser. Nothing is uploaded or stored.</p>
            </div>
            <input ref={inputRef} type="file" accept=".csv,text/csv" hidden onChange={(event) => loadFile(event.target.files?.[0])} />
            <button className="primary" onClick={() => inputRef.current?.click()}>Select CSV</button>
            <div className="accepted">Balance history · Payout reconciliation · Itemized fees</div>
          </section>

          <section className="summary-panel">
            <div className="panel-heading">
              <div><p className="step">02 / Reconcile</p><h2>{rows.length ? `${rows.length} transactions` : "Waiting for data"}</h2></div>
              {rows.length > 0 && <button className="secondary" onClick={exportReport}>Export CSV</button>}
            </div>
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
        </section>
      </section>
    </main>
  );
}

function Metric({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return <div className={emphasis ? "metric emphasis" : "metric"}><span>{label}</span><strong>{value}</strong></div>;
}
