// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { adminUserCreateSchema, userUpdateSchema } from "../data/schemas.js";
import { hashPassword } from "../lib/auth.js";
import { ApiError, asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const usersRouter = Router();

usersRouter.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({
      where: { id: req.auth!.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        bio: true,
        profilePictureUrl: true,
        createdAt: true,
        lastLoginAt: true
      }
    });
    return ok(res, user);
  })
);

usersRouter.patch(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const input = userUpdateSchema.parse(req.body);
    const user = await prisma.user.update({
      where: { id: req.auth!.userId },
      data: input
    });
    return ok(res, user);
  })
);

usersRouter.patch(
  "/me/password",
  requireAuth,
  asyncHandler(async (req, res) => {
    const password = String(req.body.password ?? "");
    if (password.length < 8) {
      throw new ApiError(400, "INVALID_PASSWORD", "Password must be at least 8 characters.");
    }
    await prisma.user.update({
      where: { id: req.auth!.userId },
      data: { passwordHash: await hashPassword(password) }
    });
    return ok(res, { updated: true });
  })
);

usersRouter.get(
  "/",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const search = String(req.query.search ?? "");
    const role = req.query.role ? String(req.query.role) : undefined;
    const status = req.query.status ? String(req.query.status) : undefined;
    const users = await prisma.user.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { name: { contains: search } },
                  { email: { contains: search } }
                ]
              }
            : {},
          role ? { role: role as any } : {},
          status ? { status: status as any } : {}
        ]
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        lastLoginAt: true
      },
      orderBy: { createdAt: "desc" }
    });
    return ok(res, users);
  })
);

usersRouter.post(
  "/",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const input = adminUserCreateSchema.parse(req.body);
    const user = await prisma.user.create({
      data: {
        ...input,
        passwordHash: await hashPassword(input.password),
        status: input.status ?? "active"
      }
    });
    return ok(res.status(201), user);
  })
);

usersRouter.get(
  "/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) {
      throw new ApiError(404, "NOT_FOUND", "User not found.");
    }
    return ok(res, user);
  })
);

usersRouter.patch(
  "/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const data = req.body as Record<string, unknown>;
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: {
        role: data.role as any,
        status: data.status as any,
        name: data.name as string | undefined
      }
    });
    return ok(res, user);
  })
);

usersRouter.delete(
  "/:id",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    await prisma.user.delete({ where: { id: req.params.id } });
    return ok(res, { deleted: true });
  })
);
