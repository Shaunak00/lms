import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./lib/env.js";
import { errorMiddleware, ok } from "./lib/http.js";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { cmsRouter } from "./routes/cms.js";
import { coursesRouter } from "./routes/courses.js";
import { enrollmentsRouter } from "./routes/enrollments.js";
import { mediaRouter } from "./routes/media.js";
import { notificationsRouter } from "./routes/notifications.js";
import { schedulesRouter } from "./routes/schedules.js";
import { usersRouter } from "./routes/users.js";

export const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientUrls.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true
  })
);
app.use(helmet());
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/health", (_req, res) => ok(res, { status: "ok" }));
app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/courses", coursesRouter);
app.use("/enrollments", enrollmentsRouter);
app.use("/schedules", schedulesRouter);
app.use("/media", mediaRouter);
app.use("/notifications", notificationsRouter);
app.use("/cms", cmsRouter);
app.use("/admin", adminRouter);

app.use(errorMiddleware);
