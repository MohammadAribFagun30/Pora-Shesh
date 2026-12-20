import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../../components/ui/Logo";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-white dark:bg-[#0b0c0e] lg:grid-cols-12">
      {/* Form column */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:col-span-6 lg:px-14">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Link
            to="/dashboard"
            className="text-[12.5px] font-medium text-[#636b78] hover:text-[#111318] dark:text-[#8a92a0] dark:hover:text-white"
          >
            Preview workspace →
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[380px] py-12">
          <h1 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
            {title}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#525866] dark:text-[#98a0ae]">
            {subtitle}
          </p>
          <div className="mt-7">{children}</div>
          <div className="mt-6 text-center text-[13px] text-[#636b78] dark:text-[#8a92a0]">
            {footer}
          </div>
        </div>

        <p className="text-[11.5px] text-[#8a92a0]">
          © {new Date().getFullYear()} Pora Shesh. Private student study workspace.
        </p>
      </div>

      {/* Calm editorial side panel */}
      <div className="hidden flex-col justify-between border-l bg-[#f6f7f9] p-12 dark:bg-[#0f1115] lg:col-span-6 lg:flex">
        <div className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#7a8290]">
          CSE · 4th Semester
        </div>

        <div className="max-w-md space-y-6">
          <blockquote className="font-serif text-[26px] leading-[1.35] text-[#111318] dark:text-[#eceef2]">
            &ldquo;Having every chapter, lecture slide, and daily revision task in
            one place turned finals week from guesswork into a routine.&rdquo;
          </blockquote>
          <div className="text-[13px] text-[#525866] dark:text-[#8a92a0]">
            Built around real university syllabuses — DBMS, Computer Networks,
            Theory of Computation, and Software Engineering.
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t pt-6">
          {[
            { value: "4", label: "Core subjects" },
            { value: "32", label: "Tracked topics" },
            { value: "100%", label: "Private notes" },
          ].map((item) => (
            <div key={item.label}>
              <div className="tabular-nums text-[20px] font-semibold text-[#111318] dark:text-white">
                {item.value}
              </div>
              <div className="text-[12px] text-[#636b78] dark:text-[#8a92a0]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
