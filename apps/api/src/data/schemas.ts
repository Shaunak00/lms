// @ts-nocheck
import { CourseCategory, CourseDifficulty, UserRole, UserStatus } from "@prisma/client";
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum([UserRole.student, UserRole.trainer])
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const userUpdateSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  bio: z.string().max(1000).optional(),
  profilePictureUrl: z.string().url().optional()
});

export const adminUserCreateSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.nativeEnum(UserRole),
  status: z.nativeEnum(UserStatus).optional()
});

export const courseSchema = z.object({
  title: z.string().min(5).max(120),
  description: z.string().min(20),
  category: z.nativeEnum(CourseCategory),
  difficulty: z.nativeEnum(CourseDifficulty),
  durationHours: z.number().int().positive(),
  price: z.number().min(0),
  thumbnailUrl: z.string().url(),
  trailerVideoUrl: z.string().url().optional().nullable(),
  tags: z.array(z.string().min(1)).max(10).optional(),
  trainerIds: z.array(z.string()).min(1).optional()
});

export const moduleSchema = z.object({
  title: z.string().min(2).max(200),
  orderIndex: z.number().int().nonnegative()
});

export const lessonSchema = z.object({
  title: z.string().min(2).max(200),
  orderIndex: z.number().int().nonnegative(),
  isPreview: z.boolean().optional()
});

export const lessonContentSchema = z.object({
  contentType: z.enum(["video", "pdf", "assignment", "external_link"]),
  title: z.string().max(200).optional(),
  contentUrl: z.string().url().optional(),
  contentData: z.any().optional(),
  durationSeconds: z.number().int().positive().optional(),
  orderIndex: z.number().int().nonnegative()
});

export const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1200).optional()
});

export const scheduleSchema = z.object({
  courseId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  sessionDays: z.array(z.string()).min(1),
  sessionTime: z.string().optional(),
  maxEnrollment: z.number().int().positive().optional().nullable()
});

export const cmsSchema = z.object({
  value: z.string(),
  contentType: z.enum(["text", "html", "markdown", "image_url", "json"]).optional()
});

export const testimonialSchema = z.object({
  studentName: z.string().min(2).max(100),
  courseName: z.string().min(2).max(120),
  quote: z.string().min(10).max(500),
  avatarUrl: z.string().url().optional().nullable(),
  isPublished: z.boolean().optional(),
  orderIndex: z.number().int().nonnegative().optional()
});

export const faqSchema = z.object({
  question: z.string().min(5).max(300),
  answer: z.string().min(10).max(2000),
  isPublished: z.boolean().optional(),
  orderIndex: z.number().int().nonnegative().optional()
});
