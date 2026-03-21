import { NextResponse } from "next/server";
import { runPipeline } from "@/lib/aggregator-pipeline";
import { getState, setNextRunAt } from "@/lib/aggregator-store";

export async function POST() {
  const current = getState();
  if (current.isRunning) {
    return NextResponse.json({ error: "A run is already in progress" }, { status: 409 });
  }

  const result = await runPipeline();

  // Schedule next run time display
  const nextRun = new Date(Date.now() + current.intervalHours * 60 * 60 * 1000);
  setNextRunAt(nextRun.toISOString());

  return NextResponse.json(result);
}
