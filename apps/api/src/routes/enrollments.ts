// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { ApiError, asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const enrollmentsRouter = Router();

enrollmentsRouter.post(
  "/course/:courseId",
  requireAuth,
  requireRole(UserRole.student),
  asyncHandler(async (req, res) => {
    const course = await prisma.course.findUnique({
      where: { id: req.params.courseId },
      include: {
        schedules: true,
        modules: { include: { lessons: true } }
      }
    });
    if (!course || course.status !== "published") {
      throw new ApiError(404, "NOT_FOUND", "Course not found.");
    }

    const totalLessons = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
    const enrollment = await prisma.enrollment.create({
      data: {
        studentId: req.auth!.userId,
        courseId: req.params.courseId,
        scheduleId: req.body.scheduleId ?? null,
        progressPercent: 0,
        progress: {
          create: course.modules.flatMap((module) =>
            module.lessons.map((lesson) => ({
              lessonId: lesson.id
            }))
          )
        }
      }
    });

    await prisma.notification.create({
      data: {
        userId: req.auth!.userId,
        type: "course_enrolled",
        subject: `You're enrolled in ${course.title}!`,
        body: `Your learning plan is ready. Total lessons: ${totalLessons}.`,
        status: "sent",
        sentAt: new Date()
      }
    });

    return ok(res.status(201), enrollment);
  })
);

enrollmentsRouter.get(
  "/",
  requireAuth,
  requireRole(UserRole.student),
  asyncHandler(async (req, res) => {
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: req.auth!.userId },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnailUrl: true,
            durationHours: true,
            trainers: {
              include: {
                trainer: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        }
      }
    });
    return ok(
      res,
      enrollments.map((enrollment) => ({
        id: enrollment.id,
        progressPercent: enrollment.progressPercent,
        completedAt: enrollment.completedAt,
        enrolledAt: enrollment.enrolledAt,
        course: {
          id: enrollment.course.id,
          title: enrollment.course.title,
          thumbnailUrl: enrollment.course.thumbnailUrl,
          trainerNames: enrollment.course.trainers.map((item) => item.trainer.name),
          durationHours: enrollment.course.durationHours
        }
      }))
    );
  })
);

enrollmentsRouter.get(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: req.params.id },
      include: {
        student: {
          select: {
            id: true
          }
        },
        course: {
          include: {
            modules: {
              select: {
                id: true,
                title: true,
                orderIndex: true,
                lessons: {
                  select: {
                    id: true,
                    title: true,
                    orderIndex: true,
                    contents: {
                      select: {
                        id: true,
                        contentType: true,
                        title: true,
                        contentUrl: true,
                        contentData: true,
                        durationSeconds: true,
                        orderIndex: true
                      },
                      orderBy: { orderIndex: "asc" }
                    }
                  },
                  orderBy: { orderIndex: "asc" }
                }
              },
              orderBy: { orderIndex: "asc" }
            }
          }
        },
        progress: {
          select: {
            id: true,
            lessonId: true,
            completed: true
          }
        }
      }
    });
    if (!enrollment) {
      throw new ApiError(404, "NOT_FOUND", "Enrollment not found.");
    }
    if (req.auth!.role === UserRole.student && enrollment.student.id !== req.auth!.userId) {
      throw new ApiError(403, "FORBIDDEN", "You cannot access this enrollment.");
    }
    return ok(res, enrollment);
  })
);

enrollmentsRouter.post(
  "/:id/lessons/:lessonId/complete",
  requireAuth,
  requireRole(UserRole.student),
  asyncHandler(async (req, res) => {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: req.params.id },
      include: {
        course: {
          include: {
            modules: { include: { lessons: true } }
          }
        }
      }
    });
    if (!enrollment || enrollment.studentId !== req.auth!.userId) {
      throw new ApiError(404, "NOT_FOUND", "Enrollment not found.");
    }

    await prisma.lessonProgress.upsert({
      where: {
        enrollmentId_lessonId: {
          enrollmentId: req.params.id,
          lessonId: req.params.lessonId
        }
      },
      create: {
        enrollmentId: req.params.id,
        lessonId: req.params.lessonId,
        completed: true,
        completedAt: new Date()
      },
      update: {
        completed: true,
        completedAt: new Date()
      }
    });

    const progress = await prisma.lessonProgress.findMany({
      where: { enrollmentId: req.params.id }
    });
    const total = progress.length || 1;
    const completed = progress.filter((item) => item.completed).length;
    const percent = Number(((completed / total) * 100).toFixed(2));

    await prisma.enrollment.update({
      where: { id: req.params.id },
      data: {
        progressPercent: percent,
        lastAccessedLessonId: req.params.lessonId,
        completedAt: percent === 100 ? new Date() : null
      }
    });

    return ok(res, { progressPercent: percent });
  })
);

enrollmentsRouter.get(
  "/:id/progress",
  requireAuth,
  asyncHandler(async (req, res) => {
    const progress = await prisma.lessonProgress.findMany({
      where: { enrollmentId: req.params.id },
      include: {
        lesson: true
      }
    });
    return ok(res, progress);
  })
);
