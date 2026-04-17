import React from "react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  sublabel?: string;
}

export default function Loader({ size = "md", label, sublabel }: LoaderProps) {
  const dims = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-20 h-20" : "w-14 h-14";

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`relative ${dims}`}>
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 animate-spin" />

        {/* Middle ring */}
        <div className="absolute inset-[6px] rounded-full border-2 border-cyan-500/15" />
        <div
          className="absolute inset-[6px] rounded-full border-2 border-transparent border-t-cyan-400"
          style={{ animation: "spin 1.2s linear infinite reverse" }}
        />

        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
        </div>

        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-indigo-500/5 blur-md animate-pulse" />
      </div>

      {label && (
        <div className="text-center">
          <p className="text-sm text-slate-300 font-medium">{label}</p>
          {sublabel && <p className="text-xs text-slate-600 mt-1">{sublabel}</p>}
        </div>
      )}
    </div>
  );
}

// ─── Inline Loader ───
export function InlineLoader({ className = "" }: { className?: string }) {
  return (
    <svg className={`animate-spin w-4 h-4 ${className}`} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
      <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" className="opacity-80" />
    </svg>
  );
}

// ─── Full Page Loader ───
export function PageLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <Loader size="lg" label={label} sublabel="Please wait" />
    </div>
  );
}
