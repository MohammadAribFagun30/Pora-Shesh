import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { PreviewBanner } from "../components/ui/PreviewBanner";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";

export function SyllabusPage() {
  const { profile, subjects, stats, toggleTopic } = useWorkspace();
  const [statusFilter, setStatusFilter] = useState<"all" | "remaining" | "completed">("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: Array<{
      subjectId: string;
      subjectCode: string;
      subjectShort: string;
      accentHex: string;
      chapterTitle: string;
      topicId: string;
      topicTitle: string;
      estimatedMinutes: number;
      completed: boolean;
    }> = [];

    for (const s of subjects) {
      if (subjectFilter !== "all" && s.id !== subjectFilter) continue;
      for (const ch of s.chapters) {
        for (const t of ch.topics) {
          if (statusFilter === "completed" && !t.completed) continue;
          if (statusFilter === "remaining" && t.completed) continue;
          if (
            q &&
            !t.title.toLowerCase().includes(q) &&
            !ch.title.toLowerCase().includes(q) &&
            !s.name.toLowerCase().includes(q)
          ) {
            continue;
          }
          list.push({
            subjectId: s.id,
            subjectCode: s.code,
            subjectShort: s.shortName,
            accentHex: s.accentHex,
            chapterTitle: `Ch ${ch.number}: ${ch.title}`,
            topicId: t.id,
            topicTitle: t.title,
            estimatedMinutes: t.estimatedMinutes,
            completed: t.completed,
          });
        }
      }
    }
    return list;
  }, [subjects, statusFilter, subjectFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            Syllabus tracker
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae] tabular-nums">
            {profile.semester} · {getExamTermLabel(profile.examTerm)} · {stats.completedTopics} completed · {stats.remainingTopics} remaining · {stats.overallProgress}%
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ExamTermToggle size="sm" />
          <div className="w-36 sm:w-44">
            <ProgressBar
              value={stats.overallProgress}
              tone={stats.overallProgress === 100 ? "success" : "accent"}
            />
          </div>
        </div>
      </div>

      <PreviewBanner />

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-lg border bg-white p-0.5 dark:bg-[#121418]">
          {[
            { key: "all", label: `All (${stats.totalTopics})` },
            { key: "remaining", label: `Remaining (${stats.remainingTopics})` },
            { key: "completed", label: `Completed (${stats.completedTopics})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key as typeof statusFilter)}
              className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                statusFilter === tab.key
                  ? "bg-[#f1f3f6] text-[#111318] dark:bg-[#1d2129] dark:text-white"
                  : "text-[#636b78] hover:text-[#111318] dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="h-8.5 rounded-lg border bg-white px-2.5 text-[13px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#121418] dark:text-[#eceef2]"
          >
            <option value="all">All subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} · {s.shortName}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a92a0]" />
            <input
              type="text"
              placeholder="Filter topics..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-8.5 w-full rounded-lg border bg-white pl-8 pr-3 text-[13px] text-[#111318] placeholder:text-[#98a0ae] focus:border-[#2f54eb] focus:outline-none sm:w-52 dark:bg-[#121418] dark:text-[#eceef2]"
            />
          </div>
        </div>
      </div>

      {/* Flat hairline table */}
      <Card className="p-0 overflow-hidden">
        {rows.length === 0 ? (
          <div className="py-12 text-center text-[13.5px] text-[#636b78]">
            No topics match the current filters.
          </div>
        ) : (
          <div className="divide-y">
            {rows.map((row) => (
              <button
                key={row.topicId}
                onClick={() => toggleTopic(row.subjectId, row.topicId)}
                className="flex w-full items-center gap-3.5 px-5 py-3 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20] cursor-pointer"
              >
                <span
                  className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                    row.completed
                      ? "border-[#15803d] bg-[#15803d] text-white"
                      : "border-[#c8cdd6] bg-white dark:border-[#343946] dark:bg-[#0f1115]"
                  }`}
                >
                  {row.completed && <Check className="h-3 w-3 stroke-[2.5]" />}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-[13.5px] font-medium ${
                      row.completed
                        ? "text-[#8a92a0] line-through"
                        : "text-[#111318] dark:text-[#eceef2]"
                    }`}
                  >
                    {row.topicTitle}
                  </p>
                  <p className="truncate text-[11.5px] text-[#7a8290]">
                    {row.chapterTitle}
                  </p>
                </div>

                <div className="hidden items-center gap-2 sm:flex">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: row.accentHex }}
                  />
                  <span className="font-mono text-[11.5px] text-[#525866] dark:text-[#98a0ae]">
                    {row.subjectShort}
                  </span>
                </div>

                <span className="tabular-nums text-[12px] text-[#8a92a0] w-9 text-right">
                  {row.estimatedMinutes}m
                </span>
              </button>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
