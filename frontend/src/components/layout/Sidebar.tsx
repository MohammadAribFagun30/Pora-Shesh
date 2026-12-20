import { NavLink, Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  FileText,
  LayoutGrid,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";
import { Logo } from "../ui/Logo";
import { cn } from "../../lib/utils";
import { useWorkspace } from "../../context/WorkspaceContext";
import { getExamTermLabel } from "../../data/mockWorkspace";

const navGroups = [
  {
    label: "Overview",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
      { to: "/planner", label: "Study Planner", icon: CalendarDays },
    ],
  },
  {
    label: "Academics",
    items: [
      { to: "/subjects", label: "Subjects", icon: BookOpen },
      { to: "/syllabus", label: "Syllabus Tracker", icon: CheckSquare },
      { to: "/library", label: "PDF Library", icon: FileText },
      { to: "/assistant", label: "Study Assistant", icon: MessageSquare },
    ],
  },
  {
    label: "Account",
    items: [{ to: "/settings", label: "Settings", icon: Settings }],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { profile, stats } = useWorkspace();
  const initials = profile.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r bg-[#f7f7f8] transition-transform duration-200 dark:bg-[#0e1013] lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b px-4">
          <NavLink to="/" onClick={onClose}>
            <Logo />
          </NavLink>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-[#636b78] hover:bg-[#e8eaef] dark:hover:bg-[#1c1f26] lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-6">
            {navGroups.map((group) => (
              <div key={group.label}>
                <div className="mb-1.5 px-2.5 text-[11px] font-medium tracking-[0.02em] text-[#7a8290] dark:text-[#666e7d]">
                  {group.label}
                </div>
                <nav className="space-y-0.5">
                  {group.items.map(({ to, label, icon: Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          "group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium transition-colors",
                          isActive
                            ? "bg-white text-[#111318] shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-[#e3e6eb] dark:bg-[#181b21] dark:text-white dark:ring-[#262a33]"
                            : "text-[#525866] hover:bg-[#eceef2] hover:text-[#111318] dark:text-[#9299a7] dark:hover:bg-[#16191f] dark:hover:text-[#eceef2]"
                        )
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-80" />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t p-3 space-y-2.5">
          <div className="rounded-lg border bg-white px-3 py-2.5 dark:bg-[#13161b]">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-medium text-[#434956] dark:text-[#aeb5c2]">
                {getExamTermLabel(profile.examTerm)} progress
              </span>
              <span className="tabular-nums font-semibold text-[#111318] dark:text-white">
                {stats.overallProgress}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eceef2] dark:bg-[#22262f]">
              <div
                className="h-full rounded-full bg-[#2f54eb] transition-all duration-300 dark:bg-[#5c7cfa]"
                style={{ width: `${stats.overallProgress}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#7a8290] tabular-nums">
              <span>
                {stats.completedTopics}/{stats.totalTopics} topics
              </span>
              <span>{stats.daysUntilExam}d left</span>
            </div>
          </div>

          <Link
            to="/settings"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#eceef2] dark:hover:bg-[#171a20]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111318] text-[11px] font-semibold text-white dark:bg-[#e5e7eb] dark:text-[#111318]">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-[#111318] dark:text-[#eceef2]">
                {profile.fullName}
              </p>
              <p className="truncate text-[11px] text-[#636b78] dark:text-[#8a92a0]">
                {profile.semester} · {profile.examTerm === "MID" ? "Mid" : "Final"}
              </p>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
