"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { trendData } from "@/lib/data";
import { PLATFORM_CONFIG } from "@/lib/utils";
import { Platform } from "@/lib/types";

const PLATFORMS: Platform[] = ["instagram", "tiktok", "youtube", "twitter", "linkedin", "facebook"];

export default function EngagementChart() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-base font-semibold text-gray-800 mb-4">
        Engagement Rate Trends (30 days)
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={trendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} unit="%" />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 12 }}
            formatter={(val) => [`${val}%`, ""]}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
          {PLATFORMS.map((p) => (
            <Line
              key={p}
              type="monotone"
              dataKey={p}
              name={PLATFORM_CONFIG[p].label}
              stroke={PLATFORM_CONFIG[p].color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
