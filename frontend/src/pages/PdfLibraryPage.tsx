import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  MessageSquare,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { PreviewBanner } from "../components/ui/PreviewBanner";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";
import { getExamTermLabel, type ExamTerm } from "../data/mockWorkspace";

export function PdfLibraryPage() {
  const { profile, subjects, materials, addMaterial, deleteMaterial } = useWorkspace();
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);

  // Upload form state
  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || "");
  const [docExamTerm, setDocExamTerm] = useState<ExamTerm | "BOTH">(profile.examTerm);
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (subjectFilter !== "all" && !subjects.some((s) => s.id === subjectFilter)) {
      setSubjectFilter("all");
    }
    if (!subjects.some((s) => s.id === subjectId) && subjects[0]) {
      setSubjectId(subjects[0].id);
    }
  }, [subjects, subjectFilter, subjectId]);

  const filtered = materials.filter((m) => {
    if (subjectFilter !== "all" && m.subjectId !== subjectFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.title.toLowerCase().includes(q) ||
      m.fileName.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q)
    );
  });

  const handleUpload = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Please add a title for this PDF.");
      return;
    }
    if (selectedFile && !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setFormError("Only PDF files are accepted.");
      return;
    }
    addMaterial({
      subjectId,
      examTerm: docExamTerm,
      title: title.trim(),
      fileName: selectedFile ? selectedFile.name : `${title.trim().replace(/\s+/g, "_")}.pdf`,
      description: description.trim() || "Uploaded study notes.",
      sizeLabel: selectedFile
        ? `${Math.max(0.1, selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
        : "1.2 MB",
      pages: 18,
    });
    setTitle("");
    setDescription("");
    setSelectedFile(null);
    setFormError("");
    setUploadOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            PDF library
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae] tabular-nums">
            {profile.semester} · {getExamTermLabel(profile.examTerm)} · {materials.length} document{materials.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ExamTermToggle size="sm" />
          <Button
            onClick={() => {
              setDocExamTerm(profile.examTerm);
              setUploadOpen(true);
            }}
          >
            <Upload className="h-4 w-4" />
            Upload PDF
          </Button>
        </div>
      </div>

      <PreviewBanner note="Uploaded documents appear in this browser session and become selectable inside the Study Assistant." />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSubjectFilter("all")}
            className={`rounded-md border px-2.5 py-1 text-[12.5px] font-medium cursor-pointer transition-colors ${
              subjectFilter === "all"
                ? "border-[#111318] bg-[#111318] text-white dark:border-[#eceef2] dark:bg-[#eceef2] dark:text-[#0b0c0e]"
                : "bg-white text-[#525866] hover:bg-[#f6f7f9] dark:bg-[#121418] dark:text-[#98a0ae]"
            }`}
          >
            All
          </button>
          {subjects.map((s) => (
            <button
              key={s.id}
              onClick={() => setSubjectFilter(s.id)}
              className={`rounded-md border px-2.5 py-1 text-[12.5px] font-medium cursor-pointer transition-colors ${
                subjectFilter === s.id
                  ? "border-[#111318] bg-[#111318] text-white dark:border-[#eceef2] dark:bg-[#eceef2] dark:text-[#0b0c0e]"
                  : "bg-white text-[#525866] hover:bg-[#f6f7f9] dark:bg-[#121418] dark:text-[#98a0ae]"
              }`}
            >
              {s.shortName}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a92a0]" />
          <input
            type="text"
            placeholder="Search PDFs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-8.5 w-full rounded-lg border bg-white pl-8 pr-3 text-[13px] placeholder:text-[#98a0ae] focus:border-[#2f54eb] focus:outline-none sm:w-56 dark:bg-[#121418] dark:text-[#eceef2]"
          />
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-[13.5px] text-[#636b78]">
            No documents match your search.
          </div>
        ) : (
          <div className="divide-y">
            {filtered.map((doc) => {
              const subj = subjects.find((s) => s.id === doc.subjectId);
              return (
                <div
                  key={doc.id}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#fafafa] dark:hover:bg-[#16191f] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-[#f7f7f8] text-[#434956] dark:bg-[#181b22] dark:text-[#b5bcc7]">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-[14px] font-medium text-[#111318] dark:text-white">
                          {doc.title}
                        </p>
                        <Badge variant="neutral">{subj?.shortName}</Badge>
                        {doc.examTerm && (
                          <Badge variant={doc.examTerm === "MID" ? "accent" : doc.examTerm === "FINAL" ? "warning" : "neutral"}>
                            {doc.examTerm === "MID" ? "Mid" : doc.examTerm === "FINAL" ? "Final" : "Mid & Final"}
                          </Badge>
                        )}
                        {doc.indexedForRag && (
                          <Badge variant="success">Searchable by AI</Badge>
                        )}
                      </div>
                      <p className="mt-0.5 text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
                        {doc.description}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#8a92a0]">
                        {doc.fileName} · {doc.sizeLabel} · {doc.pages} pp · {doc.uploadedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Link to={`/assistant?subject=${doc.subjectId}`}>
                      <Button variant="secondary" size="xs">
                        <MessageSquare className="h-3.5 w-3.5" />
                        Ask
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => deleteMaterial(doc.id)}
                      aria-label={`Delete ${doc.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-[#7a8290] hover:text-[#b91c1c]" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Upload modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-xl dark:bg-[#121418]">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-semibold text-[#111318] dark:text-white">
                Upload PDF material
              </h2>
              <button
                onClick={() => setUploadOpen(false)}
                className="rounded-md p-1 text-[#636b78] hover:bg-[#f1f3f6] dark:hover:bg-[#1d2129] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUpload} className="mt-5 space-y-4">
              <Input
                label="Title"
                placeholder="e.g. Lecture 08 — Indexing & B+ Trees"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setFormError("");
                }}
                required
              />

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Subject
                </label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Exam syllabus
                </label>
                <select
                  value={docExamTerm}
                  onChange={(e) => setDocExamTerm(e.target.value as ExamTerm | "BOTH")}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  <option value="MID">Mid Exam</option>
                  <option value="FINAL">Final Exam</option>
                  <option value="BOTH">Both (Mid &amp; Final)</option>
                </select>
              </div>

              <Input
                label="Short description"
                placeholder="Key chapters or topics covered"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-[#fafafa] px-4 py-6 text-center transition-colors hover:border-[#2f54eb] dark:bg-[#0f1115]">
                <Upload className="h-5 w-5 text-[#7a8290]" />
                <span className="mt-2 text-[13px] font-medium text-[#111318] dark:text-[#eceef2]">
                  {selectedFile ? selectedFile.name : "Choose a PDF file"}
                </span>
                <span className="mt-0.5 text-[11.5px] text-[#8a92a0]">
                  PDF only · up to 20 MB
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setSelectedFile(file);
                    setFormError("");
                  }}
                />
              </label>

              {formError && (
                <p className="text-[12.5px] text-[#b91c1c]">{formError}</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setUploadOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add to library</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
