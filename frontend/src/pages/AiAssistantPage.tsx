import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUp, FileText, Plus } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel } from "../data/mockWorkspace";
import { cn } from "../lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  source?: string;
}

export function AiAssistantPage() {
  const { profile, subjects, materials } = useWorkspace();
  const [searchParams] = useSearchParams();
  const initialSubject =
    searchParams.get("subject") &&
    subjects.some((s) => s.id === searchParams.get("subject"))
      ? searchParams.get("subject")!
      : subjects[0].id;

  const [subjectId, setSubjectId] = useState(initialSubject);
  const [selectedDocIds, setSelectedDocIds] = useState<Record<string, boolean>>({
    "mat-1": true,
  });
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      role: "assistant",
      content:
        "Select a subject and any uploaded PDFs on the left, then ask about a concept you want broken down in simple language, with worked examples, or summarized for revision.",
    },
  ]);

  const subject = subjects.find((s) => s.id === subjectId) || subjects[0];
  const subjectDocs = materials.filter((m) => m.subjectId === subject.id);
  const starterPrompts = subject.chapters
    .flatMap((c) => c.topics)
    .slice(0, 3)
    .map((t) => `Explain "${t.title}" in simple terms`);

  // Keep active subject valid whenever the user switches semester
  useEffect(() => {
    if (!subjects.some((s) => s.id === subjectId) && subjects[0]) {
      setSubjectId(subjects[0].id);
      setSelectedDocIds({});
    }
  }, [subjects, subjectId]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const attached = subjectDocs.filter((d) => selectedDocIds[d.id]);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: `Preview response for "${trimmed}" in ${subject.name}. Once the backend AI and PDF RAG service is connected, answers will retrieve the most relevant passages directly from your uploaded PDFs and maintain full conversation context.`,
      source: attached[0] ? `${attached[0].fileName}` : `${subject.code} syllabus`,
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: "assistant",
        content: `Started a fresh ${subject.shortName} study session. What topic should we work through?`,
      },
    ]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            Study assistant
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
            {profile.semester} · {getExamTermLabel(profile.examTerm)} · Ask questions grounded in your syllabus and uploaded PDFs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExamTermToggle size="sm" />
          <button
            onClick={resetChat}
            className="inline-flex h-8 w-fit items-center gap-1.5 rounded-lg border bg-white px-3 text-[12.5px] font-medium text-[#111318] hover:bg-[#f6f7f9] dark:bg-[#121418] dark:text-[#eceef2] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            New session
          </button>
        </div>
      </div>

      <div className="grid min-h-[580px] overflow-hidden rounded-xl border bg-white dark:bg-[#121418] lg:grid-cols-12">
        {/* Left context panel */}
        <aside className="border-b bg-[#f7f7f8] p-4 dark:bg-[#0f1115] lg:col-span-4 lg:border-r lg:border-b-0">
          <div className="space-y-1.5">
            <label className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#7a8290]">
              Active subject
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="h-9 w-full rounded-lg border bg-white px-2.5 text-[13px] font-medium text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#14171c] dark:text-[#eceef2]"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-[#7a8290]">
              Reference PDFs ({subjectDocs.length})
            </p>
            {subjectDocs.length === 0 ? (
              <p className="mt-2 text-[12.5px] text-[#7a8290]">
                No PDFs uploaded for this subject yet.
              </p>
            ) : (
              <div className="mt-2 space-y-1.5">
                {subjectDocs.map((doc) => {
                  const checked = !!selectedDocIds[doc.id];
                  return (
                    <label
                      key={doc.id}
                      className={cn(
                        "flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 transition-colors",
                        checked
                          ? "border-[#c7d2fe] bg-white dark:border-[#2c3f84] dark:bg-[#151a26]"
                          : "border-transparent bg-transparent hover:bg-white/70 dark:hover:bg-[#16191f]"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setSelectedDocIds((prev) => ({
                            ...prev,
                            [doc.id]: !prev[doc.id],
                          }))
                        }
                        className="mt-0.5 accent-[#2f54eb]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-medium text-[#111318] dark:text-[#eceef2]">
                          {doc.title}
                        </p>
                        <p className="truncate font-mono text-[10.5px] text-[#8a92a0]">
                          {doc.pages} pages · {doc.sizeLabel}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Chat column */}
        <div className="flex flex-col lg:col-span-8">
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] text-[13.5px] leading-[1.6]",
                    msg.role === "user"
                      ? "rounded-xl bg-[#111318] px-4 py-2.5 text-white dark:bg-[#eceef2] dark:text-[#0b0c0e]"
                      : "space-y-2 text-[#1f2329] dark:text-[#e4e7ec]"
                  )}
                >
                  {msg.role === "assistant" && (
                    <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#7a8290]">
                      Pora Shesh Assistant
                    </div>
                  )}
                  <p>{msg.content}</p>
                  {msg.source && (
                    <div className="inline-flex items-center gap-1.5 rounded-md border bg-[#f6f7f9] px-2 py-0.5 font-mono text-[11px] text-[#525866] dark:bg-[#171a20] dark:text-[#98a0ae]">
                      <FileText className="h-3 w-3" />
                      Source: {msg.source}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-4">
            {messages.length <= 2 && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-md border bg-[#fafafa] px-2.5 py-1 text-[12px] text-[#525866] transition-colors hover:border-[#c8cdd6] hover:text-[#111318] dark:bg-[#16191f] dark:text-[#98a0ae] dark:hover:text-white cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask anything about ${subject.shortName}...`}
                className="h-10 flex-1 rounded-lg border bg-white px-3.5 text-[13.5px] text-[#111318] placeholder:text-[#98a0ae] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#111318] text-white transition-colors hover:bg-[#232730] disabled:opacity-40 dark:bg-[#eceef2] dark:text-[#0b0c0e] cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
