import { NextRequest, NextResponse } from "next/server";
import { createEntitlementToken, entitlementCookieName } from "@/lib/entitlement";
import { getStripe } from "@/lib/stripe";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  const destination = new URL("/?billing=error", request.url);
  if (!sessionId) return NextResponse.redirect(destination, 303);

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    const customerId = typeof session.customer === "string" ? session.customer : session.customer?.id;
    const subscriptionId = typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
    if (!customerId || !subscriptionId || !["paid", "no_payment_required"].includes(session.payment_status)) {
      return NextResponse.redirect(destination, 303);
    }

    const subscription = await getStripe().subscriptions.retrieve(subscriptionId);
    if (!["active", "trialing"].includes(subscription.status)) {
      return NextResponse.redirect(destination, 303);
    }

    const response = NextResponse.redirect(new URL("/?billing=success", request.url), 303);
    response.cookies.set(entitlementCookieName, createEntitlementToken(customerId, subscriptionId), {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    });
    return response;
  } catch (error) {
    console.error("Stripe checkout confirmation failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.redirect(destination, 303);
  }
}
