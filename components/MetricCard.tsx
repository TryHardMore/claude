"use client";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  change?: string;
  changePositive?: boolean;
  icon: LucideIcon;
  iconColor?: string;
}

export default function MetricCard({
  label,
  value,
  change,
  changePositive,
  icon: Icon,
  iconColor = "text-violet-500",
}: MetricCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500 font-medium">{label}</span>
        <div className={`p-2 rounded-xl bg-gray-50 ${iconColor}`}>
          <Icon size={16} />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {change && (
        <p
          className={`text-xs mt-1 font-medium ${
            changePositive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {changePositive ? "↑" : "↓"} {change} vs last month
        </p>
      )}
    </div>
  );
}
