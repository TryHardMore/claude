import { AggregatorState, GeneratedPost, AggregatorRun } from "./types";

// In-memory store — persists for server lifetime
const state: AggregatorState = {
  lastRunAt: null,
  nextRunAt: null,
  isRunning: false,
  recentPosts: [],
  runs: [],
  intervalHours: 3,
};

export function getState(): AggregatorState {
  return { ...state, recentPosts: [...state.recentPosts], runs: [...state.runs] };
}

export function setRunning(running: boolean) {
  state.isRunning = running;
}

export function setIntervalHours(hours: number) {
  state.intervalHours = hours;
}

export function recordRunStart(): AggregatorRun {
  const run: AggregatorRun = {
    id: `run-${Date.now()}`,
    startedAt: new Date().toISOString(),
    articlesFound: 0,
    postsGenerated: 0,
    publishedToDoc: false,
  };
  state.runs.unshift(run);
  if (state.runs.length > 20) state.runs.pop();
  state.lastRunAt = run.startedAt;
  return run;
}

export function updateRun(runId: string, update: Partial<AggregatorRun>) {
  const run = state.runs.find((r) => r.id === runId);
  if (run) Object.assign(run, update);
}

export function addPosts(posts: GeneratedPost[]) {
  state.recentPosts.unshift(...posts);
  if (state.recentPosts.length > 50) state.recentPosts = state.recentPosts.slice(0, 50);
}

export function setNextRunAt(iso: string | null) {
  state.nextRunAt = iso;
}

export function markPostPublished(postId: string) {
  const post = state.recentPosts.find((p) => p.id === postId);
  if (post) post.publishedToDoc = true;
}
