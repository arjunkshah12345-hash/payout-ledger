import { readActiveEntitlement } from "@/lib/entitlement";
import PayoutLedgerClient from "./payout-ledger-client";

export const dynamic = "force-dynamic";

export default async function Home() {
  const entitlement = await readActiveEntitlement();
  return <PayoutLedgerClient hasAccess={Boolean(entitlement)} />;
}
