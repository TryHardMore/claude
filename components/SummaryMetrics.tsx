"use client";
import { Eye, Heart, Share2, MessageCircle } from "lucide-react";
import MetricCard from "./MetricCard";

interface Props {
  views: string;
  likes: string;
  shares: string;
  avgEngagement: string;
}

export default function SummaryMetrics({ views, likes, shares, avgEngagement }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <MetricCard label="Total Views" value={views} change="18.4%" changePositive icon={Eye} iconColor="text-violet-500" />
      <MetricCard label="Total Likes" value={likes} change="12.1%" changePositive icon={Heart} iconColor="text-pink-500" />
      <MetricCard label="Total Shares" value={shares} change="24.7%" changePositive icon={Share2} iconColor="text-emerald-500" />
      <MetricCard label="Avg Engagement" value={avgEngagement} change="2.3%" changePositive icon={MessageCircle} iconColor="text-sky-500" />
    </div>
  );
}
