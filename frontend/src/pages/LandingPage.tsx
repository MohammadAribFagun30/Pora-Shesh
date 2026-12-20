import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  FileText,
  MessageSquare,
  Moon,
  Sun,
} from "lucide-react";
import { Logo } from "../components/ui/Logo";
import { Button } from "../components/ui/Button";
import { useTheme } from "../context/ThemeContext";
import { apiClient } from "../lib/axios";
import type { ApiResponse, HealthCheckData } from "../types/api";

interface DemoRow {
  id: string;
  subject: string;
  code: string;
  topic: string;
  minutes: number;
  done: boolean;
}

const INITIAL_DEMO_ROWS: DemoRow[] = [
  { id: "d1", subject: "DBMS", code: "CSE 2201", topic: "Three-schema architecture", minutes: 35, done: true },
  { id: "d2", subject: "DBMS", code: "CSE 2201", topic: "Functional dependency & closure", minutes: 45, done: false },
  { id: "d3", subject: "TOC", code: "CSE 2205", topic: "Context-free grammars (CFG)", minutes: 45, done: false },
  { id: "d4", subject: "Networks", code: "CSE 2203", topic: "TCP flow & congestion control", minutes: 50, done: false },
];

const capabilities = [
  {
    index: "01",
    icon: BookOpen,
    title: "Structured syllabus tracking",
    description:
      "Every subject, chapter, and topic lives in PostgreSQL. Mark topics done as you revise and watch subject and overall percentages calculate live.",
  },
  {
    index: "02",
    icon: Calendar,
    title: "Realistic daily study plans",
    description:
      "Schedules are built from your actual remaining topics, exam date, and daily study hours — never repeating topics you have already finished.",
  },
  {
    index: "03",
    icon: FileText,
    title: "Organized PDF library",
    description:
      "Keep lecture slides, handwritten notes, and previous year questions filed neatly under each subject with private access control.",
  },
  {
    index: "04",
    icon: MessageSquare,
    title: "PDF-grounded study assistant",
    description:
      "Ask for simpler explanations, worked examples, or summaries drawn directly from your uploaded lecture PDFs using retrieval-augmented generation.",
  },
];

export function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const [demoRows, setDemoRows] = useState<DemoRow[]>(INITIAL_DEMO_ROWS);

  useEffect(() => {
    let active = true;
    apiClient
      .get<ApiResponse<HealthCheckData>>("/health")
      .then(() => {
        if (active) setApiStatus("online");
      })
      .catch(() => {
        if (active) setApiStatus("offline");
      });
    return () => {
      active = false;
    };
  }, []);

  const doneCount = demoRows.filter((r) => r.done).length;
  const pct = Math.round((doneCount / demoRows.length) * 100);

  const toggleDemo = (id: string) => {
    setDemoRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, done: !row.done } : row))
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111318] dark:bg-[#0b0c0e] dark:text-[#eceef2]">
      {/* Minimal sticky navbar */}
      <header className="sticky top-0 z-30 border-b bg-[#fafafa]/85 backdrop-blur-md dark:bg-[#0b0c0e]/85">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <Link to="/">
              <Logo />
            </Link>
            <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-[#525866] dark:text-[#98a0ae] md:flex">
              <a href="#features" className="hover:text-[#111318] dark:hover:text-white transition-colors">
                Features
              </a>
              <a href="#workflow" className="hover:text-[#111318] dark:hover:text-white transition-colors">
                How it works
              </a>
              <Link to="/dashboard" className="hover:text-[#111318] dark:hover:text-white transition-colors">
                Preview app
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#525866] hover:bg-[#eceef2] hover:text-[#111318] dark:text-[#98a0ae] dark:hover:bg-[#1a1d24] dark:hover:text-white cursor-pointer"
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Split Editorial Hero */}
      <section className="mx-auto max-w-[1120px] px-4 pt-14 pb-16 sm:px-6 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-medium tracking-[0.02em] text-[#2f54eb] dark:text-[#7c9aff]">
              Built for university semester exams
            </p>
            <h1 className="mt-4 text-[38px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111318] dark:text-white sm:text-[48px] lg:text-[52px]">
              Know what to study today. Finish your syllabus{" "}
              <span className="font-serif font-normal italic text-[#434956] dark:text-[#b5bcc7]">
                on time.
              </span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-[1.65] text-[#525866] dark:text-[#98a0ae]">
              Pora Shesh replaces messy folders, spreadsheets, and last-minute
              panic with one calm workspace for your syllabus, daily study plan,
              lecture PDFs, and exam prep.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg">
                  Create student account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg">
                  Open workspace preview
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-5 text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
              <span>University email verified</span>
              <span className="text-[#d0d5dd] dark:text-[#2b2f3a]">·</span>
              <span>PostgreSQL-backed syllabus</span>
              <span className="text-[#d0d5dd] dark:text-[#2b2f3a]">·</span>
              <span>Private per-student data</span>
            </div>
          </div>

          {/* Interactive Miniature Workspace Preview */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border bg-white shadow-[0_12px_40px_-16px_rgba(17,19,24,0.12)] dark:bg-[#121418] dark:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b bg-[#f7f7f8] px-4 py-2.5 dark:bg-[#16191f]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8dce3] dark:bg-[#2f3440]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8dce3] dark:bg-[#2f3440]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d8dce3] dark:bg-[#2f3440]" />
                  <span className="ml-2 font-mono text-[11px] text-[#636b78] dark:text-[#8a92a0]">
                    CSE 4th Semester · Today
                  </span>
                </div>
                <span className="tabular-nums text-[11.5px] font-medium text-[#434956] dark:text-[#b5bcc7]">
                  29 days left
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h2 className="text-[14.5px] font-semibold text-[#111318] dark:text-white">
                      Today&apos;s study queue
                    </h2>
                    <p className="mt-0.5 text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                      Click any topic below to see progress update live.
                    </p>
                  </div>
                  <span className="tabular-nums text-[18px] font-semibold text-[#111318] dark:text-white">
                    {pct}%
                  </span>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#eceef2] dark:bg-[#22262f]">
                  <div
                    className="h-full rounded-full bg-[#2f54eb] transition-all duration-300 dark:bg-[#5c7cfa]"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-4 divide-y rounded-lg border">
                  {demoRows.map((row) => (
                    <button
                      key={row.id}
                      onClick={() => toggleDemo(row.id)}
                      className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#171a20] cursor-pointer"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                          row.done
                            ? "border-[#15803d] bg-[#15803d] text-white"
                            : "border-[#c8cdd6] bg-white dark:border-[#343946] dark:bg-[#0f1115]"
                        }`}
                      >
                        {row.done && <Check className="h-3 w-3 stroke-[2.5]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-[13px] font-medium ${
                            row.done
                              ? "text-[#8a92a0] line-through"
                              : "text-[#111318] dark:text-[#eceef2]"
                          }`}
                        >
                          {row.topic}
                        </p>
                        <p className="text-[11px] text-[#7a8290]">
                          {row.code} · {row.subject}
                        </p>
                      </div>
                      <span className="tabular-nums text-[11.5px] text-[#7a8290]">
                        {row.minutes}m
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                  <span>
                    {doneCount} of {demoRows.length} planned topics finished
                  </span>
                  <Link
                    to="/syllabus"
                    className="font-medium text-[#2f54eb] hover:underline dark:text-[#7c9aff]"
                  >
                    Open full tracker →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities grid separated by hairline borders */}
      <section id="features" className="border-t bg-white dark:bg-[#0e1013]">
        <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-xl">
            <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white sm:text-[32px]">
              One structured system for the whole semester
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#525866] dark:text-[#98a0ae]">
              Every module reads from the same syllabus structure — so your
              progress, daily schedule, PDFs, and study assistant always stay in
              sync.
            </p>
          </div>

          <div className="mt-12 grid border-t border-l sm:grid-cols-2">
            {capabilities.map(({ index, icon: Icon, title, description }) => (
              <div key={index} className="border-r border-b p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <Icon className="h-4.5 w-4.5 text-[#111318] dark:text-[#e4e7ec]" />
                  <span className="font-mono text-[11px] text-[#8a92a0]">
                    {index}
                  </span>
                </div>
                <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.015em] text-[#111318] dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#525866] dark:text-[#98a0ae]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="border-t bg-[#fafafa] dark:bg-[#0b0c0e]">
        <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-[26px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
                How students use it
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866] dark:text-[#98a0ae]">
                Set up once at the start of your semester, then let the daily
                queue keep you moving.
              </p>
            </div>
            <div className="divide-y border-t border-b lg:col-span-8">
              {[
                {
                  num: "1",
                  title: "Verify with your university email",
                  text: "Sign up using your institutional domain and confirm with a one-time verification code.",
                },
                {
                  num: "2",
                  title: "Select your department, semester & exam date",
                  text: "Your subjects, chapters, and topics load directly from PostgreSQL — no manual syllabus typing.",
                },
                {
                  num: "3",
                  title: "Follow the daily plan and upload lecture PDFs",
                  text: "Revise what is due today, tick off finished topics, and ask questions directly against your course notes.",
                },
              ].map((step) => (
                <div key={step.num} className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono text-[12px] text-[#8a92a0] sm:col-span-1">
                    0{step.num}
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#111318] dark:text-white sm:col-span-5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#525866] dark:text-[#98a0ae] sm:col-span-6">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet CTA */}
      <section className="border-t bg-white dark:bg-[#0e1013]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-white">
              Ready to organize your upcoming exams?
            </h2>
            <p className="mt-1 text-[14px] text-[#525866] dark:text-[#98a0ae]">
              Explore the interactive workspace or create your student account.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="secondary">Explore dashboard</Button>
            </Link>
            <Link to="/register">
              <Button>Get started</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer with quiet API health status */}
      <footer className="border-t bg-[#fafafa] dark:bg-[#0b0c0e]">
        <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-4 px-4 py-6 text-[12.5px] text-[#636b78] dark:text-[#8a92a0] sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <Logo compact />
            <span>Pora Shesh · University Study &amp; Syllabus Platform</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiStatus === "online"
                  ? "bg-[#15803d]"
                  : apiStatus === "offline"
                  ? "bg-[#b45309]"
                  : "bg-[#98a0ae]"
              }`}
            />
            <span>
              API{" "}
              {apiStatus === "online"
                ? "connected"
                : apiStatus === "offline"
                ? "offline"
                : "checking"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
