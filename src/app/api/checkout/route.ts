import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

function getBaseUrl(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  return process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    (forwardedHost ? `${forwardedProto}://${forwardedHost}` : new URL(request.url).origin);
}

export async function POST(request: NextRequest) {
  const baseUrl = getBaseUrl(request);
  const stripePriceId = process.env.STRIPE_PRICE_ID;
  if (!stripePriceId || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.redirect(new URL("/?billing=setup", baseUrl), 303);
  }

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: stripePriceId, quantity: 1 }],
      success_url: `${baseUrl}/api/checkout/confirm?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/?billing=cancel`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      branding_settings: {
        display_name: "Payout Ledger",
      },
      subscription_data: { metadata: { product: "payout-ledger" } },
    });

    return NextResponse.redirect(session.url!, 303);
  } catch (error) {
    console.error("Stripe checkout session failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.redirect(new URL("/?billing=error", baseUrl), 303);
  }
}
