import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "danger";

const styles: Record<BadgeVariant, string> = {
  neutral:
    "bg-[#f3f4f6] text-[#434956] border-[#e6e8ec] dark:bg-[#1a1d23] dark:text-[#aeb5c2] dark:border-[#262a33]",
  accent:
    "bg-[#eff3ff] text-[#2443c8] border-[#d6e0ff] dark:bg-[#172145] dark:text-[#8ea9ff] dark:border-[#273873]",
  success:
    "bg-[#effaf3] text-[#166534] border-[#cdebd7] dark:bg-[#102318] dark:text-[#6ee7a0] dark:border-[#1e422c]",
  warning:
    "bg-[#fef8ec] text-[#9a5b0b] border-[#f4dfb6] dark:bg-[#271d0e] dark:text-[#f6be66] dark:border-[#4b3819]",
  danger:
    "bg-[#fef2f2] text-[#b91c1c] border-[#f3d1d1] dark:bg-[#261414] dark:text-[#f87171] dark:border-[#4a2222]",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11.5px] font-medium leading-4",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
