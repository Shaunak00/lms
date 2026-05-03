// @ts-nocheck
import {
  CourseCategory,
  CourseDifficulty,
  CourseStatus,
  PrismaClient,
  UserRole,
  UserStatus
} from "@prisma/client";
import { hashPassword } from "../src/lib/auth.js";

const prisma = new PrismaClient();

async function main() {
  await prisma.lessonProgress.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lessonContent.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.courseSchedule.deleteMany();
  await prisma.review.deleteMany();
  await prisma.courseTrainer.deleteMany();
  await prisma.course.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.cmsContent.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();

  const defaultPassword = await hashPassword("Password123!");

  const [admin, trainer, coordinator, student] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Arjun Mehta",
        email: "admin@ascentai.dev",
        passwordHash: defaultPassword,
        role: UserRole.admin,
        status: UserStatus.active,
        bio: "Platform administrator focused on quality and growth.",
        emailVerifiedAt: new Date(),
        lastLoginAt: new Date()
      }
    }),
    prisma.user.create({
      data: {
        name: "Priya Raman",
        email: "trainer@ascentai.dev",
        passwordHash: defaultPassword,
        role: UserRole.trainer,
        status: UserStatus.active,
        bio: "AI educator specializing in applied machine learning and LLM systems.",
        emailVerifiedAt: new Date(),
        lastLoginAt: new Date()
      }
    }),
    prisma.user.create({
      data: {
        name: "Meena Kapoor",
        email: "coordinator@ascentai.dev",
        passwordHash: defaultPassword,
        role: UserRole.coordinator,
        status: UserStatus.active,
        bio: "Academic operations lead coordinating schedules and cohorts.",
        emailVerifiedAt: new Date(),
        lastLoginAt: new Date()
      }
    }),
    prisma.user.create({
      data: {
        name: "Rahul Shah",
        email: "student@ascentai.dev",
        passwordHash: defaultPassword,
        role: UserRole.student,
        status: UserStatus.active,
        bio: "Aspiring AI engineer building production-ready skills.",
        emailVerifiedAt: new Date(),
        lastLoginAt: new Date()
      }
    })
  ]);

  const courseOne = await prisma.course.create({
    data: {
      title: "Prompt Engineering for Production AI",
      description:
        "Build robust prompting systems for assistants, workflows, and evaluation pipelines. The course covers prompt patterns, guardrails, structured outputs, and iterative testing.",
      category: CourseCategory.gen_ai,
      difficulty: CourseDifficulty.intermediate,
      durationHours: 14,
      price: 0,
      thumbnailUrl:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
      trailerVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      tags: JSON.stringify(["prompting", "evaluation", "llms"]),
      status: CourseStatus.published,
      isFeatured: true,
      createdBy: trainer.id,
      trainers: {
        create: [{ trainerId: trainer.id }]
      },
      modules: {
        create: [
          {
            title: "Prompting Foundations",
            orderIndex: 0,
            lessons: {
              create: [
                {
                  title: "Prompt anatomy and task framing",
                  orderIndex: 0,
                  isPreview: true,
                  contents: {
                    create: [
                      {
                        contentType: "video",
                        title: "Lesson video",
                        contentUrl: "https://example.com/video-1",
                        durationSeconds: 880,
                        orderIndex: 0
                      },
                      {
                        contentType: "pdf",
                        title: "Prompt checklist",
                        contentUrl: "https://example.com/checklist.pdf",
                        orderIndex: 1
                      }
                    ]
                  }
                },
                {
                  title: "System prompts, constraints, and examples",
                  orderIndex: 1,
                  contents: {
                    create: [
                      {
                        contentType: "video",
                        title: "Lesson video",
                        contentUrl: "https://example.com/video-2",
                        durationSeconds: 1040,
                        orderIndex: 0
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            title: "Evaluation and Guardrails",
            orderIndex: 1,
            lessons: {
              create: [
                {
                  title: "Automated evals for prompt quality",
                  orderIndex: 0,
                  contents: {
                    create: [
                      {
                        contentType: "assignment",
                        title: "Design an eval rubric",
                        contentData: JSON.stringify({
                          questions: [
                            {
                              type: "text",
                              prompt: "Write a rubric for a support chatbot prompt."
                            }
                          ]
                        }),
                        orderIndex: 0
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    },
    include: {
      modules: { include: { lessons: true } }
    }
  });

  const courseTwo = await prisma.course.create({
    data: {
      title: "Computer Vision Systems with PyTorch",
      description:
        "Move from CNN fundamentals to practical image classification and deployment workflows, with project-based labs and optimization guidance.",
      category: CourseCategory.cv,
      difficulty: CourseDifficulty.advanced,
      durationHours: 22,
      price: 0,
      thumbnailUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      tags: JSON.stringify(["computer vision", "pytorch", "deployment"]),
      status: CourseStatus.in_review,
      createdBy: trainer.id,
      trainers: {
        create: [{ trainerId: trainer.id }]
      }
    }
  });

  const schedule = await prisma.courseSchedule.create({
    data: {
      courseId: courseOne.id,
      startDate: new Date("2026-05-05"),
      endDate: new Date("2026-06-10"),
      sessionDays: JSON.stringify(["Tuesday", "Thursday"]),
      sessionTime: "18:30",
      maxEnrollment: 40,
      status: "upcoming",
      createdBy: coordinator.id
    }
  });

  const enrollment = await prisma.enrollment.create({
    data: {
      studentId: student.id,
      courseId: courseOne.id,
      scheduleId: schedule.id,
      progressPercent: 33.33
    }
  });

  const lessons = await prisma.lesson.findMany({
    where: {
      module: {
        courseId: courseOne.id
      }
    },
    orderBy: { orderIndex: "asc" }
  });

  await prisma.lessonProgress.createMany({
    data: lessons.map((lesson, index) => ({
      enrollmentId: enrollment.id,
      lessonId: lesson.id,
      completed: index === 0,
      completedAt: index === 0 ? new Date() : null
    }))
  });

  await prisma.review.create({
    data: {
      courseId: courseOne.id,
      studentId: student.id,
      rating: 5,
      comment: "Clear structure, practical assignments, and a strong production focus."
    }
  });

  await prisma.cmsContent.createMany({
    data: [
      {
        key: "hero_title",
        value: "Learn AI. Build the Future.",
        contentType: "text",
        updatedBy: admin.id
      },
      {
        key: "hero_subtitle",
        value:
          "Structured AI courses, expert trainers, and role-based workflows for students, coordinators, and admins.",
        contentType: "text",
        updatedBy: admin.id
      },
      {
        key: "hero_cta",
        value: "Explore Courses",
        contentType: "text",
        updatedBy: admin.id
      },
      {
        key: "featured_course_ids",
        value: JSON.stringify([courseOne.id]),
        contentType: "json",
        updatedBy: admin.id
      },
      {
        key: "platform_name",
        value: "Ascent AI",
        contentType: "text",
        updatedBy: admin.id
      }
    ]
  });

  await prisma.testimonial.createMany({
    data: [
      {
        studentName: "Nisha Arora",
        courseName: "Prompt Engineering for Production AI",
        quote: "The course felt like a practical playbook rather than theory-heavy content.",
        avatarUrl:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
        isPublished: true,
        orderIndex: 0
      },
      {
        studentName: "Aman Verma",
        courseName: "Prompt Engineering for Production AI",
        quote: "I used the eval framework from week two directly in my internship project.",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
        isPublished: true,
        orderIndex: 1
      },
      {
        studentName: "Sara Khan",
        courseName: "Computer Vision Systems with PyTorch",
        quote: "The labs were demanding in the right way and pushed me toward real-world CV work.",
        avatarUrl:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
        isPublished: true,
        orderIndex: 2
      }
    ]
  });

  await prisma.faq.createMany({
    data: [
      {
        question: "Who can register on the platform?",
        answer: "Students and trainers can self-register. Coordinator and admin accounts are created by the platform team.",
        orderIndex: 0,
        isPublished: true
      },
      {
        question: "Are Phase 1 courses paid?",
        answer: "No. Payments are deferred to Phase 2, so all seeded courses are free in this build.",
        orderIndex: 1,
        isPublished: true
      },
      {
        question: "How is course progress tracked?",
        answer: "Progress updates when a learner marks lessons complete. Completion unlocks certificate workflows in later iterations.",
        orderIndex: 2,
        isPublished: true
      }
    ]
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: student.id,
        type: "course_enrolled",
        subject: `You're enrolled in ${courseOne.title}!`,
        body: "Your first module is ready to start.",
        status: "sent",
        sentAt: new Date()
      },
      {
        userId: trainer.id,
        type: "course_submitted",
        subject: `${courseTwo.title} is under review`,
        body: "The admin team will review your course shortly.",
        status: "sent",
        sentAt: new Date()
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
