"use client";
import { Post } from "@/lib/types";
import { formatNumber, CONTENT_TYPE_EMOJI } from "@/lib/utils";
import PlatformBadge from "./PlatformBadge";
import { Heart, MessageCircle, Share2, Eye, Bookmark } from "lucide-react";

interface PostCardProps {
  post: Post;
  rank: number;
}

export default function PostCard({ post, rank }: PostCardProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
      {/* Rank */}
      <div className="flex-shrink-0 w-8 flex items-start justify-center pt-1">
        <span className={`text-sm font-bold ${rank <= 3 ? "text-violet-600" : "text-gray-400"}`}>
          #{rank}
        </span>
      </div>

      {/* Thumbnail */}
      <div className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <PlatformBadge platform={post.platform} />
          <span className="text-xs text-gray-400">
            {CONTENT_TYPE_EMOJI[post.contentType]} {post.contentType}
          </span>
          <span className="text-xs text-gray-400">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
        <p className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 mb-2">
          {post.title}
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <Metric icon={Eye} value={formatNumber(post.metrics.views)} color="text-gray-400" />
          <Metric icon={Heart} value={formatNumber(post.metrics.likes)} color="text-pink-400" />
          <Metric icon={MessageCircle} value={formatNumber(post.metrics.comments)} color="text-sky-400" />
          <Metric icon={Share2} value={formatNumber(post.metrics.shares)} color="text-emerald-400" />
          {post.metrics.saves !== undefined && (
            <Metric icon={Bookmark} value={formatNumber(post.metrics.saves)} color="text-amber-400" />
          )}
        </div>
      </div>

      {/* Engagement Rate */}
      <div className="flex-shrink-0 flex flex-col items-end justify-between">
        <span className="text-lg font-bold text-violet-600">{post.engagementRate}%</span>
        <span className="text-xs text-gray-400">engagement</span>
      </div>
    </div>
  );
}

function Metric({
  icon: Icon,
  value,
  color,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  value: string;
  color: string;
}) {
  return (
    <span className={`flex items-center gap-1 text-xs ${color}`}>
      <Icon size={11} className={color} />
      <span className="text-gray-600">{value}</span>
    </span>
  );
}
