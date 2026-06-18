import { NextRequest, NextResponse } from "next/server";

type StripeCheckoutSession = {
  url?: string;
  error?: {
    message?: string;
  };
};

function getBaseUrl(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configuredUrl) return configuredUrl;
  if (forwardedHost) return `${forwardedProto}://${forwardedHost}`;
  return new URL(request.url).origin;
}

export async function GET(request: NextRequest) {
  const baseUrl = getBaseUrl(request);
  const checkoutUnavailableUrl = new URL("/?billing=setup", baseUrl);
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  const stripePriceId = process.env.STRIPE_PRICE_ID;

  if (!stripeSecretKey || !stripePriceId) {
    return NextResponse.redirect(checkoutUnavailableUrl, 307);
  }

  const form = new URLSearchParams({
    mode: "subscription",
    success_url: `${baseUrl}/?billing=success`,
    cancel_url: `${baseUrl}/?billing=cancel`,
    allow_promotion_codes: "true",
    billing_address_collection: "auto",
    "line_items[0][price]": stripePriceId,
    "line_items[0][quantity]": "1",
  });

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form.toString(),
    cache: "no-store",
  });

  const payload = (await response.json()) as StripeCheckoutSession;
  if (!response.ok || !payload.url) {
    console.error("Stripe checkout session failed", payload.error?.message ?? payload);
    return NextResponse.redirect(new URL("/?billing=error", baseUrl), 307);
  }

  return NextResponse.redirect(payload.url, 303);
}
