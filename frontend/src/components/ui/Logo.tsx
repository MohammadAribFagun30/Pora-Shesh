import { cn } from "../../lib/utils";

interface LogoProps {
  compact?: boolean;
  subtitle?: boolean;
  className?: string;
}

export function Logo({ compact = false, subtitle = false, className }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#111318] text-white dark:bg-[#eceef2] dark:text-[#0b0c0e]"
        aria-hidden="true"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 2.5C3 1.94772 3.44772 1.5 4 1.5H12C12.5523 1.5 13 1.94772 13 2.5V13.5L8 10.6L3 13.5V2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5.75 6L7.35 7.6L10.35 4.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <div className="leading-none">
          <span className="text-[14.5px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#f3f4f6]">
            Pora Shesh
          </span>
          {subtitle && (
            <div className="mt-0.5 text-[11px] font-normal text-[#636b78] dark:text-[#8a92a0]">
              CSE · 4th Semester
            </div>
          )}
        </div>
      )}
    </div>
  );
}
