// @ts-nocheck
import { UserRole } from "@prisma/client";
import { Router } from "express";
import { asyncHandler, ok } from "../lib/http.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const mediaRouter = Router();

mediaRouter.post(
  "/upload-url",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    const fileName = String(req.body.fileName ?? "asset.bin");
    const contentType = String(req.body.contentType ?? "application/octet-stream");
    const objectKey = `uploads/${req.auth!.userId}/${Date.now()}-${fileName}`;

    // Local/dev placeholder until object storage is wired.
    return ok(res, {
      uploadUrl: `https://storage.placeholder.local/${objectKey}`,
      objectKey,
      contentType
    });
  })
);

mediaRouter.post(
  "/confirm",
  requireAuth,
  requireRole(UserRole.trainer, UserRole.admin),
  asyncHandler(async (req, res) => {
    return ok(res, {
      confirmed: true,
      objectKey: req.body.objectKey,
      url: `https://storage.placeholder.local/${req.body.objectKey ?? ""}`
    });
  })
);
