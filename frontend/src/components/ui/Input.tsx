import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({ label, error, hint, className, id, ...props }: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] placeholder:text-[#98a0ae] transition-colors focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2] dark:placeholder:text-[#5c6472] dark:focus:border-[#5c7cfa]",
          error && "border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/15",
          className
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs text-[#b91c1c] dark:text-[#f87171]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#636b78] dark:text-[#8a92a0]">{hint}</p>
      ) : null}
    </div>
  );
}
