import { useState } from "react";
import { Check, RotateCw } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { PreviewBanner } from "../components/ui/PreviewBanner";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";

export function StudyPlannerPage() {
  const { profile, subjects, tasks, stats, toggleTask, regeneratePlan } =
    useWorkspace();
  const [selectedDay, setSelectedDay] = useState(0);
  const [hours, setHours] = useState(profile.dailyHours);
  const [justRegenerated, setJustRegenerated] = useState(false);

  const days = Array.from({ length: 5 }, (_, offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const dayTasks = tasks.filter((t) => t.dayOffset === offset);
    return {
      offset,
      label: offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      count: dayTasks.length,
      done: dayTasks.filter((t) => t.completed).length,
    };
  });

  const activeTasks = tasks.filter((t) => t.dayOffset === selectedDay);
  const totalMinutes = activeTasks.reduce((acc, t) => acc + t.durationMinutes, 0);

  const handleRegenerate = () => {
    regeneratePlan(hours);
    setSelectedDay(0);
    setJustRegenerated(true);
    setTimeout(() => setJustRegenerated(false), 2200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            Daily study planner
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae] tabular-nums">
            {profile.semester} · {getExamTermLabel(profile.examTerm)} · {stats.remainingTopics} remaining topics · {stats.daysUntilExam} days left
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ExamTermToggle size="sm" />
          <label className="flex items-center gap-2 rounded-lg border bg-white px-2.5 h-9 text-[12.5px] text-[#525866] dark:bg-[#121418] dark:text-[#98a0ae]">
            <span>Daily pace</span>
            <select
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="bg-transparent font-semibold text-[#111318] focus:outline-none dark:text-white"
            >
              {[2, 3, 4, 5, 6, 8].map((h) => (
                <option key={h} value={h} className="dark:bg-[#121418]">
                  {h} hrs/day
                </option>
              ))}
            </select>
          </label>
          <Button onClick={handleRegenerate} size="md">
            <RotateCw className="h-3.5 w-3.5" />
            {justRegenerated ? "Plan updated" : "Regenerate plan"}
          </Button>
        </div>
      </div>

      <PreviewBanner note="Regenerating prioritizes your lowest-progress subjects and excludes already completed topics." />

      {/* Horizontal day selector */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {days.map((day) => {
          const active = selectedDay === day.offset;
          return (
            <button
              key={day.offset}
              onClick={() => setSelectedDay(day.offset)}
              className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                active
                  ? "border-[#111318] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:border-[#eceef2] dark:bg-[#15181e]"
                  : "bg-white hover:border-[#c8cdd6] dark:bg-[#121418] dark:hover:border-[#2f3440]"
              }`}
            >
              <p className="text-[12px] font-medium text-[#636b78] dark:text-[#8a92a0]">
                {day.label}
              </p>
              <p className="mt-0.5 text-[14.5px] font-semibold text-[#111318] dark:text-white">
                {day.date}
              </p>
              <p className="mt-2 tabular-nums text-[11.5px] text-[#7a8290]">
                {day.done}/{day.count} tasks
              </p>
            </button>
          );
        })}
      </div>

      {/* Scheduled queue for selected day */}
      <Card className="p-0 overflow-hidden">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
              {days[selectedDay]?.label} · {days[selectedDay]?.date}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#636b78] dark:text-[#8a92a0] tabular-nums">
              {activeTasks.length} topic{activeTasks.length === 1 ? "" : "s"} · approx.{" "}
              {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
            </p>
          </div>
          <Badge variant="neutral">Priority ordered</Badge>
        </div>

        <div className="divide-y">
          {activeTasks.length === 0 ? (
            <div className="py-12 text-center text-[13.5px] text-[#636b78]">
              No tasks scheduled for this day. Click &ldquo;Regenerate plan&rdquo; to distribute remaining topics.
            </div>
          ) : (
            activeTasks.map((task) => {
              const subj = subjects.find((s) => s.id === task.subjectId);
              return (
                <button
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="flex w-full items-center gap-3.5 px-5 py-4 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20] cursor-pointer"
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
                      className={`text-[14px] font-medium ${
                        task.completed
                          ? "text-[#8a92a0] line-through"
                          : "text-[#111318] dark:text-[#eceef2]"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#7a8290]">
                      <span className="font-mono">{subj?.code}</span> · {subj?.name}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    {!task.completed && (
                      <Badge
                        variant={
                          task.priority === "High"
                            ? "warning"
                            : task.priority === "Medium"
                            ? "accent"
                            : "neutral"
                        }
                      >
                        {task.priority}
                      </Badge>
                    )}
                    <span className="tabular-nums text-[12.5px] text-[#636b78] dark:text-[#8a92a0] w-10 text-right">
                      {task.durationMinutes}m
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </Card>
    </div>
  );
}
