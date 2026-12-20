import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText, MessageSquare } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { Badge } from "../components/ui/Badge";
import { PreviewBanner } from "../components/ui/PreviewBanner";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";

export function DashboardPage() {
  const { profile, subjects, tasks, stats, toggleTask, getSubjectProgress } =
    useWorkspace();

  const todayTasks = tasks.filter((t) => t.dayOffset === 0);
  const upcomingTasks = tasks.filter((t) => t.dayOffset > 0 && !t.completed).slice(0, 4);
  const todayDone = todayTasks.filter((t) => t.completed).length;

  const activeExamDate =
    profile.examTerm === "MID" ? profile.midExamDate : profile.finalExamDate;
  const formattedExamDate = new Date(activeExamDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const termLabel = getExamTermLabel(profile.examTerm);

  const firstName = profile.fullName.split(" ")[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            Good afternoon, {firstName}
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
            {profile.department} · {profile.semester} · {termLabel} on{" "}
            <span className="font-medium text-[#111318] dark:text-[#e4e7ec]">
              {formattedExamDate}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ExamTermToggle size="sm" />
          <Link
            to="/planner"
            className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border bg-white px-3 text-[13px] font-medium text-[#111318] transition-colors hover:bg-[#f6f7f9] dark:bg-[#14161b] dark:text-[#eceef2] dark:hover:bg-[#1b1e25]"
          >
            Open planner
          </Link>
          <Link
            to="/assistant"
            className="inline-flex h-8.5 items-center gap-1.5 rounded-lg bg-[#111318] px-3 text-[13px] font-medium text-white transition-colors hover:bg-[#232730] dark:bg-[#eceef2] dark:text-[#0b0c0e] dark:hover:bg-white"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Ask assistant
          </Link>
        </div>
      </div>

      <PreviewBanner />

      {/* Quiet hairline KPI row */}
      <div className="grid grid-cols-2 overflow-hidden rounded-xl border bg-white dark:bg-[#121418] lg:grid-cols-4">
        {[
          {
            label: `Days to ${termLabel}`,
            value: stats.daysUntilExam,
            meta: formattedExamDate,
          },
          {
            label: `${termLabel} syllabus`,
            value: `${stats.overallProgress}%`,
            meta: `${stats.completedTopics} of ${stats.totalTopics} topics`,
          },
          {
            label: "Subjects",
            value: stats.totalSubjects,
            meta: `${profile.semester}`,
          },
          {
            label: "Remaining topics",
            value: stats.remainingTopics,
            meta: `${profile.dailyHours} hrs/day pace`,
          },
        ].map((kpi, idx) => (
          <div
            key={kpi.label}
            className={`p-5 ${idx > 0 ? "border-l" : ""} ${idx >= 2 ? "border-t lg:border-t-0" : ""} ${idx === 2 ? "border-l-0 lg:border-l" : ""}`}
          >
            <p className="text-[12px] font-medium text-[#636b78] dark:text-[#8a92a0]">
              {kpi.label}
            </p>
            <p className="mt-2 tabular-nums text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#111318] dark:text-white">
              {kpi.value}
            </p>
            <p className="mt-2 text-[12px] text-[#7a8290]">{kpi.meta}</p>
          </div>
        ))}
      </div>

      {/* Main two-column workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Today's study plan */}
        <Card className="p-0 lg:col-span-7 overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
                Today&apos;s study plan
              </h2>
              <p className="mt-0.5 text-[12px] text-[#636b78] dark:text-[#8a92a0] tabular-nums">
                {todayDone} of {todayTasks.length} completed · generated from remaining topics
              </p>
            </div>
            <Link
              to="/planner"
              className="text-[12.5px] font-medium text-[#2f54eb] hover:underline dark:text-[#7c9aff]"
            >
              Adjust plan
            </Link>
          </div>

          <div className="divide-y">
            {todayTasks.length === 0 ? (
              <div className="px-5 py-10 text-center text-[13.5px] text-[#636b78]">
                No tasks scheduled for today. Visit the Study Planner to generate a new plan.
              </div>
            ) : (
              todayTasks.map((task) => {
                const subj = subjects.find((s) => s.id === task.subjectId);
                return (
                  <button
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20] cursor-pointer"
                  >
                    <span
                      className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                        task.completed
                          ? "border-[#15803d] bg-[#15803d] text-white"
                          : "border-[#c8cdd6] bg-white dark:border-[#343946] dark:bg-[#0f1115]"
                      }`}
                    >
                      {task.completed && <Check className="h-3 w-3 stroke-[2.5]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-[13.5px] font-medium ${
                          task.completed
                            ? "text-[#8a92a0] line-through"
                            : "text-[#111318] dark:text-[#eceef2]"
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-[#7a8290]">
                        <span className="font-mono">{subj?.code}</span>
                        <span>·</span>
                        <span>{subj?.shortName}</span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      {task.priority === "High" && !task.completed && (
                        <Badge variant="warning">High</Badge>
                      )}
                      <span className="tabular-nums text-[12px] text-[#7a8290] w-9 text-right">
                        {task.durationMinutes}m
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </Card>

        {/* Subject progress rail */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
                Progress by subject
              </h2>
              <Link
                to="/subjects"
                className="text-[12.5px] font-medium text-[#525866] hover:text-[#111318] dark:text-[#98a0ae] dark:hover:text-white"
              >
                View all
              </Link>
            </div>
            <div className="divide-y">
              {subjects.map((subj) => {
                const p = getSubjectProgress(subj);
                return (
                  <Link
                    key={subj.id}
                    to={`/subjects/${subj.id}`}
                    className="block px-5 py-3.5 transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-medium text-[#111318] dark:text-[#eceef2]">
                          {subj.name}
                        </p>
                        <p className="text-[11.5px] text-[#7a8290] tabular-nums">
                          {subj.code} · {p.completed}/{p.total} topics done
                        </p>
                      </div>
                      <span className="tabular-nums text-[13px] font-semibold text-[#111318] dark:text-white">
                        {p.percent}%
                      </span>
                    </div>
                    <ProgressBar
                      value={p.percent}
                      size="sm"
                      tone={p.percent === 100 ? "success" : "accent"}
                      className="mt-2.5"
                    />
                  </Link>
                );
              })}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[14.5px] font-semibold text-[#111318] dark:text-white">
                Coming up next
              </h2>
              <Link
                to="/syllabus"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#525866] hover:text-[#111318] dark:text-[#98a0ae]"
              >
                Full syllabus
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {upcomingTasks.map((task) => {
                const subj = subjects.find((s) => s.id === task.subjectId);
                return (
                  <li
                    key={task.id}
                    className="flex items-start justify-between gap-3 text-[13px]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[#2b2f3a] dark:text-[#d0d5dd]">
                        {task.title}
                      </p>
                      <p className="text-[11.5px] text-[#7a8290]">
                        {subj?.shortName} · In {task.dayOffset}d
                      </p>
                    </div>
                    <span className="tabular-nums text-[11.5px] text-[#8a92a0]">
                      {task.durationMinutes}m
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t pt-3.5">
              <Link
                to="/library"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#525866] hover:text-[#111318] dark:text-[#98a0ae] dark:hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Browse PDF library
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
