import { cn } from "../../lib/utils";

interface ProgressBarProps {
  value: number;
  tone?: "accent" | "success" | "neutral";
  size?: "sm" | "md";
  className?: string;
  barClassName?: string;
}

const toneClasses = {
  accent: "bg-[#2f54eb] dark:bg-[#5c7cfa]",
  success: "bg-[#15803d] dark:bg-[#3fb950]",
  neutral: "bg-[#111318] dark:bg-[#d8dce3]",
};

export function ProgressBar({
  value,
  tone = "accent",
  size = "md",
  className,
  barClassName,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-full bg-[#eceef2] dark:bg-[#1f232b]",
        size === "sm" ? "h-1.5" : "h-2",
        className
      )}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-300",
          toneClasses[tone],
          barClassName
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
