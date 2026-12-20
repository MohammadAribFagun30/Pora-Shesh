import { IIUC_CSE_SUBJECTS, SEMESTER_BATCH_MAP } from "./iiucCseCatalog";

export { SEMESTER_BATCH_MAP };

export type ExamTerm = "MID" | "FINAL";

export interface TopicItem {
  id: string;
  title: string;
  completed: boolean;
  estimatedMinutes: number;
  examTerm?: ExamTerm;
}

export interface ChapterItem {
  id: string;
  number: number;
  title: string;
  topics: TopicItem[];
}

export interface SubjectItem {
  id: string;
  semester: string;
  batch: string;
  code: string;
  name: string;
  shortName: string;
  credits: number;
  contactHours: number;
  courseType: "Theory" | "Lab" | "Project";
  instructor: string;
  accentHex: string;
  chapters: ChapterItem[];
}

export interface StudyMaterialItem {
  id: string;
  subjectId: string;
  semester: string;
  examTerm?: ExamTerm | "BOTH";
  title: string;
  fileName: string;
  description: string;
  sizeLabel: string;
  pages: number;
  uploadedAt: string;
  indexedForRag: boolean;
}

export interface PlannerTaskItem {
  id: string;
  subjectId: string;
  topicId: string;
  title: string;
  dayOffset: number; // 0 = today, 1 = tomorrow, etc.
  durationMinutes: number;
  priority: "High" | "Medium" | "Normal";
  completed: boolean;
}

export interface StudentProfile {
  fullName: string;
  email: string;
  department: string;
  academicYear: string;
  semester: string;
  examTerm: ExamTerm;
  midExamDate: string; // YYYY-MM-DD
  finalExamDate: string; // YYYY-MM-DD
  examDate: string; // Active exam date (mirrors mid/final)
  dailyHours: number;
}

export const SEMESTERS = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester",
] as const;

export function semesterToAcademicYear(semester: string): string {
  switch (semester) {
    case "1st Semester":
    case "2nd Semester":
      return "1st Year";
    case "3rd Semester":
    case "4th Semester":
      return "2nd Year";
    case "5th Semester":
    case "6th Semester":
      return "3rd Year";
    default:
      return "4th Year";
  }
}

export const INITIAL_PROFILE: StudentProfile = {
  fullName: "Rafiq Hasan",
  email: "rafiq.hasan@ugrad.iiuc.ac.bd",
  department: "Computer Science and Engineering",
  academicYear: "2nd Year",
  semester: "4th Semester",
  examTerm: "MID",
  midExamDate: "2027-01-18",
  finalExamDate: "2027-03-22",
  examDate: "2027-01-18",
  dailyHours: 4,
};

export const DEPARTMENTS = [
  "Computer Science and Engineering",
  "Electrical and Electronic Engineering",
  "Electronic and Telecommunication Engineering",
  "Computer and Communication Engineering",
  "Civil Engineering",
];

/**
 * Automatically ensures every topic across all courses is cleanly tagged as MID or FINAL.
 * First half of each course's topics => MID syllabus, second half => FINAL syllabus.
 */
function assignMidFinalTerms(subjects: SubjectItem[]): SubjectItem[] {
  return subjects.map((subject) => {
    const totalTopics = subject.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
    const midCount = Math.max(1, Math.ceil(totalTopics / 2));
    let runningIndex = 0;

    return {
      ...subject,
      chapters: subject.chapters.map((chapter) => ({
        ...chapter,
        topics: chapter.topics.map((topic) => {
          const term: ExamTerm =
            topic.examTerm ?? (runningIndex < midCount ? "MID" : "FINAL");
          runningIndex += 1;
          return { ...topic, examTerm: term };
        }),
      })),
    };
  });
}

export const INITIAL_SUBJECTS: SubjectItem[] = assignMidFinalTerms(IIUC_CSE_SUBJECTS);

export function filterSubjectsByExamTerm(
  subjects: SubjectItem[],
  examTerm: ExamTerm
): SubjectItem[] {
  return subjects.map((subject) => ({
    ...subject,
    chapters: subject.chapters
      .map((chapter) => ({
        ...chapter,
        topics: chapter.topics.filter((t) => (t.examTerm ?? "MID") === examTerm),
      }))
      .filter((chapter) => chapter.topics.length > 0),
  }));
}

export function getExamTermLabel(term: ExamTerm): string {
  return term === "MID" ? "Mid Exam" : "Final Exam";
}

export const INITIAL_MATERIALS: StudyMaterialItem[] = [
  {
    id: "mat-1",
    subjectId: "s4-cse-2423",
    semester: "4th Semester",
    examTerm: "MID",
    title: "Normalization & Functional Dependency Notes",
    fileName: "CSE2423_Normalization_Notes.pdf",
    description: "Lecture slides covering Armstrong axioms, closure computation, 3NF, and BCNF worked examples.",
    sizeLabel: "2.4 MB",
    pages: 38,
    uploadedAt: "Dec 12, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-2",
    subjectId: "s4-cse-2423",
    semester: "4th Semester",
    examTerm: "BOTH",
    title: "DBMS Previous Year Questions",
    fileName: "CSE2423_PYQ.pdf",
    description: "Compiled IIUC semester final questions with marking distribution.",
    sizeLabel: "1.8 MB",
    pages: 22,
    uploadedAt: "Dec 14, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-3",
    subjectId: "s4-cse-2427",
    semester: "4th Semester",
    examTerm: "FINAL",
    title: "CFG & Pushdown Automata Handbook",
    fileName: "CSE2427_CFG_PDA.pdf",
    description: "Step-by-step grammar conversion examples and PDA state transition diagrams.",
    sizeLabel: "3.1 MB",
    pages: 44,
    uploadedAt: "Dec 15, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-4",
    subjectId: "s4-cse-2421",
    semester: "4th Semester",
    examTerm: "FINAL",
    title: "Dynamic Programming & Graph Algorithms",
    fileName: "CSE2421_DP_Graphs.pdf",
    description: "Worked LCS, 0/1 Knapsack, Dijkstra, and MST lecture handouts.",
    sizeLabel: "1.9 MB",
    pages: 32,
    uploadedAt: "Dec 16, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-5",
    subjectId: "s6-cse-3635",
    semester: "6th Semester",
    examTerm: "MID",
    title: "A* Search & Adversarial Pruning Slides",
    fileName: "CSE3635_Heuristic_Search.pdf",
    description: "Worked search trees for BFS, A*, Minimax, and Alpha-Beta pruning.",
    sizeLabel: "2.1 MB",
    pages: 34,
    uploadedAt: "Dec 15, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-6",
    subjectId: "s6-cse-3631",
    semester: "6th Semester",
    examTerm: "FINAL",
    title: "CPU Scheduling & Banker's Algorithm Guide",
    fileName: "CSE3631_OS_Scheduling.pdf",
    description: "Gantt chart problem sets and semaphore synchronization patterns.",
    sizeLabel: "1.7 MB",
    pages: 26,
    uploadedAt: "Dec 11, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-7",
    subjectId: "s5-cse-3527",
    semester: "5th Semester",
    title: "FIRST/FOLLOW & LL(1) Parsing Tables",
    fileName: "CSE3527_Compiler_LL1.pdf",
    description: "Grammar transformation guide with step-by-step LL(1) and SLR examples.",
    sizeLabel: "1.9 MB",
    pages: 31,
    uploadedAt: "Dec 16, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-8",
    subjectId: "s7-cse-3633",
    semester: "7th Semester",
    title: "Transport Layer & TCP Congestion Control",
    fileName: "CSE3633_TCP_Notes.pdf",
    description: "Annotated lecture deck comparing TCP Reno, Tahoe, and UDP framing.",
    sizeLabel: "1.5 MB",
    pages: 29,
    uploadedAt: "Dec 16, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-9",
    subjectId: "s7-cse-4877",
    semester: "7th Semester",
    title: "Supervised Learning & SVM Lecture Notes",
    fileName: "CSE4877_ML_SVM.pdf",
    description: "Loss derivations, regularization, and kernel trick overview.",
    sizeLabel: "2.8 MB",
    pages: 41,
    uploadedAt: "Dec 13, 2026",
    indexedForRag: true,
  },
  {
    id: "mat-10",
    subjectId: "s3-cse-2321",
    semester: "3rd Semester",
    title: "AVL Trees & Hashing Summary",
    fileName: "CSE2321_Trees_Hashing.pdf",
    description: "Rotation cases and collision resolution analysis.",
    sizeLabel: "1.4 MB",
    pages: 24,
    uploadedAt: "Dec 10, 2026",
    indexedForRag: true,
  },
];

export function computeSubjectProgress(subject: SubjectItem) {
  let total = 0;
  let completed = 0;
  for (const ch of subject.chapters) {
    for (const t of ch.topics) {
      total += 1;
      if (t.completed) completed += 1;
    }
  }
  const remaining = total - completed;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, remaining, percent };
}

export function buildPlanTasksForSubjects(
  subjects: SubjectItem[],
  dailyHours: number
): PlannerTaskItem[] {
  const maxMinutesPerDay = Math.max(60, dailyHours * 60);
  const pending: Array<{
    subjectId: string;
    topicId: string;
    title: string;
    durationMinutes: number;
    subjectPercent: number;
    isTheory: boolean;
  }> = [];

  for (const s of subjects) {
    const progress = computeSubjectProgress(s).percent;
    for (const chapter of s.chapters) {
      for (const topic of chapter.topics) {
        if (!topic.completed) {
          pending.push({
            subjectId: s.id,
            topicId: topic.id,
            title: topic.title,
            durationMinutes: topic.estimatedMinutes,
            subjectPercent: progress,
            isTheory: s.courseType === "Theory",
          });
        }
      }
    }
  }

  // Prioritize Theory courses slightly higher, then lowest-progress courses
  pending.sort((a, b) => {
    if (a.subjectPercent !== b.subjectPercent) return a.subjectPercent - b.subjectPercent;
    if (a.isTheory !== b.isTheory) return a.isTheory ? -1 : 1;
    return 0;
  });

  const tasks: PlannerTaskItem[] = [];
  let dayOffset = 0;
  let usedMinutes = 0;

  pending.forEach((item, idx) => {
    if (usedMinutes + item.durationMinutes > maxMinutesPerDay && usedMinutes > 0) {
      dayOffset += 1;
      usedMinutes = 0;
    }
    if (dayOffset > 6) return;
    usedMinutes += item.durationMinutes;
    tasks.push({
      id: `plan-${item.subjectId}-${idx}-${item.topicId}`,
      subjectId: item.subjectId,
      topicId: item.topicId,
      title: item.title,
      dayOffset,
      durationMinutes: item.durationMinutes,
      priority:
        item.subjectPercent < 30
          ? "High"
          : item.subjectPercent < 55
          ? "Medium"
          : "Normal",
      completed: false,
    });
  });

  return tasks;
}
