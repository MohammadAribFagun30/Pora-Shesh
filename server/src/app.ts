import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import config from "./app/config";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import { routeHandler } from "./app/middleware/routerHandler";
import { exampleRoutes } from "./app/modules/example/example.route";
import { apiRoutes } from "./app/routes";

const app: Application = express();

const allowedOrigins = config.client_url
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Pora Shesh API Server is running",
    version: "1.0.0",
    apiBase: "/api/v1",
  });
});

// Preserved boilerplate route
app.use("/api/example", exampleRoutes);

// Versioned application routes
app.use("/api/v1", apiRoutes);

// 404 handler must run before global error handler
app.use(routeHandler);
app.use(globalErrorHandler);

export default app;
