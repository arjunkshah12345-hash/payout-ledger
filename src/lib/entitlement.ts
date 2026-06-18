import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getStripe } from "./stripe";

export const entitlementCookieName = "payout_ledger_access";

type Entitlement = {
  customerId: string;
  subscriptionId: string;
  expiresAt: number;
};

function secret() {
  const value = process.env.ENTITLEMENT_SECRET;
  if (!value) throw new Error("ENTITLEMENT_SECRET is not configured.");
  return value;
}

function signature(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createEntitlementToken(customerId: string, subscriptionId: string) {
  const entitlement: Entitlement = {
    customerId,
    subscriptionId,
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
  };
  const payload = Buffer.from(JSON.stringify(entitlement)).toString("base64url");
  return `${payload}.${signature(payload)}`;
}

function parseEntitlement(token: string): Entitlement | null {
  const [payload, providedSignature] = token.split(".");
  if (!payload || !providedSignature) return null;

  const expected = Buffer.from(signature(payload));
  const provided = Buffer.from(providedSignature);
  if (expected.length !== provided.length || !timingSafeEqual(expected, provided)) return null;

  try {
    const entitlement = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Entitlement;
    return entitlement.expiresAt > Date.now() ? entitlement : null;
  } catch {
    return null;
  }
}

export async function readActiveEntitlement() {
  const token = (await cookies()).get(entitlementCookieName)?.value;
  if (!token) return null;

  const entitlement = parseEntitlement(token);
  if (!entitlement) return null;

  try {
    const subscription = await getStripe().subscriptions.retrieve(entitlement.subscriptionId);
    if (subscription.customer !== entitlement.customerId) return null;
    return ["active", "trialing"].includes(subscription.status) ? entitlement : null;
  } catch {
    return null;
  }
}
