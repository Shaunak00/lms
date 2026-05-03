// @ts-nocheck
import { CourseStatus, UserRole } from "@prisma/client";
import dayjs from "dayjs";
import { Router } from "express";
import { asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { serializeCourse } from "../lib/serializers.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole(UserRole.admin));

adminRouter.get(
  "/courses",
  asyncHandler(async (_req, res) => {
    const courses = await prisma.course.findMany({
      include: {
        trainers: {
          include: {
            trainer: {
              select: {
                id: true,
                name: true,
                bio: true,
                profilePictureUrl: true
              }
            }
          }
        },
        reviews: {
          select: {
            rating: true
          }
        },
        _count: {
          select: {
            enrollments: true,
            modules: true,
            reviews: true
          }
        }
      },
      orderBy: [{ updatedAt: "desc" }]
    });

    return ok(res, courses.map((course) => serializeCourse(course)));
  })
);

adminRouter.get(
  "/analytics/overview",
  asyncHandler(async (_req, res) => {
    const thirtyDaysAgo = dayjs().subtract(30, "day").toDate();
    const sevenDaysAgo = dayjs().subtract(7, "day").toDate();

    const [
      totalUsers,
      activeUsers,
      newRegistrationsThisWeek,
      totalCourses,
      publishedCourses,
      pendingReview,
      totalEnrollments,
      completions
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({
        where: {
          lastLoginAt: {
            gte: thirtyDaysAgo
          }
        }
      }),
      prisma.user.count({
        where: {
          createdAt: {
            gte: sevenDaysAgo
          }
        }
      }),
      prisma.course.count(),
      prisma.course.count({
        where: {
          status: CourseStatus.published
        }
      }),
      prisma.course.count({
        where: {
          status: CourseStatus.in_review
        }
      }),
      prisma.enrollment.count(),
      prisma.enrollment.count({
        where: {
          completedAt: {
            not: null
          }
        }
      })
    ]);

    return ok(res, {
      totalUsers,
      activeUsers,
      newRegistrationsThisWeek,
      totalCourses,
      publishedCourses,
      pendingReview,
      totalEnrollments,
      completions,
      completionRate: totalEnrollments ? Number(((completions / totalEnrollments) * 100).toFixed(1)) : 0
    });
  })
);

adminRouter.get(
  "/analytics/users",
  asyncHandler(async (_req, res) => {
    const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
    const series = Array.from({ length: 12 }).map((_, index) => {
      const month = dayjs().subtract(11 - index, "month");
      return {
        month: month.format("MMM"),
        count: users.filter((user) => dayjs(user.createdAt).format("YYYY-MM") === month.format("YYYY-MM")).length
      };
    });
    return ok(res, series);
  })
);

adminRouter.get(
  "/analytics/enrollments",
  asyncHandler(async (_req, res) => {
    const enrollments = await prisma.enrollment.findMany({ orderBy: { enrolledAt: "asc" } });
    const series = Array.from({ length: 12 }).map((_, index) => {
      const month = dayjs().subtract(11 - index, "month");
      return {
        month: month.format("MMM"),
        count: enrollments.filter(
          (item) => dayjs(item.enrolledAt).format("YYYY-MM") === month.format("YYYY-MM")
        ).length
      };
    });
    return ok(res, series);
  })
);

adminRouter.get(
  "/analytics/courses/top",
  asyncHandler(async (_req, res) => {
    const courses = await prisma.course.findMany({
      select: {
        id: true,
        title: true,
        _count: {
          select: {
            enrollments: true
          }
        }
      }
    });
    return ok(
      res,
      courses
        .map((course) => ({
          id: course.id,
          title: course.title,
          enrollments: course._count.enrollments
        }))
        .sort((a, b) => b.enrollments - a.enrollments)
        .slice(0, 5)
    );
  })
);
