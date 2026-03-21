"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Rss,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Clock,
  FileText,
  Loader2,
  ExternalLink,
  Zap,
} from "lucide-react";
import { AggregatorState, GeneratedPost } from "@/lib/types";

interface StateResponse extends AggregatorState {
  googleDocsConfigured: boolean;
  anthropicConfigured: boolean;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function timeUntil(iso: string): string {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff <= 0) return "soon";
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `in ${mins}m`;
  const hrs = Math.floor(mins / 60);
  return `in ${hrs}h ${mins % 60}m`;
}

function StatusBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
        ok ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
      }`}
    >
      {ok ? <CheckCircle size={11} /> : <AlertCircle size={11} />}
      {label}
    </span>
  );
}

function PostCard({ post }: { post: GeneratedPost }) {
  const [expanded, setExpanded] = useState(false);
  const lines = post.linkedInContent.split("\n");
  const preview = lines.slice(0, 6).join("\n");
  const hasMore = lines.length > 6;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3 hover:shadow-md transition-shadow">
      {/* Article source */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                post.article.source === "hackernews"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-indigo-100 text-indigo-700"
              }`}
            >
              {post.article.source === "hackernews"
                ? "Hacker News"
                : `r/${post.article.subreddit}`}
            </span>
            <span className="text-xs text-gray-400">
              ↑ {post.article.score.toLocaleString()} pts · {timeAgo(post.article.fetchedAt)}
            </span>
            {post.publishedToDoc && (
              <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                <FileText size={10} /> In Doc
              </span>
            )}
          </div>
          <a
            href={post.article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gray-800 hover:text-violet-600 transition-colors flex items-center gap-1 line-clamp-2"
          >
            {post.article.title}
            <ExternalLink size={11} className="shrink-0 text-gray-400" />
          </a>
        </div>
      </div>

      {/* Generated post content */}
      <div className="bg-[#f8f7ff] rounded-xl p-4 border border-violet-100">
        <p className="text-xs font-semibold text-violet-500 uppercase tracking-wider mb-2">
          LinkedIn Post
        </p>
        <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
          {expanded || !hasMore ? post.linkedInContent : preview}
          {!expanded && hasMore && "…"}
        </pre>
        {hasMore && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 text-xs text-violet-600 hover:text-violet-800 font-medium"
          >
            {expanded ? "Show less" : "Show full post"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function NewsAggregatorPage() {
  const [state, setState] = useState<StateResponse | null>(null);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<string | null>(null);

  const fetchState = useCallback(async () => {
    try {
      const res = await fetch("/api/news/state");
      const data = await res.json();
      setState(data);
    } catch {
      // ignore fetch errors
    }
  }, []);

  useEffect(() => {
    fetchState();
    const interval = setInterval(fetchState, 10000);
    return () => clearInterval(interval);
  }, [fetchState]);

  async function triggerRun() {
    setRunning(true);
    setRunResult(null);
    try {
      const res = await fetch("/api/news/run", { method: "POST" });
      const data = await res.json();
      if (data.error) {
        setRunResult(`Error: ${data.error}`);
      } else {
        setRunResult(
          `Done! Generated ${data.postsGenerated} posts.${
            data.publishedToDoc ? " Published to Google Doc." : ""
          }`
        );
      }
      await fetchState();
    } catch {
      setRunResult("Network error — please try again.");
    } finally {
      setRunning(false);
    }
  }

  const isRunning = running || state?.isRunning;

  return (
    <div className="min-h-screen bg-[#f8f7ff]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center">
              <Rss size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">AI News Aggregator</h1>
              <p className="text-xs text-gray-400 leading-none">
                Tech &amp; AI news → LinkedIn posts → Google Docs
              </p>
            </div>
          </div>
          <a href="/" className="text-xs text-gray-400 hover:text-violet-600 transition-colors">
            ← Dashboard
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Config status */}
        <section className="bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Zap size={14} className="text-violet-500" /> Configuration
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            <StatusBadge
              ok={!!state?.anthropicConfigured}
              label={state?.anthropicConfigured ? "Claude API ✓" : "ANTHROPIC_API_KEY missing"}
            />
            <StatusBadge
              ok={!!state?.googleDocsConfigured}
              label={
                state?.googleDocsConfigured
                  ? "Google Docs ✓"
                  : "Google Docs not configured"
              }
            />
          </div>
          {!state?.googleDocsConfigured && (
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3 space-y-1">
              <p className="font-semibold text-gray-600">To enable Google Docs publishing, set:</p>
              <p><code className="text-violet-600">GOOGLE_SERVICE_ACCOUNT_EMAIL</code> — service account email</p>
              <p><code className="text-violet-600">GOOGLE_SERVICE_ACCOUNT_KEY</code> — service account JSON private key</p>
              <p><code className="text-violet-600">GOOGLE_DOC_ID</code> — the ID from your Google Doc URL</p>
              <p className="text-gray-400 pt-1">Share the doc with the service account email (Editor access).</p>
            </div>
          )}
        </section>

        {/* Controls */}
        <section className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-3 flex-wrap text-sm text-gray-600">
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-gray-400" />
                Last run:{" "}
                <span className="font-medium text-gray-800">
                  {state?.lastRunAt ? timeAgo(state.lastRunAt) : "Never"}
                </span>
              </span>
              {state?.nextRunAt && (
                <span className="flex items-center gap-1.5">
                  <RefreshCw size={13} className="text-gray-400" />
                  Next:{" "}
                  <span className="font-medium text-gray-800">
                    {timeUntil(state.nextRunAt)}
                  </span>
                </span>
              )}
              <span className="text-xs text-gray-400">
                Schedule: every {state?.intervalHours ?? 3}h
              </span>
            </div>
            {runResult && (
              <p className={`text-xs font-medium ${runResult.startsWith("Error") ? "text-red-500" : "text-emerald-600"}`}>
                {runResult}
              </p>
            )}
          </div>
          <button
            onClick={triggerRun}
            disabled={!!isRunning}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shrink-0"
          >
            {isRunning ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            {isRunning ? "Running…" : "Run Now"}
          </button>
        </section>

        {/* Run history */}
        {(state?.runs?.length ?? 0) > 0 && (
          <section className="bg-white rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Recent Runs</h2>
            <div className="space-y-2">
              {state!.runs.slice(0, 5).map((run) => (
                <div
                  key={run.id}
                  className="flex items-center justify-between text-xs text-gray-600 py-1.5 border-b border-gray-50 last:border-0"
                >
                  <span className="text-gray-400">{timeAgo(run.startedAt)}</span>
                  {run.error ? (
                    <span className="text-red-500 flex items-center gap-1">
                      <AlertCircle size={11} /> {run.error.slice(0, 60)}
                    </span>
                  ) : (
                    <span className="text-gray-700">
                      {run.articlesFound} articles · {run.postsGenerated} posts
                      {run.publishedToDoc ? " · published to Doc" : ""}
                      {!run.completedAt ? " · running…" : ""}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Generated posts feed */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <FileText size={14} className="text-violet-500" />
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Generated Posts
              {(state?.recentPosts?.length ?? 0) > 0 && (
                <span className="ml-2 text-violet-500">({state!.recentPosts.length})</span>
              )}
            </h2>
          </div>

          {(state?.recentPosts?.length ?? 0) === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
              <Rss size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No posts generated yet</p>
              <p className="text-gray-400 text-sm mt-1">
                Click <strong>Run Now</strong> to fetch the latest tech &amp; AI news and generate LinkedIn posts.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {state!.recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
