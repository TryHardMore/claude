"use client";
import { contentInsights } from "@/lib/data";
import { CONTENT_TYPE_EMOJI } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus, Lightbulb } from "lucide-react";

export default function InsightCards() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb size={16} className="text-amber-500" />
        <h2 className="text-base font-semibold text-gray-800">What to Create Next</h2>
      </div>
      <div className="space-y-3">
        {contentInsights
          .sort((a, b) => b.avgEngagement - a.avgEngagement)
          .map((insight) => (
            <div
              key={insight.type}
              className="flex gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-shrink-0 text-xl leading-none pt-0.5">
                {CONTENT_TYPE_EMOJI[insight.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-800 capitalize">
                    {insight.type}
                  </span>
                  <TrendBadge trend={insight.trend} />
                  <span className="text-xs text-violet-600 font-bold ml-auto">
                    {insight.avgEngagement}% avg
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{insight.recommendation}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function TrendBadge({ trend }: { trend: "up" | "down" | "stable" }) {
  if (trend === "up")
    return (
      <span className="flex items-center gap-0.5 text-xs text-emerald-600 font-medium">
        <TrendingUp size={11} /> trending up
      </span>
    );
  if (trend === "down")
    return (
      <span className="flex items-center gap-0.5 text-xs text-red-500 font-medium">
        <TrendingDown size={11} /> declining
      </span>
    );
  return (
    <span className="flex items-center gap-0.5 text-xs text-gray-400 font-medium">
      <Minus size={11} /> stable
    </span>
  );
}
