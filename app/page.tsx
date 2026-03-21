import { getTotalMetrics } from "@/lib/data";
import { formatNumber } from "@/lib/utils";
import SummaryMetrics from "@/components/SummaryMetrics";
import TopContentFeed from "@/components/TopContentFeed";
import EngagementChart from "@/components/EngagementChart";
import PlatformGrid from "@/components/PlatformGrid";
import ContentTypeChart from "@/components/ContentTypeChart";
import InsightCards from "@/components/InsightCards";
import { BarChart2, Sparkles, Rss } from "lucide-react";

export default function Dashboard() {
  const totals = getTotalMetrics();

  return (
    <div className="min-h-screen bg-[#f8f7ff]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center">
              <BarChart2 size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">ContentPulse</h1>
              <p className="text-xs text-gray-400 leading-none">Social Media Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/news"
              className="flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:text-violet-800 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-full transition-colors"
            >
              <Rss size={12} />
              AI News
            </a>
            <span className="text-xs text-gray-400">Last synced: just now</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Metrics */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-violet-500" />
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              All-time totals · 6 platforms
            </h2>
          </div>
          <SummaryMetrics
            views={formatNumber(totals.views)}
            likes={formatNumber(totals.likes)}
            shares={formatNumber(totals.shares)}
            avgEngagement={`${totals.avgEngagement.toFixed(1)}%`}
          />
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <EngagementChart />
          </div>
          <div>
            <PlatformGrid />
          </div>
        </section>

        {/* Content Type + Insights */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ContentTypeChart />
          <InsightCards />
        </section>

        {/* Top Content Feed */}
        <section>
          <TopContentFeed />
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-400 pb-4">
          Data shown is representative mock data. Connect your platform APIs to see live metrics.
        </footer>
      </main>
    </div>
  );
}
