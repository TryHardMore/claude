"use client";
import { Platform } from "@/lib/types";
import { PLATFORM_CONFIG } from "@/lib/utils";

export default function PlatformBadge({ platform }: { platform: Platform }) {
  const cfg = PLATFORM_CONFIG[platform];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: cfg.color + "20", color: cfg.color }}
    >
      {cfg.label}
    </span>
  );
}
