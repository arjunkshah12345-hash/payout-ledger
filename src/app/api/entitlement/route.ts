import { NextResponse } from "next/server";
import { readActiveEntitlement } from "@/lib/entitlement";

export const runtime = "nodejs";

export async function GET() {
  const entitlement = await readActiveEntitlement();
  return NextResponse.json(
    { hasAccess: Boolean(entitlement) },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
    },
  );
}
