// @ts-nocheck
import { Course, CourseCategory, CourseDifficulty, CourseStatus, UserRole } from "@prisma/client";

export const categoryLabels: Record<CourseCategory, string> = {
  ml: "Machine Learning",
  dl: "Deep Learning",
  nlp: "Natural Language Processing",
  cv: "Computer Vision",
  data_science: "Data Science & Analytics",
  mlops: "MLOps & Deployment",
  ai_ethics: "AI Ethics & Governance",
  gen_ai: "Generative AI & LLMs"
};

export const difficultyLabels: Record<CourseDifficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

export const statusLabels: Record<CourseStatus, string> = {
  draft: "Draft",
  in_review: "In Review",
  published: "Published",
  archived: "Archived"
};

export const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  trainer: "Trainer",
  coordinator: "Coordinator",
  student: "Student"
};

export function parseJsonString<T>(value: string | null | undefined, fallback: T) {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function serializeCourse(course: Course & Record<string, any>) {
  const reviewCount = course._count?.reviews ?? course.reviews?.length ?? 0;
  const enrollmentCount = course._count?.enrollments ?? course.enrollments?.length ?? 0;
  const moduleCount = course._count?.modules ?? course.modules?.length ?? 0;
  const lessonCount =
    course.modules?.reduce((sum: number, module: { lessons?: unknown[]; _count?: { lessons?: number } }) => {
      if (typeof module._count?.lessons === "number") {
        return sum + module._count.lessons;
      }
      return sum + (module.lessons?.length ?? 0);
    }, 0) ?? 0;

  const averageRating =
    reviewCount
      ? course.reviews.reduce((sum: number, review: { rating: number }) => sum + review.rating, 0) /
        reviewCount
      : 0;

  return {
    id: course.id,
    title: course.title,
    description: course.description,
    category: course.category,
    categoryLabel: categoryLabels[course.category],
    difficulty: course.difficulty,
    difficultyLabel: difficultyLabels[course.difficulty],
    durationHours: course.durationHours,
    price: course.price,
    thumbnailUrl: course.thumbnailUrl,
    trailerVideoUrl: course.trailerVideoUrl,
    tags: parseJsonString<string[]>(course.tags, []),
    status: course.status,
    statusLabel: statusLabels[course.status],
    isFeatured: course.isFeatured,
    rejectionFeedback: course.rejectionFeedback,
    createdAt: course.createdAt,
    updatedAt: course.updatedAt,
    trainerNames:
      course.trainers?.map((assignment: any) => assignment.trainer.name) ?? [],
    trainerBios:
      course.trainers?.map((assignment: any) => ({
        id: assignment.trainer.id,
        name: assignment.trainer.name,
        bio: assignment.trainer.bio,
        avatarUrl: assignment.trainer.profilePictureUrl
      })) ?? [],
    moduleCount,
    lessonCount,
    enrollmentCount,
    reviewCount,
    averageRating: Number(averageRating.toFixed(1))
  };
}
