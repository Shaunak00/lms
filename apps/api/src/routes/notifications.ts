// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { asyncHandler, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const notificationsRouter = Router();

notificationsRouter.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.auth!.userId },
      orderBy: { createdAt: "desc" }
    });
    return ok(res, notifications);
  })
);

notificationsRouter.get(
  "/",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (_req, res) => {
    const notifications = await prisma.notification.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return ok(res, notifications);
  })
);

notificationsRouter.post(
  "/broadcast",
  requireAuth,
  requireRole(UserRole.admin),
  asyncHandler(async (req, res) => {
    const subject = String(req.body.subject ?? "Platform announcement");
    const body = String(req.body.body ?? "");

    const users = await prisma.user.findMany({
      select: { id: true }
    });

    if (users.length) {
      await prisma.notification.createMany({
        data: users.map((user) => ({
          userId: user.id,
          type: "manual_announcement",
          subject,
          body,
          status: "sent",
          sentAt: new Date()
        }))
      });
    }

    return ok(res, { sent: users.length });
  })
);
