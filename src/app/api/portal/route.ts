import { NextRequest, NextResponse } from "next/server";
import { readActiveEntitlement } from "@/lib/entitlement";
import { getStripe } from "@/lib/stripe";

export async function GET(request: NextRequest) {
  const entitlement = await readActiveEntitlement();
  if (!entitlement) return NextResponse.redirect(new URL("/?billing=expired", request.url), 303);

  const session = await getStripe().billingPortal.sessions.create({
    customer: entitlement.customerId,
    return_url: new URL("/", request.url).toString(),
  });
  return NextResponse.redirect(session.url, 303);
}
