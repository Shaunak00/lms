// @ts-nocheck
import { UserRole, UserStatus } from "@prisma/client";
import dayjs from "dayjs";
import { Router } from "express";
import {
  comparePassword,
  hashPassword,
  hashToken,
  randomToken,
  signAccessToken,
  signRefreshToken,
  verifyToken
} from "../lib/auth.js";
import { asyncHandler, ApiError, ok } from "../lib/http.js";
import { prisma } from "../lib/prisma.js";
import { loginSchema, registerSchema } from "../data/schemas.js";
import { requireAuth } from "../middleware/auth.js";

export const authRouter = Router();

function setRefreshCookie(res: any, token: string) {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function setAccessCookie(res: any, token: string) {
  res.cookie("accessToken", token, {
    httpOnly: false,
    secure: false,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000
  });
}

authRouter.post(
  "/register",
  asyncHandler(async (req, res) => {
    const input = registerSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
      throw new ApiError(409, "EMAIL_IN_USE", "An account already exists for that email.");
    }

    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        passwordHash: await hashPassword(input.password),
        role: input.role,
        status: UserStatus.unverified
      }
    });

    const verificationToken = randomToken();
    await prisma.verificationToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(verificationToken),
        expiresAt: dayjs().add(24, "hour").toDate()
      }
    });

    await prisma.notification.create({
      data: {
        userId: user.id,
        type: "verify_email",
        subject: "Verify your email address",
        body: `Use this verification token in local development: ${verificationToken}`,
        status: "sent",
        sentAt: new Date()
      }
    });

    return ok(res.status(201), {
      id: user.id,
      email: user.email,
      role: user.role,
      status: user.status,
      verificationToken
    });
  })
);

authRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const input = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: input.email } });

    if (!user || !(await comparePassword(input.password, user.passwordHash))) {
      throw new ApiError(401, "INVALID_CREDENTIALS", "Invalid email or password.");
    }

    if (user.status !== UserStatus.active) {
      throw new ApiError(403, "ACCOUNT_INACTIVE", "Please verify or reactivate your account.");
    }

    const payload = { sub: user.id, role: user.role, email: user.email, name: user.name };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: dayjs().add(7, "day").toDate()
      }
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    });

    setRefreshCookie(res, refreshToken);
    setAccessCookie(res, accessToken);
    return ok(res, {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });
  })
);

authRouter.post(
  "/logout",
  requireAuth,
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
      await prisma.refreshToken.updateMany({
        where: { tokenHash: hashToken(refreshToken) },
        data: { revoked: true }
      });
    }
    res.clearCookie("refreshToken");
    res.clearCookie("accessToken");
    return ok(res, { loggedOut: true });
  })
);

authRouter.post(
  "/refresh",
  asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      throw new ApiError(401, "UNAUTHORIZED", "Missing refresh token.");
    }

    const stored = await prisma.refreshToken.findFirst({
      where: {
        tokenHash: hashToken(refreshToken),
        revoked: false,
        expiresAt: { gt: new Date() }
      },
      include: { user: true }
    });

    if (!stored) {
      throw new ApiError(401, "UNAUTHORIZED", "Refresh token is invalid.");
    }

    const payload = verifyToken(refreshToken);
    const accessToken = signAccessToken(payload);
    setAccessCookie(res, accessToken);
    return ok(res, { accessToken });
  })
);

authRouter.post(
  "/verify-email",
  asyncHandler(async (req, res) => {
    const token = String(req.body.token ?? "");
    const tokenHash = hashToken(token);
    const record = await prisma.verificationToken.findFirst({
      where: { tokenHash, usedAt: null, expiresAt: { gt: new Date() } },
      include: { user: true }
    });

    if (!record) {
      throw new ApiError(400, "INVALID_TOKEN", "Verification token is invalid or expired.");
    }

    await prisma.$transaction([
      prisma.verificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() }
      }),
      prisma.user.update({
        where: { id: record.userId },
        data: {
          status: UserStatus.active,
          emailVerifiedAt: new Date()
        }
      })
    ]);

    return ok(res, { verified: true });
  })
);

authRouter.post(
  "/resend-verification",
  asyncHandler(async (req, res) => {
    const email = String(req.body.email ?? "");
    const user = await prisma.user.findUnique({ where: { email } });
    if (user && user.status === UserStatus.unverified) {
      const token = randomToken();
      await prisma.verificationToken.create({
        data: {
          userId: user.id,
          tokenHash: hashToken(token),
          expiresAt: dayjs().add(24, "hour").toDate()
        }
      });
      await prisma.notification.create({
        data: {
          userId: user.id,
          type: "verify_email",
          subject: "Verify your email address",
          body: `Use this verification token in local development: ${token}`,
          status: "sent",
          sentAt: new Date()
        }
      });
    }

    return ok(res, {
      message: "If an unverified account exists, a new verification link has been sent."
    });
  })
);

authRouter.post(
  "/forgot-password",
  asyncHandler(async (req, res) => {
    const email = String(req.body.email ?? "");
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = randomToken();
      await prisma.passwordResetToken.create({
        data: {
          userId: user.id,
          tokenHash: hashToken(token),
          expiresAt: dayjs().add(1, "hour").toDate()
        }
      });
      await prisma.notification.create({
        data: {
          userId: user.id,
          type: "password_reset",
          subject: "Reset your password",
          body: `Use this password reset token in local development: ${token}`,
          status: "sent",
          sentAt: new Date()
        }
      });
    }

    return ok(res, {
      message: "If this email exists, a reset link has been sent."
    });
  })
);

authRouter.post(
  "/reset-password",
  asyncHandler(async (req, res) => {
    const token = String(req.body.token ?? "");
    const password = String(req.body.password ?? "");
    if (password.length < 8) {
      throw new ApiError(400, "INVALID_PASSWORD", "Password must be at least 8 characters.");
    }
    const record = await prisma.passwordResetToken.findFirst({
      where: {
        tokenHash: hashToken(token),
        usedAt: null,
        expiresAt: { gt: new Date() }
      }
    });
    if (!record) {
      throw new ApiError(400, "INVALID_TOKEN", "Reset token is invalid or expired.");
    }

    await prisma.$transaction([
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() }
      }),
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash: await hashPassword(password) }
      })
    ]);

    return ok(res, { reset: true });
  })
);

authRouter.get(
  "/session",
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({
      where: { id: req.auth!.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true
      }
    });
    return ok(res, user);
  })
);
