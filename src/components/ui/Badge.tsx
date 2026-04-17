import React from "react";
import type { CEFRLevel } from "@/types";

interface BadgeProps {
  level: CEFRLevel;
  size?: "sm" | "md";
}

const levelConfig: Record<CEFRLevel, { bg: string; text: string; border: string; label: string }> = {
  A1: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/25", label: "Beginner" },
  A2: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/25", label: "Elementary" },
  B1: { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/25", label: "Intermediate" },
  B2: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/25", label: "Upper Int." },
  C1: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/25", label: "Advanced" },
  C2: { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/25", label: "Mastery" },
};

export default function Badge({ level, size = "sm" }: BadgeProps) {
  const config = levelConfig[level];
  return (
    <span
      className={`
        inline-flex items-center font-semibold border rounded-lg
        ${config.bg} ${config.text} ${config.border}
        ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"}
      `}
    >
      {level}
    </span>
  );
}

// ─── Tag badge ───
export function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-xs text-slate-500">
      {tag}
    </span>
  );
}
