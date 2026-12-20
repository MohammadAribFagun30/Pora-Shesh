import { Router, type Request, type Response } from "express";
import httpStatus from "http-status";
import config from "../config";
import sendResponse from "../utils/sendResponse";
import { exampleRoutes } from "../modules/example/example.route";

const router = Router();

router.get("/health", (_req: Request, res: Response) => {
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Pora Shesh API is healthy",
    data: {
      service: "pora-shesh-api",
      environment: config.node_env,
      timestamp: new Date().toISOString(),
    },
  });
});

// Preserved boilerplate example route
router.use("/example", exampleRoutes);

// Feature modules will be mounted here phase by phase:
// Phase 3: router.use("/auth", authRoutes);
// Phase 4: router.use("/users", userRoutes);
// Phase 4: router.use("/departments", departmentRoutes);
// Phase 4: router.use("/semesters", semesterRoutes);
// Phase 5: router.use("/subjects", subjectRoutes);
// Phase 5: router.use("/syllabus", syllabusRoutes);
// Phase 6: router.use("/topic-progress", topicProgressRoutes);
// Phase 7: router.use("/exams", examRoutes);
// Phase 7: router.use("/study-plans", studyPlanRoutes);
// Phase 8: router.use("/study-materials", studyMaterialRoutes);
// Phase 9: router.use("/ai-assistant", aiAssistantRoutes);

export const apiRoutes = router;
