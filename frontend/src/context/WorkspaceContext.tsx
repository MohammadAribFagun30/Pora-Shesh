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
  filterSubjectsByExamTerm,
  semesterToAcademicYear,
  type ExamTerm,
  type PlannerTaskItem,
  type StudentProfile,
  type StudyMaterialItem,
  type SubjectItem,
} from "../data/mockWorkspace";

const STORAGE_KEY = "pora_shesh_workspace_v4_mid_final";

interface PersistedWorkspace {
  profile: StudentProfile;
  allSubjects: SubjectItem[];
  allMaterials: StudyMaterialItem[];
  tasksByKey: Record<string, PlannerTaskItem[]>;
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
  setExamTerm: (term: ExamTerm) => void;
  allSubjects: SubjectItem[];
  subjects: SubjectItem[];
  materials: StudyMaterialItem[];
  tasks: PlannerTaskItem[];
  stats: WorkspaceStats;
  getSubjectsForSemester: (semester: string, term?: ExamTerm) => SubjectItem[];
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

function makePlanKey(semester: string, term: ExamTerm) {
  return `${semester}::${term}`;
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
          tasksByKey: parsed.tasksByKey || {},
        };
      }
    }
  } catch {
    // Fall back to fresh defaults if storage is unavailable or corrupted
  }

  const initialSemSubjects = filterSubjectsByExamTerm(
    INITIAL_SUBJECTS.filter((s) => s.semester === INITIAL_PROFILE.semester),
    INITIAL_PROFILE.examTerm
  );
  return {
    profile: INITIAL_PROFILE,
    allSubjects: INITIAL_SUBJECTS,
    allMaterials: INITIAL_MATERIALS,
    tasksByKey: {
      [makePlanKey(INITIAL_PROFILE.semester, INITIAL_PROFILE.examTerm)]:
        buildPlanTasksForSubjects(initialSemSubjects, INITIAL_PROFILE.dailyHours),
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
  const [tasksByKey, setTasksByKey] = useState<Record<string, PlannerTaskItem[]>>(
    initial.tasksByKey
  );

  useEffect(() => {
    try {
      const payload: PersistedWorkspace = {
        profile,
        allSubjects,
        allMaterials,
        tasksByKey,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, allSubjects, allMaterials, tasksByKey]);

  const semesterSubjectsRaw = useMemo(
    () => allSubjects.filter((s) => s.semester === profile.semester),
    [allSubjects, profile.semester]
  );

  // Scoped strictly to active semester AND active exam term (MID or FINAL)
  const subjects = useMemo(
    () => filterSubjectsByExamTerm(semesterSubjectsRaw, profile.examTerm),
    [semesterSubjectsRaw, profile.examTerm]
  );

  const materials = useMemo(
    () =>
      allMaterials.filter(
        (m) =>
          m.semester === profile.semester &&
          (!m.examTerm || m.examTerm === "BOTH" || m.examTerm === profile.examTerm)
      ),
    [allMaterials, profile.semester, profile.examTerm]
  );

  const activePlanKey = makePlanKey(profile.semester, profile.examTerm);

  const tasks = useMemo(() => {
    const existing = tasksByKey[activePlanKey];
    if (existing) return existing;
    return buildPlanTasksForSubjects(subjects, profile.dailyHours);
  }, [tasksByKey, activePlanKey, profile.dailyHours, subjects]);

  const getSubjectsForSemester = (semester: string, term?: ExamTerm) => {
    const list = allSubjects.filter((s) => s.semester === semester);
    return term ? filterSubjectsByExamTerm(list, term) : list;
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    const nextSemester = patch.semester ?? profile.semester;
    const nextTerm = patch.examTerm ?? profile.examTerm;
    const nextMidDate = patch.midExamDate ?? profile.midExamDate;
    const nextFinalDate = patch.finalExamDate ?? profile.finalExamDate;
    const nextActiveExamDate =
      nextTerm === "MID" ? nextMidDate : nextFinalDate;
    const nextHours = patch.dailyHours ?? profile.dailyHours;

    const semesterChanged = nextSemester !== profile.semester;
    const termChanged = nextTerm !== profile.examTerm;
    const hoursChanged = nextHours !== profile.dailyHours;

    const nextYear = semesterChanged
      ? semesterToAcademicYear(nextSemester)
      : patch.academicYear ?? profile.academicYear;

    setProfile((prev) => ({
      ...prev,
      ...patch,
      semester: nextSemester,
      academicYear: nextYear,
      examTerm: nextTerm,
      midExamDate: nextMidDate,
      finalExamDate: nextFinalDate,
      examDate: patch.examDate && !termChanged ? patch.examDate : nextActiveExamDate,
      dailyHours: nextHours,
    }));

    const key = makePlanKey(nextSemester, nextTerm);
    if (semesterChanged || termChanged || hoursChanged) {
      const targetSubjects = filterSubjectsByExamTerm(
        allSubjects.filter((s) => s.semester === nextSemester),
        nextTerm
      );
      setTasksByKey((prev) => {
        if (hoursChanged && !semesterChanged && !termChanged) {
          return {
            ...prev,
            [key]: buildPlanTasksForSubjects(targetSubjects, nextHours),
          };
        }
        if (prev[key]) return prev;
        return {
          ...prev,
          [key]: buildPlanTasksForSubjects(targetSubjects, nextHours),
        };
      });
    }
  };

  const setExamTerm = (term: ExamTerm) => {
    if (term === profile.examTerm) return;
    updateProfile({ examTerm: term });
  };

  const toggleTopic = (subjectId: string, topicId: string) => {
    const targetSubject = allSubjects.find((s) => s.id === subjectId);
    const targetSemester = targetSubject?.semester || profile.semester;
    let nextCompleted = false;
    let topicTerm: ExamTerm = profile.examTerm;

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
              topicTerm = t.examTerm ?? profile.examTerm;
              return { ...t, completed: nextCompleted };
            }),
          })),
        };
      })
    );

    const key = makePlanKey(targetSemester, topicTerm);
    setTasksByKey((prev) => {
      const scopedSubjects = filterSubjectsByExamTerm(
        allSubjects.filter((s) => s.semester === targetSemester),
        topicTerm
      );
      const currentList =
        prev[key] || buildPlanTasksForSubjects(scopedSubjects, profile.dailyHours);
      return {
        ...prev,
        [key]: currentList.map((task) =>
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
    setTasksByKey((prev) => ({
      ...prev,
      [activePlanKey]: regenerated,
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
      examTerm: input.examTerm ?? profile.examTerm,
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
    const activeDate =
      profile.examTerm === "MID" ? profile.midExamDate : profile.finalExamDate;
    const exam = new Date(activeDate);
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
  }, [subjects, profile.examTerm, profile.midExamDate, profile.finalExamDate]);

  return (
    <WorkspaceContext.Provider
      value={{
        profile,
        updateProfile,
        setExamTerm,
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
