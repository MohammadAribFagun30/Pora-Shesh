import { useEffect, useState, type FormEvent } from "react";
import { useWorkspace } from "../context/WorkspaceContext";
import { useTheme } from "../context/ThemeContext";
import {
  DEPARTMENTS,
  SEMESTERS,
  SEMESTER_BATCH_MAP,
  semesterToAcademicYear,
  type ExamTerm,
} from "../data/mockWorkspace";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { ExamTermToggle } from "../components/ui/ExamTermToggle";

export function SettingsPage() {
  const { profile, updateProfile, getSubjectsForSemester } = useWorkspace();
  const { theme, setTheme } = useTheme();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const previewSubjects = getSubjectsForSemester(form.semester, profile.examTerm);
  const previewTopicsCount = previewSubjects.reduce(
    (sum, s) => sum + s.chapters.reduce((cSum, ch) => cSum + ch.topics.length, 0),
    0
  );
  const previewCredits = previewSubjects.reduce((sum, s) => sum + s.credits, 0);
  const semesterChanged = form.semester !== profile.semester;

  const handleExamTermChange = (term: ExamTerm) => {
    const activeDate = term === "MID" ? form.midExamDate : form.finalExamDate;
    setForm((prev) => ({ ...prev, examTerm: term, examDate: activeDate }));
    updateProfile({ examTerm: term });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSemesterChange = (nextSemester: string) => {
    setForm((prev) => ({
      ...prev,
      semester: nextSemester,
      academicYear: semesterToAcademicYear(nextSemester),
    }));
    // Immediately apply semester change so study plan, syllabus & subjects update everywhere
    updateProfile({
      semester: nextSemester,
      academicYear: semesterToAcademicYear(nextSemester),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
          Manage your academic profile, exam target, and workspace appearance.
        </p>
      </div>

      <div className="space-y-6">
        <Card>
          <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
            Academic profile
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
            Changes immediately update your dashboard header and exam countdown.
          </p>

          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Full name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <Input
                label="University email"
                value={form.email}
                disabled
                hint="Verified institutional address"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Department
                </label>
                <select
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Semester
                </label>
                <select
                  value={form.semester}
                  onChange={(e) => handleSemesterChange(e.target.value)}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  {SEMESTERS.map((s) => (
                    <option key={s} value={s}>
                      {s} ({SEMESTER_BATCH_MAP[s]})
                    </option>
                  ))}
                </select>
                <p className="text-[11.5px] text-[#636b78] dark:text-[#8a92a0]">
                  {semesterChanged ? "Switching" : "Active"}: {previewSubjects.length} courses · {previewCredits} CRH · {previewTopicsCount} topics
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Active exam term
                </label>
                <div className="flex items-center gap-3">
                  <ExamTermToggle size="md" />
                  <span className="text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                    Switches syllabus &amp; planner immediately
                  </span>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Quick switch
                </label>
                <select
                  value={form.examTerm}
                  onChange={(e) => handleExamTermChange(e.target.value as ExamTerm)}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  <option value="MID">Mid Exam syllabus</option>
                  <option value="FINAL">Final Exam syllabus</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Input
                label="Mid exam date"
                type="date"
                value={form.midExamDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    midExamDate: e.target.value,
                    examDate: form.examTerm === "MID" ? e.target.value : form.examDate,
                  })
                }
              />
              <Input
                label="Final exam date"
                type="date"
                value={form.finalExamDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    finalExamDate: e.target.value,
                    examDate: form.examTerm === "FINAL" ? e.target.value : form.examDate,
                  })
                }
              />
              <Input
                label="Daily study hours"
                type="number"
                min={1}
                max={12}
                value={form.dailyHours}
                onChange={(e) =>
                  setForm({ ...form, dailyHours: Number(e.target.value) || 4 })
                }
              />
            </div>

            <div className="rounded-lg border bg-[#fafafa] p-3.5 dark:bg-[#0f1115]">
              <p className="text-[11.5px] font-medium text-[#636b78] dark:text-[#8a92a0]">
                Loaded {profile.examTerm === "MID" ? "Mid Exam" : "Final Exam"} courses for {form.semester}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {previewSubjects.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1.5 rounded-md border bg-white px-2 py-1 text-[12px] text-[#2b2f3a] dark:bg-[#14171c] dark:text-[#d0d5dd]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: s.accentHex }}
                    />
                    <span className="font-mono text-[11px] text-[#7a8290]">{s.code}</span>
                    <span>{s.shortName}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t pt-4">
              {saved && (
                <span className="text-[12.5px] font-medium text-[#15803d] dark:text-[#6ee7a0]">
                  Updated to {form.semester}
                </span>
              )}
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold text-[#111318] dark:text-white">
            Appearance
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
            Choose how Pora Shesh looks on this device.
          </p>
          <div className="mt-4 grid max-w-md grid-cols-2 gap-3">
            {(["light", "dark"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setTheme(mode)}
                className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  theme === mode
                    ? "border-[#111318] bg-[#fafafa] dark:border-[#eceef2] dark:bg-[#171a20]"
                    : "hover:border-[#c8cdd6] dark:hover:border-[#323744]"
                }`}
              >
                <div
                  className={`h-10 rounded-md border ${
                    mode === "light" ? "bg-white" : "bg-[#0c0d0f] border-[#262a33]"
                  }`}
                />
                <p className="mt-2.5 text-[13px] font-medium capitalize text-[#111318] dark:text-white">
                  {mode} mode
                </p>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
