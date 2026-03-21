export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { runPipeline } = await import("./lib/aggregator-pipeline");
    const { setNextRunAt, getState } = await import("./lib/aggregator-store");

    const INTERVAL_MS = (parseInt(process.env.NEWS_INTERVAL_HOURS ?? "3", 10)) * 60 * 60 * 1000;

    async function scheduledRun() {
      console.log("[news-aggregator] Running scheduled pipeline...");
      try {
        const result = await runPipeline();
        console.log(
          `[news-aggregator] Done — ${result.postsGenerated} posts generated,`,
          result.publishedToDoc ? "published to Google Doc" : "Google Docs not configured"
        );
      } catch (err) {
        console.error("[news-aggregator] Pipeline error:", err);
      } finally {
        const nextRun = new Date(Date.now() + INTERVAL_MS);
        setNextRunAt(nextRun.toISOString());
        setTimeout(scheduledRun, INTERVAL_MS);
      }
    }

    // Run first time after a short delay (give server time to start)
    const initialDelay = 30_000; // 30 seconds
    const firstRun = new Date(Date.now() + initialDelay);
    setNextRunAt(firstRun.toISOString());

    setTimeout(scheduledRun, initialDelay);
    console.log(
      `[news-aggregator] Scheduler started. First run in 30s, then every ${INTERVAL_MS / 3600000}h.`
    );
  }
}
