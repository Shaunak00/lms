// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { cmsSchema, faqSchema, testimonialSchema } from "../data/schemas.js";
import { asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const cmsRouter = Router();

cmsRouter.get(
  "/home",
  asyncHandler(async (_req, res) => {
    const [content, testimonials, faqs] = await prisma.$transaction([
      prisma.cmsContent.findMany({ orderBy: { key: "asc" } }),
      prisma.testimonial.findMany({
        where: { isPublished: true },
        orderBy: { orderIndex: "asc" }
      }),
      prisma.faq.findMany({
        where: { isPublished: true },
        orderBy: { orderIndex: "asc" }
      })
    ]);

    return ok(res, {
      content: content.reduce<Record<string, unknown>>((acc, item) => {
        acc[item.key] = item.contentType === "json" ? JSON.parse(item.value) : item.value;
        return acc;
      }, {}),
      testimonials,
      faqs
    });
  })
);

cmsRouter.get(
  "/content",
  asyncHandler(async (_req, res) => {
    const content = await prisma.cmsContent.findMany({ orderBy: { key: "asc" } });
    return ok(
      res,
      content.reduce<Record<string, unknown>>((acc, item) => {
        acc[item.key] = item.contentType === "json" ? JSON.parse(item.value) : item.value;
        return acc;
      }, {})
    );
  })
);

cmsRouter.patch(
  "/content/:key",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = cmsSchema.parse(req.body);
    const entry = await prisma.cmsContent.upsert({
      where: { key: req.params.key },
      update: {
        value: input.value,
        contentType: input.contentType,
        updatedBy: req.auth!.userId
      },
      create: {
        key: req.params.key,
        value: input.value,
        contentType: input.contentType ?? "text",
        updatedBy: req.auth!.userId
      }
    });
    return ok(res, entry);
  })
);

cmsRouter.get(
  "/testimonials",
  asyncHandler(async (_req, res) => {
    const testimonials = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { orderIndex: "asc" }
    });
    return ok(res, testimonials);
  })
);

cmsRouter.get(
  "/testimonials/all",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (_req, res) => {
    return ok(res, await prisma.testimonial.findMany({ orderBy: { orderIndex: "asc" } }));
  })
);

cmsRouter.post(
  "/testimonials",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = testimonialSchema.parse(req.body);
    const testimonial = await prisma.testimonial.create({ data: input });
    return ok(res.status(201), testimonial);
  })
);

cmsRouter.patch(
  "/testimonials/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = testimonialSchema.partial().parse(req.body);
    const testimonial = await prisma.testimonial.update({
      where: { id: req.params.id },
      data: input
    });
    return ok(res, testimonial);
  })
);

cmsRouter.delete(
  "/testimonials/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.testimonial.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);

cmsRouter.get(
  "/faqs",
  asyncHandler(async (_req, res) => {
    const faqs = await prisma.faq.findMany({
      where: { isPublished: true },
      orderBy: { orderIndex: "asc" }
    });
    return ok(res, faqs);
  })
);

cmsRouter.get(
  "/faqs/all",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (_req, res) => {
    return ok(res, await prisma.faq.findMany({ orderBy: { orderIndex: "asc" } }));
  })
);

cmsRouter.post(
  "/faqs",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = faqSchema.parse(req.body);
    const faq = await prisma.faq.create({ data: input });
    return ok(res.status(201), faq);
  })
);

cmsRouter.patch(
  "/faqs/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = faqSchema.partial().parse(req.body);
    const faq = await prisma.faq.update({ where: { id: req.params.id }, data: input });
    return ok(res, faq);
  })
);

cmsRouter.delete(
  "/faqs/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.faq.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);
