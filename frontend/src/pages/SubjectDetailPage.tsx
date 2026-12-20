import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageSquare,
} from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card } from "../components/ui/Card";
import { ProgressBar } from "../components/ui/ProgressBar";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";

export function SubjectDetailPage() {
  const { subjectId } = useParams();
  const { profile, subjects, materials, toggleTopic, getSubjectProgress } = useWorkspace();
  const [tab, setTab] = useState<"syllabus" | "materials" | "assistant">("syllabus");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const subject = subjects.find((s) => s.id === subjectId) || subjects[0];
  const progress = getSubjectProgress(subject);
  const subjectMaterials = materials.filter((m) => m.subjectId === subject.id);

  const isExpanded = (chapterId: string) => expanded[chapterId] ?? true;

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#636b78] hover:text-[#111318] dark:text-[#8a92a0] dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to subjects
        </Link>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: subject.accentHex }}
              />
              <span className="font-mono text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                {subject.code} · {subject.batch} · CRH {subject.credits} · CNH {subject.contactHours}
              </span>
              <Badge variant={subject.courseType === "Lab" ? "accent" : subject.courseType === "Project" ? "warning" : "neutral"}>
                {subject.courseType}
              </Badge>
              <Badge variant="accent">{getExamTermLabel(profile.examTerm)}</Badge>
            </div>
            <h1 className="mt-1.5 text-[26px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
              {subject.name}
            </h1>
            <p className="mt-0.5 text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
              Instructor: {subject.instructor}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <ExamTermToggle size="sm" />
            <div className="w-full sm:w-56">
            <div className="flex items-baseline justify-between text-[12.5px]">
              <span className="text-[#636b78] dark:text-[#8a92a0] tabular-nums">
                {progress.completed}/{progress.total} completed
              </span>
              <span className="tabular-nums font-semibold text-[#111318] dark:text-white">
                {progress.percent}%
              </span>
            </div>
            <ProgressBar
              value={progress.percent}
              tone={progress.percent === 100 ? "success" : "accent"}
              className="mt-2"
            />
          </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b">
        {[
          { key: "syllabus", label: "Syllabus", count: progress.total },
          { key: "materials", label: "PDF Materials", count: subjectMaterials.length },
          { key: "assistant", label: "Study Assistant" },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key as typeof tab)}
            className={`relative px-3.5 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
              tab === item.key
                ? "text-[#111318] dark:text-white"
                : "text-[#636b78] hover:text-[#111318] dark:text-[#8a92a0] dark:hover:text-white"
            }`}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span className="ml-1.5 rounded bg-[#f1f3f6] px-1.5 py-0.5 text-[11px] tabular-nums text-[#636b78] dark:bg-[#1a1d23] dark:text-[#98a0ae]">
                {item.count}
              </span>
            )}
            {tab === item.key && (
              <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#111318] dark:bg-white" />
            )}
          </button>
        ))}
      </div>

      {tab === "syllabus" && (
        <div className="space-y-4">
          {subject.chapters.map((chapter) => {
            const done = chapter.topics.filter((t) => t.completed).length;
            const open = isExpanded(chapter.id);
            return (
              <Card key={chapter.id} className="p-0 overflow-hidden">
                <button
                  onClick={() =>
                    setExpanded((prev) => ({ ...prev, [chapter.id]: !open }))
                  }
                  className="flex w-full items-center justify-between px-5 py-3.5 text-left hover:bg-[#fafafa] dark:hover:bg-[#16191f] cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    {open ? (
                      <ChevronDown className="h-4 w-4 text-[#7a8290]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#7a8290]" />
                    )}
                    <span className="font-mono text-[11.5px] text-[#7a8290]">
                      CH {chapter.number}
                    </span>
                    <span className="text-[14px] font-semibold text-[#111318] dark:text-white">
                      {chapter.title}
                    </span>
                  </div>
                  <span className="tabular-nums text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                    {done}/{chapter.topics.length}
                  </span>
                </button>

                {open && (
                  <div className="divide-y border-t">
                    {chapter.topics.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => toggleTopic(subject.id, topic.id)}
                        className="flex w-full items-center gap-3.5 px-5 py-3 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20] cursor-pointer"
                      >
                        <span
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                            topic.completed
                              ? "border-[#15803d] bg-[#15803d] text-white"
                              : "border-[#c8cdd6] bg-white dark:border-[#343946] dark:bg-[#0f1115]"
                          }`}
                        >
                          {topic.completed && <Check className="h-3 w-3 stroke-[2.5]" />}
                        </span>
                        <span
                          className={`flex-1 text-[13.5px] ${
                            topic.completed
                              ? "text-[#8a92a0] line-through"
                              : "text-[#111318] dark:text-[#eceef2]"
                          }`}
                        >
                          {topic.title}
                        </span>
                        <span className="tabular-nums text-[12px] text-[#8a92a0]">
                          {topic.estimatedMinutes}m
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {tab === "materials" && (
        <Card className="p-0 overflow-hidden">
          {subjectMaterials.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-[14px] text-[#525866] dark:text-[#98a0ae]">
                No PDFs uploaded for {subject.shortName} yet.
              </p>
              <Link to="/library" className="mt-4 inline-block">
                <Button variant="secondary" size="sm">
                  Upload in PDF Library
                </Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {subjectMaterials.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-[#f7f7f8] text-[#434956] dark:bg-[#171a20] dark:text-[#b5bcc7]">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-[#111318] dark:text-white">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
                        {doc.description}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#8a92a0]">
                        {doc.fileName} · {doc.pages} pages · {doc.sizeLabel}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={doc.indexedForRag ? "success" : "neutral"}>
                      {doc.indexedForRag ? "RAG indexed" : "Uploaded"}
                    </Badge>
                    <Link to={`/assistant?subject=${subject.id}`}>
                      <Button variant="secondary" size="xs">
                        Ask AI
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {tab === "assistant" && (
        <Card className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
              Ask questions about {subject.name}
            </h2>
            <p className="text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
              Open the dedicated study assistant pre-filtered to {subject.shortName} and its{" "}
              {subjectMaterials.length} uploaded PDFs.
            </p>
          </div>
          <Link to={`/assistant?subject=${subject.id}`}>
            <Button>
              <MessageSquare className="h-4 w-4" />
              Open assistant
            </Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
