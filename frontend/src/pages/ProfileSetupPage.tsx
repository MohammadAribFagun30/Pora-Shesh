import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useWorkspace } from "../context/WorkspaceContext";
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
import { PreviewBanner } from "../components/ui/PreviewBanner";

export function ProfileSetupPage() {
  const { profile, updateProfile, getSubjectsForSemester } = useWorkspace();
  const navigate = useNavigate();
  const [form, setForm] = useState(profile);
  const previewSubjects = getSubjectsForSemester(form.semester, form.examTerm);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    navigate("/dashboard");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
          Academic profile setup
        </h1>
        <p className="mt-1 text-[13.5px] text-[#525866] dark:text-[#98a0ae]">
          Choose your department, semester, and exam date to load your structured syllabus.
        </p>
      </div>

      <PreviewBanner />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />

            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                Department
              </label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2]"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Academic year
                </label>
                <select
                  value={form.academicYear}
                  onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  {["1st Year", "2nd Year", "3rd Year", "4th Year"].map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Current semester
                </label>
                <select
                  value={form.semester}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      semester: e.target.value,
                      academicYear: semesterToAcademicYear(e.target.value),
                    })
                  }
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  {SEMESTERS.map((sem) => (
                    <option key={sem} value={sem}>
                      {sem} ({SEMESTER_BATCH_MAP[sem]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]">
                  Target exam
                </label>
                <select
                  value={form.examTerm}
                  onChange={(e) => {
                    const term = e.target.value as ExamTerm;
                    setForm({
                      ...form,
                      examTerm: term,
                      examDate: term === "MID" ? form.midExamDate : form.finalExamDate,
                    });
                  }}
                  className="h-9.5 w-full rounded-lg border bg-white px-3 text-[13.5px] text-[#111318] focus:border-[#2f54eb] focus:outline-none dark:bg-[#0f1115] dark:text-[#eceef2]"
                >
                  <option value="MID">Mid Exam</option>
                  <option value="FINAL">Final Exam</option>
                </select>
              </div>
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
                required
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
                required
              />
            </div>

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

            <div className="flex items-center justify-end gap-2.5 border-t pt-5">
              <Button type="button" variant="secondary" onClick={() => navigate("/dashboard")}>
                Cancel
              </Button>
              <Button type="submit">Save &amp; continue to dashboard</Button>
            </div>
          </form>
        </Card>

        <Card className="h-fit lg:col-span-5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.05em] text-[#7a8290]">
            Loaded syllabus preview
          </p>
          <h2 className="mt-2 text-[16px] font-semibold text-[#111318] dark:text-white">
            {form.semester} · {SEMESTER_BATCH_MAP[form.semester]} ({form.examTerm === "MID" ? "Mid" : "Final"})
          </h2>
          <p className="text-[13px] text-[#525866] dark:text-[#98a0ae]">
            {form.department}
          </p>
          <ul className="mt-4 divide-y rounded-lg border">
            {previewSubjects.map((subj) => (
              <li key={subj.id} className="flex items-center justify-between px-3.5 py-2.5 text-[13px]">
                <span className="font-medium text-[#111318] dark:text-[#eceef2]">
                  {subj.name}
                </span>
                <span className="font-mono text-[11px] text-[#7a8290]">
                  {subj.code}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
