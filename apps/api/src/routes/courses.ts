// @ts-nocheck
import { CourseStatus, UserRole } from "@prisma/client";
import { Router } from "express";
import {
  courseSchema,
  lessonContentSchema,
  lessonSchema,
  moduleSchema,
  reviewSchema
} from "../data/schemas.js";
import { ApiError, asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { parseJsonString, serializeCourse } from "../lib/serializers.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const coursesRouter = Router();

async function attachReviewStats<T extends { id: string }>(items: T[]) {
  if (!items.length) {
    return new Map<string, { reviews: Array<{ rating: number }>; reviewCount: number }>();
  }

  const aggregates = await prisma.review.groupBy({
    by: ["courseId"],
    where: {
      courseId: {
        in: items.map((item) => item.id)
      }
    },
    _avg: {
      rating: true
    },
    _count: {
      _all: true
    }
  });

  return new Map(
    aggregates.map((aggregate) => [
      aggregate.courseId,
      {
        reviews: aggregate._count._all
          ? [{ rating: Number(aggregate._avg.rating ?? 0) }]
          : [],
        reviewCount: aggregate._count._all
      }
    ])
  );
}

async function canManageCourse(userId: string, role: UserRole, courseId: string) {
  if (role === UserRole.admin) return true;
  if (role !== UserRole.trainer) return false;
  const assignment = await prisma.courseTrainer.findFirst({
    where: { courseId, trainerId: userId }
  });
  return Boolean(assignment);
}

coursesRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const search = String(req.query.search ?? "");
    const category = req.query.category ? String(req.query.category) : undefined;
    const difficulty = req.query.difficulty ? String(req.query.difficulty) : undefined;
    const price = req.query.price ? String(req.query.price) : undefined;
    const featured = req.query.featured === "true";

    const courses = await prisma.course.findMany({
      where: {
        status: CourseStatus.published,
        isFeatured: featured || undefined,
        category: category as any,
        difficulty: difficulty as any,
        ...(price === "free" ? { price: 0 } : {}),
        ...(price === "paid" ? { price: { gt: 0 } } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search } },
                { description: { contains: search } }
              ]
            }
          : {})
      },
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
        _count: {
          select: {
            enrollments: true,
            modules: true
          }
        }
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }]
    });

    const reviewStats = await attachReviewStats(courses);

    return ok(
      res,
      courses.map((course) =>
        serializeCourse({
          ...course,
          reviews: reviewStats.get(course.id)?.reviews ?? [],
          _count: {
            ...course._count,
            reviews: reviewStats.get(course.id)?.reviewCount ?? 0
          }
        })
      )
    );
  })
);

coursesRouter.get(
  "/my",
  requireAuth,
  requireRole(UserRole.trainer),
  asyncHandler(async (req, res) => {
    const assignments = await prisma.courseTrainer.findMany({
      where: { trainerId: req.auth!.userId },
      include: {
        course: {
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
            _count: {
              select: {
                enrollments: true,
                modules: true
              }
            }
          }
        }
      }
    });
    const courses = assignments.map((item) => item.course);
    const reviewStats = await attachReviewStats(courses);

    return ok(
      res,
      courses.map((course) =>
        serializeCourse({
          ...course,
          reviews: reviewStats.get(course.id)?.reviews ?? [],
          _count: {
            ...course._count,
            reviews: reviewStats.get(course.id)?.reviewCount ?? 0
          }
        })
      )
    );
  })
);

coursesRouter.post(
  "/",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = courseSchema.parse(req.body);
    const trainerIds =
      req.auth!.role === UserRole.trainer ? [req.auth!.userId] : input.trainerIds ?? [];

    const course = await prisma.course.create({
      data: {
        title: input.title,
        description: input.description,
        category: input.category,
        difficulty: input.difficulty,
        durationHours: input.durationHours,
        price: input.price,
        thumbnailUrl: input.thumbnailUrl,
        trailerVideoUrl: input.trailerVideoUrl ?? null,
        tags: JSON.stringify(input.tags ?? []),
        status: CourseStatus.draft,
        createdBy: req.auth!.userId,
        trainers: {
          create: trainerIds.map((trainerId) => ({
            trainerId
          }))
        }
      },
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
        _count: {
          select: {
            enrollments: true,
            modules: true
          }
        }
      }
    });
    return ok(
      res.status(201),
      serializeCourse({
        ...course,
        reviews: [],
        _count: {
          ...course._count,
          reviews: 0
        }
      })
    );
  })
);

coursesRouter.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        trainers: { include: { trainer: true } },
        modules: {
          include: {
            lessons: {
              include: {
                contents: true
              },
              orderBy: { orderIndex: "asc" }
            }
          },
          orderBy: { orderIndex: "asc" }
        },
        reviews: {
          include: {
            student: {
              select: { name: true, profilePictureUrl: true }
            }
          },
          orderBy: { createdAt: "desc" }
        },
        enrollments: true,
        schedules: true
      }
    });

    if (!course || course.status !== CourseStatus.published) {
      throw new ApiError(404, "NOT_FOUND", "Course not found.");
    }

    return ok(res, {
      ...serializeCourse(course),
      modules: course.modules.map((module) => ({
        id: module.id,
        title: module.title,
        orderIndex: module.orderIndex,
        lessons: module.lessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          orderIndex: lesson.orderIndex,
          isPreview: lesson.isPreview,
          contents: lesson.contents.map((content) => ({
            id: content.id,
            contentType: content.contentType,
            title: content.title,
            contentUrl: content.contentUrl,
            contentData: parseJsonString(content.contentData, null),
            durationSeconds: content.durationSeconds
          }))
        }))
      })),
      reviews: course.reviews.map((review) => ({
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
        studentName: review.student.name,
        studentAvatarUrl: review.student.profilePictureUrl
      })),
      schedules: course.schedules
    });
  })
);

coursesRouter.patch(
  "/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    if (!(await canManageCourse(req.auth!.userId, req.auth!.role, req.params.id))) {
      throw new ApiError(403, "FORBIDDEN", "You cannot edit this course.");
    }

    const input = courseSchema.partial().parse(req.body);
    const existing = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      throw new ApiError(404, "NOT_FOUND", "Course not found.");
    }

    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: {
        ...input,
        tags: input.tags ? JSON.stringify(input.tags) : undefined,
        status: existing.status === CourseStatus.published ? CourseStatus.in_review : existing.status
      },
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
        _count: {
          select: {
            enrollments: true,
            modules: true
          }
        }
      }
    });
    const reviewStats = await attachReviewStats([course]);
    return ok(
      res,
      serializeCourse({
        ...course,
        reviews: reviewStats.get(course.id)?.reviews ?? [],
        _count: {
          ...course._count,
          reviews: reviewStats.get(course.id)?.reviewCount ?? 0
        }
      })
    );
  })
);

coursesRouter.delete(
  "/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    if (!(await canManageCourse(req.auth!.userId, req.auth!.role, req.params.id))) {
      throw new ApiError(403, "FORBIDDEN", "You cannot delete this course.");
    }
    await prisma.course.update({
      where: { id: req.params.id },
      data: { status: CourseStatus.archived }
    });
    return ok(res, { archived: true });
  })
);

coursesRouter.post(
  "/:id/submit",
  requireAuth,
  requireRole(UserRole.trainer),
  asyncHandler(async (req, res) => {
    if (!(await canManageCourse(req.auth!.userId, req.auth!.role, req.params.id))) {
      throw new ApiError(403, "FORBIDDEN", "You cannot submit this course.");
    }
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: { status: CourseStatus.in_review }
    });
    return ok(res, course);
  })
);

coursesRouter.post(
  "/:id/approve",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: { status: CourseStatus.published, rejectionFeedback: null }
    });
    return ok(res, course);
  })
);

coursesRouter.post(
  "/:id/reject",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const feedback = String(req.body.feedback ?? "Needs revisions.");
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: {
        status: CourseStatus.draft,
        rejectionFeedback: feedback
      }
    });
    return ok(res, course);
  })
);

coursesRouter.patch(
  "/:id/feature",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: { isFeatured: Boolean(req.body.isFeatured) }
    });
    return ok(res, course);
  })
);

coursesRouter.get(
  "/:id/enrollments",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin, UserRole.coordinator),
  asyncHandler(async (req, res) => {
    const enrollments = await prisma.enrollment.findMany({
      where: { courseId: req.params.id },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });
    return ok(res, enrollments);
  })
);

coursesRouter.get(
  "/:id/modules",
  asyncHandler(async (req, res) => {
    const modules = await prisma.module.findMany({
      where: { courseId: req.params.id },
      include: {
        lessons: {
          select: {
            id: true,
            title: true,
            orderIndex: true
          },
          orderBy: { orderIndex: "asc" }
        }
      },
      orderBy: { orderIndex: "asc" }
    });
    return ok(res, modules);
  })
);

coursesRouter.post(
  "/:id/modules",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    if (!(await canManageCourse(req.auth!.userId, req.auth!.role, req.params.id))) {
      throw new ApiError(403, "FORBIDDEN", "You cannot update this course.");
    }
    const input = moduleSchema.parse(req.body);
    const module = await prisma.module.create({
      data: {
        courseId: req.params.id,
        title: input.title,
        orderIndex: input.orderIndex
      }
    });
    return ok(res.status(201), module);
  })
);

coursesRouter.patch(
  "/modules/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = moduleSchema.partial().parse(req.body);
    const module = await prisma.module.update({
      where: { id: req.params.id },
      data: input
    });
    return ok(res, module);
  })
);

coursesRouter.delete(
  "/modules/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.module.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);

coursesRouter.get(
  "/modules/:id/lessons",
  asyncHandler(async (req, res) => {
    const lessons = await prisma.lesson.findMany({
      where: { moduleId: req.params.id },
      include: { contents: true },
      orderBy: { orderIndex: "asc" }
    });
    return ok(res, lessons);
  })
);

coursesRouter.post(
  "/modules/:id/lessons",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = lessonSchema.parse(req.body);
    const lesson = await prisma.lesson.create({
      data: {
        moduleId: req.params.id,
        title: input.title,
        orderIndex: input.orderIndex,
        isPreview: input.isPreview ?? false
      }
    });
    return ok(res.status(201), lesson);
  })
);

coursesRouter.patch(
  "/lessons/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = lessonSchema.partial().parse(req.body);
    const lesson = await prisma.lesson.update({
      where: { id: req.params.id },
      data: input
    });
    return ok(res, lesson);
  })
);

coursesRouter.delete(
  "/lessons/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.lesson.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);

coursesRouter.post(
  "/lessons/:id/contents",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = lessonContentSchema.parse(req.body);
    const content = await prisma.lessonContent.create({
      data: {
        lessonId: req.params.id,
        contentType: input.contentType,
        title: input.title,
        contentUrl: input.contentUrl,
        contentData: input.contentData ? JSON.stringify(input.contentData) : null,
        durationSeconds: input.durationSeconds,
        orderIndex: input.orderIndex
      }
    });
    return ok(res.status(201), content);
  })
);

coursesRouter.patch(
  "/lesson-contents/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = lessonContentSchema.partial().parse(req.body);
    const content = await prisma.lessonContent.update({
      where: { id: req.params.id },
      data: {
        ...input,
        contentData: input.contentData ? JSON.stringify(input.contentData) : undefined
      }
    });
    return ok(res, content);
  })
);

coursesRouter.delete(
  "/lesson-contents/:id",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.lessonContent.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);

coursesRouter.get(
  "/:id/reviews",
  asyncHandler(async (req, res) => {
    const reviews = await prisma.review.findMany({
      where: { courseId: req.params.id },
      include: { student: { select: { name: true } } },
      orderBy: { createdAt: "desc" }
    });
    return ok(res, reviews);
  })
);

coursesRouter.post(
  "/:id/reviews",
  requireAuth,
  requireRole(UserRole.student),
  asyncHandler(async (req, res) => {
    const input = reviewSchema.parse(req.body);
    const enrolled = await prisma.enrollment.findFirst({
      where: { studentId: req.auth!.userId, courseId: req.params.id }
    });
    if (!enrolled) {
      throw new ApiError(403, "FORBIDDEN", "Only enrolled students can review this course.");
    }
    const review = await prisma.review.upsert({
      where: {
        courseId_studentId: {
          courseId: req.params.id,
          studentId: req.auth!.userId
        }
      },
      create: {
        courseId: req.params.id,
        studentId: req.auth!.userId,
        rating: input.rating,
        comment: input.comment
      },
      update: {
        rating: input.rating,
        comment: input.comment
      }
    });
    return ok(res.status(201), review);
  })
);

coursesRouter.patch(
  "/reviews/:id",
  requireAuth,
  requireRole(UserRole.student),
  asyncHandler(async (req, res) => {
    const input = reviewSchema.partial().parse(req.body);
    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: input
    });
    return ok(res, review);
  })
);

coursesRouter.delete(
  "/reviews/:id",
  requireAuth,
  requireRole(UserRole.student, UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.review.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);
