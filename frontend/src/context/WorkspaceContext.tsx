import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_MATERIALS,
  INITIAL_PROFILE,
  INITIAL_SUBJECTS,
  buildPlanTasksForSubjects,
  computeSubjectProgress,
  semesterToAcademicYear,
  type PlannerTaskItem,
  type StudentProfile,
  type StudyMaterialItem,
  type SubjectItem,
} from "../data/mockWorkspace";

const STORAGE_KEY = "pora_shesh_workspace_v3_iiuc";

interface PersistedWorkspace {
  profile: StudentProfile;
  allSubjects: SubjectItem[];
  allMaterials: StudyMaterialItem[];
  tasksBySemester: Record<string, PlannerTaskItem[]>;
}

interface WorkspaceStats {
  totalSubjects: number;
  totalTopics: number;
  completedTopics: number;
  remainingTopics: number;
  overallProgress: number;
  daysUntilExam: number;
}

interface WorkspaceContextValue {
  profile: StudentProfile;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  allSubjects: SubjectItem[];
  subjects: SubjectItem[];
  materials: StudyMaterialItem[];
  tasks: PlannerTaskItem[];
  stats: WorkspaceStats;
  getSubjectsForSemester: (semester: string) => SubjectItem[];
  toggleTopic: (subjectId: string, topicId: string) => void;
  toggleTask: (taskId: string) => void;
  regeneratePlan: (dailyHours: number) => void;
  addMaterial: (
    material: Omit<StudyMaterialItem, "id" | "semester" | "uploadedAt" | "indexedForRag">
  ) => void;
  deleteMaterial: (materialId: string) => void;
  getSubjectProgress: (subject: SubjectItem) => {
    total: number;
    completed: number;
    remaining: number;
    percent: number;
  };
}

function buildInitialState(): PersistedWorkspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedWorkspace>;
      if (parsed.profile && Array.isArray(parsed.allSubjects) && parsed.allSubjects.length > 0) {
        return {
          profile: parsed.profile,
          allSubjects: parsed.allSubjects,
          allMaterials: Array.isArray(parsed.allMaterials)
            ? parsed.allMaterials
            : INITIAL_MATERIALS,
          tasksBySemester: parsed.tasksBySemester || {},
        };
      }
    }
  } catch {
    // Fall back to fresh defaults if storage is unavailable or corrupted
  }

  const initialSemSubjects = INITIAL_SUBJECTS.filter(
    (s) => s.semester === INITIAL_PROFILE.semester
  );
  return {
    profile: INITIAL_PROFILE,
    allSubjects: INITIAL_SUBJECTS,
    allMaterials: INITIAL_MATERIALS,
    tasksBySemester: {
      [INITIAL_PROFILE.semester]: buildPlanTasksForSubjects(
        initialSemSubjects,
        INITIAL_PROFILE.dailyHours
      ),
    },
  };
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [initial] = useState<PersistedWorkspace>(() => buildInitialState());
  const [profile, setProfile] = useState<StudentProfile>(initial.profile);
  const [allSubjects, setAllSubjects] = useState<SubjectItem[]>(initial.allSubjects);
  const [allMaterials, setAllMaterials] = useState<StudyMaterialItem[]>(
    initial.allMaterials
  );
  const [tasksBySemester, setTasksBySemester] = useState<
    Record<string, PlannerTaskItem[]>
  >(initial.tasksBySemester);

  useEffect(() => {
    try {
      const payload: PersistedWorkspace = {
        profile,
        allSubjects,
        allMaterials,
        tasksBySemester,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, allSubjects, allMaterials, tasksBySemester]);

  const subjects = useMemo(
    () => allSubjects.filter((s) => s.semester === profile.semester),
    [allSubjects, profile.semester]
  );

  const materials = useMemo(
    () => allMaterials.filter((m) => m.semester === profile.semester),
    [allMaterials, profile.semester]
  );

  const tasks = useMemo(() => {
    const existing = tasksBySemester[profile.semester];
    if (existing) return existing;
    return buildPlanTasksForSubjects(subjects, profile.dailyHours);
  }, [tasksBySemester, profile.semester, profile.dailyHours, subjects]);

  const getSubjectsForSemester = (semester: string) =>
    allSubjects.filter((s) => s.semester === semester);

  const updateProfile = (patch: Partial<StudentProfile>) => {
    const nextSemester = patch.semester ?? profile.semester;
    const nextHours = patch.dailyHours ?? profile.dailyHours;
    const semesterChanged = nextSemester !== profile.semester;
    const nextYear = semesterChanged
      ? semesterToAcademicYear(nextSemester)
      : patch.academicYear ?? profile.academicYear;

    setProfile((prev) => ({
      ...prev,
      ...patch,
      semester: nextSemester,
      academicYear: nextYear,
      dailyHours: nextHours,
    }));

    // Ensure the target semester immediately has a study plan built from its own topics
    if (semesterChanged || (patch.dailyHours && patch.dailyHours !== profile.dailyHours)) {
      const targetSubjects = allSubjects.filter((s) => s.semester === nextSemester);
      setTasksBySemester((prev) => {
        if (!semesterChanged && prev[nextSemester]) {
          return {
            ...prev,
            [nextSemester]: buildPlanTasksForSubjects(targetSubjects, nextHours),
          };
        }
        if (prev[nextSemester]) return prev;
        return {
          ...prev,
          [nextSemester]: buildPlanTasksForSubjects(targetSubjects, nextHours),
        };
      });
    }
  };

  const toggleTopic = (subjectId: string, topicId: string) => {
    const targetSubject = allSubjects.find((s) => s.id === subjectId);
    const targetSemester = targetSubject?.semester || profile.semester;
    let nextCompleted = false;

    setAllSubjects((prev) =>
      prev.map((subject) => {
        if (subject.id !== subjectId) return subject;
        return {
          ...subject,
          chapters: subject.chapters.map((ch) => ({
            ...ch,
            topics: ch.topics.map((t) => {
              if (t.id !== topicId) return t;
              nextCompleted = !t.completed;
              return { ...t, completed: nextCompleted };
            }),
          })),
        };
      })
    );

    setTasksBySemester((prev) => {
      const currentList =
        prev[targetSemester] ||
        buildPlanTasksForSubjects(
          allSubjects.filter((s) => s.semester === targetSemester),
          profile.dailyHours
        );
      return {
        ...prev,
        [targetSemester]: currentList.map((task) =>
          task.topicId === topicId ? { ...task, completed: nextCompleted } : task
        ),
      };
    });
  };

  const toggleTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    toggleTopic(target.subjectId, target.topicId);
  };

  const regeneratePlan = (dailyHours: number) => {
    const regenerated = buildPlanTasksForSubjects(subjects, dailyHours);
    setTasksBySemester((prev) => ({
      ...prev,
      [profile.semester]: regenerated,
    }));
    setProfile((prev) => ({ ...prev, dailyHours }));
  };

  const addMaterial = (
    input: Omit<StudyMaterialItem, "id" | "semester" | "uploadedAt" | "indexedForRag">
  ) => {
    const targetSubject = allSubjects.find((s) => s.id === input.subjectId);
    const newItem: StudyMaterialItem = {
      ...input,
      id: `mat-${Date.now()}`,
      semester: targetSubject?.semester || profile.semester,
      uploadedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      indexedForRag: true,
    };
    setAllMaterials((prev) => [newItem, ...prev]);
  };

  const deleteMaterial = (materialId: string) => {
    setAllMaterials((prev) => prev.filter((m) => m.id !== materialId));
  };

  const stats = useMemo<WorkspaceStats>(() => {
    let totalTopics = 0;
    let completedTopics = 0;
    for (const s of subjects) {
      const p = computeSubjectProgress(s);
      totalTopics += p.total;
      completedTopics += p.completed;
    }
    const remainingTopics = totalTopics - completedTopics;
    const overallProgress =
      totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const exam = new Date(profile.examDate);
    exam.setHours(0, 0, 0, 0);
    const diffMs = exam.getTime() - now.getTime();
    const daysUntilExam = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

    return {
      totalSubjects: subjects.length,
      totalTopics,
      completedTopics,
      remainingTopics,
      overallProgress,
      daysUntilExam,
    };
  }, [subjects, profile.examDate]);

  return (
    <WorkspaceContext.Provider
      value={{
        profile,
        updateProfile,
        allSubjects,
        subjects,
        materials,
        tasks,
        stats,
        getSubjectsForSemester,
        toggleTopic,
        toggleTask,
        regeneratePlan,
        addMaterial,
        deleteMaterial,
        getSubjectProgress: computeSubjectProgress,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return ctx;
}
