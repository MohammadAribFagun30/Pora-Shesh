import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { SEMESTER_BATCH_MAP } from "../data/mockWorkspace";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ProgressBar } from "../components/ui/ProgressBar";
import { PreviewBanner } from "../components/ui/PreviewBanner";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";

export function SubjectsPage() {
  const { subjects, materials, profile, getSubjectProgress } = useWorkspace();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [typeFilter, setTypeFilter] = useState<"All" | "Theory" | "Lab" | "Project">("All");

  const batch = SEMESTER_BATCH_MAP[profile.semester] || "";
  const totalCredits = subjects.reduce((sum, s) => sum + s.credits, 0);
  const filteredSubjects =
    typeFilter === "All"
      ? subjects
      : subjects.filter((s) => s.courseType === typeFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            Subjects
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae] tabular-nums">
            IIUC · {profile.semester}{batch ? ` (${batch})` : ""} · {getExamTermLabel(profile.examTerm)} · {subjects.length} courses · {totalCredits} CRH
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ExamTermToggle size="sm" />
          <div className="inline-flex w-fit items-center rounded-lg border bg-white p-0.5 dark:bg-[#121418]">
            {(["All", "Theory", "Lab", "Project"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`rounded-md px-2.5 py-1 text-[12px] font-medium cursor-pointer transition-colors ${
                  typeFilter === type
                    ? "bg-[#f1f3f6] text-[#111318] dark:bg-[#1d2129] dark:text-white"
                    : "text-[#636b78] hover:text-[#111318] dark:hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="inline-flex w-fit items-center rounded-lg border bg-white p-0.5 dark:bg-[#121418]">
            <button
              onClick={() => setView("grid")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12.5px] font-medium cursor-pointer transition-colors ${
                view === "grid"
                  ? "bg-[#f1f3f6] text-[#111318] dark:bg-[#1d2129] dark:text-white"
                  : "text-[#636b78] hover:text-[#111318] dark:hover:text-white"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12.5px] font-medium cursor-pointer transition-colors ${
                view === "list"
                  ? "bg-[#f1f3f6] text-[#111318] dark:bg-[#1d2129] dark:text-white"
                  : "text-[#636b78] hover:text-[#111318] dark:hover:text-white"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
          </div>
        </div>
      </div>

      <PreviewBanner note="Course codes, titles, CRH, and CNH are loaded from IIUC CSE Spring 2027 course offering." />

      {view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredSubjects.map((subject) => {
            const p = getSubjectProgress(subject);
            const pdfCount = materials.filter((m) => m.subjectId === subject.id).length;
            return (
              <Link key={subject.id} to={`/subjects/${subject.id}`} className="group block">
                <Card className="h-full transition-colors hover:border-[#c8cdd6] dark:hover:border-[#323744]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: subject.accentHex }}
                        />
                        <span className="font-mono text-[11.5px] text-[#636b78] dark:text-[#8a92a0]">
                          {subject.code}
                        </span>
                        <Badge variant={subject.courseType === "Lab" ? "accent" : subject.courseType === "Project" ? "warning" : "neutral"}>
                          {subject.courseType}
                        </Badge>
                      </div>
                      <h2 className="mt-2 text-[15.5px] font-semibold leading-snug tracking-[-0.015em] text-[#111318] group-hover:text-[#2f54eb] dark:text-white dark:group-hover:text-[#7c9aff] transition-colors">
                        {subject.name}
                      </h2>
                      <p className="mt-1 text-[12px] text-[#636b78] dark:text-[#8a92a0] tabular-nums">
                        CRH {subject.credits} · CNH {subject.contactHours}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#98a0ae] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111318] dark:group-hover:text-white" />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-baseline justify-between text-[12.5px]">
                      <span className="text-[#636b78] dark:text-[#8a92a0] tabular-nums">
                        {p.completed} of {p.total} topics completed
                      </span>
                      <span className="tabular-nums font-semibold text-[#111318] dark:text-white">
                        {p.percent}%
                      </span>
                    </div>
                    <ProgressBar
                      value={p.percent}
                      size="sm"
                      tone={p.percent === 100 ? "success" : "accent"}
                      className="mt-2"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t pt-3.5 text-[12px] text-[#636b78] dark:text-[#8a92a0] tabular-nums">
                    <span>{subject.chapters.length} chapter{subject.chapters.length === 1 ? "" : "s"}</span>
                    <span>{p.remaining} remaining</span>
                    <span>{pdfCount} PDFs</span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13.5px]">
              <thead className="border-b bg-[#f7f7f8] text-[12px] font-medium text-[#636b78] dark:bg-[#16191f] dark:text-[#8a92a0]">
                <tr>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">CRH / CNH</th>
                  <th className="px-4 py-3">Progress</th>
                  <th className="px-4 py-3 text-right">PDFs</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredSubjects.map((subject) => {
                  const p = getSubjectProgress(subject);
                  const pdfCount = materials.filter((m) => m.subjectId === subject.id).length;
                  return (
                    <tr
                      key={subject.id}
                      className="transition-colors hover:bg-[#fafafa] dark:hover:bg-[#16191f]"
                    >
                      <td className="px-5 py-3.5">
                        <Link
                          to={`/subjects/${subject.id}`}
                          className="font-medium text-[#111318] hover:text-[#2f54eb] dark:text-white dark:hover:text-[#7c9aff]"
                        >
                          {subject.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[12px] text-[#525866] dark:text-[#98a0ae] whitespace-nowrap">
                        {subject.code}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={subject.courseType === "Lab" ? "accent" : subject.courseType === "Project" ? "warning" : "neutral"}>
                          {subject.courseType}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums text-[12.5px] text-[#525866] dark:text-[#98a0ae] whitespace-nowrap">
                        {subject.credits} / {subject.contactHours}
                      </td>
                      <td className="px-4 py-3.5 w-44">
                        <div className="flex items-center gap-2.5">
                          <ProgressBar value={p.percent} size="sm" className="flex-1" />
                          <span className="tabular-nums text-[12px] font-medium text-[#111318] dark:text-white w-9 text-right">
                            {p.percent}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right tabular-nums text-[#525866] dark:text-[#98a0ae]">
                        {pdfCount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
