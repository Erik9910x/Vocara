import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  icon,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-slate-400">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </span>
        )}
        <input
          className={`
            w-full px-4 py-3 rounded-xl
            bg-dark-800/80 border border-white/[0.08]
            text-white text-sm placeholder-slate-600
            transition-all duration-200
            focus:outline-none focus:border-indigo-500/40 focus:bg-dark-800
            focus:ring-2 focus:ring-indigo-500/10
            hover:border-white/[0.12]
            disabled:opacity-50 disabled:cursor-not-allowed
            ${icon ? "pl-11" : ""}
            ${error ? "border-rose-500/40 focus:border-rose-500/50 focus:ring-rose-500/10" : ""}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
}

export function TextArea({
  label,
  error,
  className = "",
  ...props
}: TextAreaProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-slate-400">{label}</label>
      )}
      <textarea
        className={`
          w-full px-4 py-3 rounded-xl resize-none
          bg-dark-800/80 border border-white/[0.08]
          text-white text-sm placeholder-slate-600 leading-relaxed
          transition-all duration-200
          focus:outline-none focus:border-indigo-500/40 focus:bg-dark-800
          focus:ring-2 focus:ring-indigo-500/10
          hover:border-white/[0.12]
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? "border-rose-500/40 focus:border-rose-500/50 focus:ring-rose-500/10" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
}
