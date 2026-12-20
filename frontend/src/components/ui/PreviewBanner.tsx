import { Info } from "lucide-react";

export function PreviewBanner({ note }: { note?: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border bg-[#f6f7f9] px-3 py-2 text-[12px] text-[#525866] dark:bg-[#14171c] dark:text-[#98a0ae]">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#636b78] dark:text-[#7c8594]" />
      <span>
        {note ||
          "Interactive preview workspace — changes stay in this browser session until the Neon PostgreSQL API is connected."}
      </span>
    </div>
  );
}
