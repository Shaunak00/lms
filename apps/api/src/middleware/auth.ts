// @ts-nocheck
import { UserRole } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../lib/auth.js";
import { ApiError } from "../lib/http.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        role: UserRole;
        email: string;
      };
    }
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const headerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length)
    : undefined;
  const cookieToken = req.cookies?.accessToken as string | undefined;
  const token = headerToken ?? cookieToken;

  if (!token) {
    return next(new ApiError(401, "UNAUTHORIZED", "Authentication is required."));
  }

  try {
    const payload = verifyToken(token);
    req.auth = {
      userId: payload.sub,
      role: payload.role as UserRole,
      email: payload.email
    };
    return next();
  } catch {
    return next(new ApiError(401, "UNAUTHORIZED", "Invalid or expired token."));
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return next(
        new ApiError(403, "FORBIDDEN", "You do not have permission to perform this action.")
      );
    }
    return next();
  };
}
