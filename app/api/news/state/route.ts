import { NextResponse } from "next/server";
import { getState } from "@/lib/aggregator-store";
import { isGoogleDocsConfigured } from "@/lib/google-docs";

export async function GET() {
  const state = getState();
  return NextResponse.json({
    ...state,
    googleDocsConfigured: isGoogleDocsConfigured(),
    anthropicConfigured: !!process.env.ANTHROPIC_API_KEY,
  });
}
