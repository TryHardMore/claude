import { Platform } from "./types";

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export const PLATFORM_CONFIG: Record<
  Platform,
  { label: string; color: string; bg: string; textColor: string }
> = {
  instagram: {
    label: "Instagram",
    color: "#E1306C",
    bg: "bg-pink-50",
    textColor: "text-pink-600",
  },
  tiktok: {
    label: "TikTok",
    color: "#010101",
    bg: "bg-gray-900",
    textColor: "text-gray-100",
  },
  youtube: {
    label: "YouTube",
    color: "#FF0000",
    bg: "bg-red-50",
    textColor: "text-red-600",
  },
  twitter: {
    label: "X (Twitter)",
    color: "#1DA1F2",
    bg: "bg-sky-50",
    textColor: "text-sky-600",
  },
  linkedin: {
    label: "LinkedIn",
    color: "#0A66C2",
    bg: "bg-blue-50",
    textColor: "text-blue-700",
  },
  facebook: {
    label: "Facebook",
    color: "#1877F2",
    bg: "bg-indigo-50",
    textColor: "text-indigo-600",
  },
};

export const CONTENT_TYPE_EMOJI: Record<string, string> = {
  video: "🎬",
  image: "🖼️",
  carousel: "📊",
  text: "✍️",
  reel: "🎥",
  story: "⭕",
};
