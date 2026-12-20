import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "accent" | "secondary" | "ghost" | "danger";
type ButtonSize = "xs" | "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#111318] text-white hover:bg-[#232730] dark:bg-[#eceef2] dark:text-[#0b0c0e] dark:hover:bg-white border border-transparent",
  accent:
    "bg-[#2f54eb] text-white hover:bg-[#2443c8] border border-transparent",
  secondary:
    "bg-white text-[#111318] border border-[#dcdfe5] hover:bg-[#f6f7f9] hover:border-[#c8cdd6] dark:bg-[#14161b] dark:text-[#e4e7ec] dark:border-[#262a33] dark:hover:bg-[#1b1e25]",
  ghost:
    "text-[#525866] hover:bg-[#f1f3f6] hover:text-[#111318] dark:text-[#98a0ae] dark:hover:bg-[#1a1d24] dark:hover:text-[#eceef2] border border-transparent",
  danger:
    "bg-white text-[#b91c1c] border border-[#f2d0d0] hover:bg-[#fef2f2] dark:bg-[#1a1213] dark:text-[#f87171] dark:border-[#4b2323] dark:hover:bg-[#281617]",
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "h-7 px-2.5 text-xs rounded-md gap-1.5",
  sm: "h-8 px-3 text-[13px] rounded-md gap-1.5",
  md: "h-9 px-3.5 text-[13.5px] rounded-lg gap-2",
  lg: "h-10 px-4 text-sm rounded-lg gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f54eb]/40",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
