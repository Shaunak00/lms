// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { scheduleSchema } from "../data/schemas.js";
import { asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const schedulesRouter = Router();

schedulesRouter.get(
  "/",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (_req, res) => {
    const schedules = await prisma.courseSchedule.findMany({
      include: {
        course: {
          select: {
            title: true,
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
        },
        _count: {
          select: {
            enrollments: true
          }
        }
      },
      orderBy: { startDate: "asc" }
    });
    return ok(
      res,
      schedules.map((schedule) => ({
        ...schedule,
        sessionDays: JSON.parse(schedule.sessionDays || "[]"),
        enrolledCount: schedule._count.enrollments,
        trainerNames: schedule.course.trainers.map((item) => item.trainer.name)
      }))
    );
  })
);

schedulesRouter.get(
  "/:id",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (req, res) => {
    const schedule = await prisma.courseSchedule.findUnique({
      where: { id: req.params.id },
      include: {
        course: {
          include: {
            trainers: { include: { trainer: true } }
          }
        },
        enrollments: { include: { student: true } }
      }
    });
    return ok(res, schedule);
  })
);

schedulesRouter.post(
  "/",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = scheduleSchema.parse(req.body);
    const schedule = await prisma.courseSchedule.create({
      data: {
        courseId: input.courseId,
        startDate: new Date(input.startDate),
        endDate: new Date(input.endDate),
        sessionDays: JSON.stringify(input.sessionDays),
        sessionTime: input.sessionTime,
        maxEnrollment: input.maxEnrollment ?? null,
        createdBy: req.auth!.userId
      }
    });
    return ok(res.status(201), schedule);
  })
);

schedulesRouter.patch(
  "/:id",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = scheduleSchema.partial().parse(req.body);
    const schedule = await prisma.courseSchedule.update({
      where: { id: req.params.id },
      data: {
        courseId: input.courseId,
        startDate: input.startDate ? new Date(input.startDate) : undefined,
        endDate: input.endDate ? new Date(input.endDate) : undefined,
        sessionDays: input.sessionDays ? JSON.stringify(input.sessionDays) : undefined,
        sessionTime: input.sessionTime,
        maxEnrollment: input.maxEnrollment
      }
    });
    return ok(res, schedule);
  })
);

schedulesRouter.post(
  "/:id/cancel",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (req, res) => {
    const schedule = await prisma.courseSchedule.update({
      where: { id: req.params.id },
      data: { status: "cancelled" }
    });
    return ok(res, schedule);
  })
);

schedulesRouter.get(
  "/:id/enrollments",
  requireAuth,
  requireRole(UserRole.coordinator, UserRole.admin),
  asyncHandler(async (req, res) => {
    const enrollments = await prisma.enrollment.findMany({
      where: { scheduleId: req.params.id },
      include: { student: true, course: true }
    });
    return ok(res, enrollments);
  })
);
