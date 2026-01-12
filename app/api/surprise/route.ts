import { NextResponse } from "next/server";
import { createSurprise } from "../../../lib/surprises";

export const dynamic = "force-dynamic";

export function GET() {
  const surprise = createSurprise();
  return NextResponse.json({ surprise });
}
