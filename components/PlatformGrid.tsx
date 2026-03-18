"use client";
import { platformSummaries } from "@/lib/data";
import { formatNumber, PLATFORM_CONFIG } from "@/lib/utils";
import { Users, TrendingUp } from "lucide-react";

export default function PlatformGrid() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Platform Overview</h2>
      <div className="space-y-3">
        {platformSummaries
          .sort((a, b) => b.avgEngagement - a.avgEngagement)
          .map((ps) => {
            const cfg = PLATFORM_CONFIG[ps.platform];
            return (
              <div
                key={ps.platform}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {/* Color dot */}
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cfg.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800">{cfg.label}</span>
                    <span className="text-sm font-bold" style={{ color: cfg.color }}>
                      {ps.avgEngagement}% avg
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Users size={10} />
                      {formatNumber(ps.followers)}
                    </span>
                    <span
                      className={`flex items-center gap-1 text-xs font-medium ${
                        ps.weeklyGrowth > 2 ? "text-emerald-500" : "text-gray-400"
                      }`}
                    >
                      <TrendingUp size={10} />
                      +{ps.weeklyGrowth}%/wk
                    </span>
                    <span className="text-xs text-gray-400">{ps.totalPosts} posts</span>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
