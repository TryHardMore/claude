"use client";
import { useState } from "react";
import { getTopPosts } from "@/lib/data";
import { Platform } from "@/lib/types";
import { PLATFORM_CONFIG } from "@/lib/utils";
import PostCard from "./PostCard";

const PLATFORMS: (Platform | "all")[] = [
  "all",
  "instagram",
  "tiktok",
  "youtube",
  "twitter",
  "linkedin",
  "facebook",
];

export default function TopContentFeed() {
  const [selected, setSelected] = useState<Platform | "all">("all");

  const posts = getTopPosts(20, selected === "all" ? undefined : selected);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="text-base font-semibold text-gray-800">Top Performing Content</h2>
        <div className="flex gap-1.5 flex-wrap">
          {PLATFORMS.map((p) => {
            const isActive = selected === p;
            const label = p === "all" ? "All" : PLATFORM_CONFIG[p].label;
            const color = p === "all" ? "#8b5cf6" : PLATFORM_CONFIG[p].color;
            return (
              <button
                key={p}
                onClick={() => setSelected(p)}
                className="px-3 py-1 rounded-full text-xs font-medium transition-all border"
                style={
                  isActive
                    ? { backgroundColor: color, color: "#fff", borderColor: color }
                    : { backgroundColor: "transparent", color: "#6b7280", borderColor: "#e5e7eb" }
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        {posts.map((post, i) => (
          <PostCard key={post.id} post={post} rank={i + 1} />
        ))}
        {posts.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">No posts found for this platform.</p>
        )}
      </div>
    </div>
  );
}
