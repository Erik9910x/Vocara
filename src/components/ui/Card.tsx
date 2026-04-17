import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
  as?: "div" | "button";
  selected?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
  glow = false,
  onClick,
  as = "div",
  selected = false,
}: CardProps) {
  const Component = onClick ? "button" : as;

  return (
    <Component
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl
        bg-white/[0.03] backdrop-blur-xl
        border border-white/[0.06]
        transition-all duration-300 ease-out
        ${hover ? "hover:-translate-y-1 hover:bg-white/[0.06] hover:border-white/[0.1] hover:shadow-xl hover:shadow-black/20 cursor-pointer" : ""}
        ${glow ? "hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]" : ""}
        ${selected ? "border-indigo-500/30 bg-indigo-500/[0.06] shadow-[0_0_20px_rgba(99,102,241,0.08)]" : ""}
        ${onClick ? "text-left w-full" : ""}
        ${className}
      `}
    >
      {children}
      {/* Subtle top highlight line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </Component>
  );
}

// ─── Stat Card variant ───
export function StatCard({
  icon,
  value,
  label,
  gradient,
}: {
  icon: string;
  value: string | number;
  label: string;
  gradient?: string;
}) {
  return (
    <Card hover className="p-6">
      <div className="text-2xl mb-3">{icon}</div>
      <div className={`text-2xl lg:text-3xl font-bold ${gradient ? "text-gradient" : "text-white"}`}>
        {value}
      </div>
      <div className="text-sm text-slate-500 mt-1">{label}</div>
    </Card>
  );
}
