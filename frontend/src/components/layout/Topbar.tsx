import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, Calendar } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useWorkspace } from "../../context/WorkspaceContext";
import { ExamTermToggle } from "../ui/ExamTermToggle";
import { getExamTermLabel } from "../../data/mockWorkspace";

const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/subjects": "Subjects",
  "/syllabus": "Syllabus Tracker",
  "/planner": "Study Planner",
  "/library": "PDF Library",
  "/assistant": "Study Assistant",
  "/settings": "Settings",
  "/profile-setup": "Profile Setup",
};

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { profile, stats } = useWorkspace();
  const location = useLocation();

  const pageTitle = location.pathname.startsWith("/subjects/")
    ? "Subject Workspace"
    : routeTitles[location.pathname] || "Workspace";

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-white/85 px-4 backdrop-blur-md dark:bg-[#0b0c0e]/85 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="rounded-md p-1.5 text-[#525866] hover:bg-[#f1f3f6] dark:text-[#98a0ae] dark:hover:bg-[#1a1d24] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
        <div className="flex items-center gap-2 text-[13.5px] min-w-0">
          <span className="hidden text-[#8a92a0] sm:inline">
            {profile.semester}
          </span>
          <span className="hidden text-[#c8cdd6] dark:text-[#343946] sm:inline">
            /
          </span>
          <span className="truncate font-medium text-[#111318] dark:text-[#eceef2]">
            {pageTitle}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ExamTermToggle size="sm" />

        <Link
          to="/planner"
          className="hidden items-center gap-1.5 rounded-md border bg-[#fafafa] px-2.5 py-1 text-[12px] font-medium text-[#434956] transition-colors hover:bg-[#f1f3f6] dark:bg-[#121418] dark:text-[#aeb5c2] dark:hover:bg-[#191c22] md:inline-flex tabular-nums"
        >
          <Calendar className="h-3.5 w-3.5 text-[#636b78]" />
          <span>
            {stats.daysUntilExam}d to {getExamTermLabel(profile.examTerm).split(" ")[0]}
          </span>
        </Link>

        <button
          onClick={toggleTheme}
          className="flex h-8 w-8 items-center justify-center rounded-md border bg-white text-[#525866] transition-colors hover:bg-[#f6f7f9] hover:text-[#111318] dark:bg-[#121418] dark:text-[#98a0ae] dark:hover:bg-[#1a1d24] dark:hover:text-white cursor-pointer"
          aria-label="Toggle color theme"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        <Link
          to="/login"
          className="hidden rounded-md px-2.5 py-1.5 text-[12.5px] font-medium text-[#525866] hover:bg-[#f1f3f6] hover:text-[#111318] dark:text-[#98a0ae] dark:hover:bg-[#1a1d24] dark:hover:text-white sm:inline-flex"
        >
          Sign in
        </Link>
      </div>
    </header>
  );
}
