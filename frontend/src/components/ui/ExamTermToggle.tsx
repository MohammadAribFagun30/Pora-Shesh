import { useWorkspace } from "../../context/WorkspaceContext";
import { cn } from "../../lib/utils";
import type { ExamTerm } from "../../data/mockWorkspace";

interface ExamTermToggleProps {
  size?: "sm" | "md";
  className?: string;
}

export function ExamTermToggle({ size = "sm", className }: ExamTermToggleProps) {
  const { profile, setExamTerm } = useWorkspace();

  const options: Array<{ value: ExamTerm; label: string }> = [
    { value: "MID", label: "Mid" },
    { value: "FINAL", label: "Final" },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border bg-[#f3f4f6] p-0.5 dark:bg-[#14171c]",
        className
      )}
      role="group"
      aria-label="Select exam term"
    >
      {options.map((opt) => {
        const active = profile.examTerm === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setExamTerm(opt.value)}
            className={cn(
              "rounded-md font-medium transition-all cursor-pointer",
              size === "sm" ? "px-2.5 py-1 text-[12px]" : "px-3.5 py-1.5 text-[13px]",
              active
                ? "bg-white text-[#111318] shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:bg-[#232730] dark:text-white"
                : "text-[#636b78] hover:text-[#111318] dark:text-[#8a92a0] dark:hover:text-[#eceef2]"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
