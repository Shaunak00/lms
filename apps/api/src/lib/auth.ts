import bcrypt from "bcryptjs";
import crypto from "crypto";
import { generateKeyPairSync } from "crypto";
import jwt from "jsonwebtoken";
import { env } from "./env.js";

const { privateKey, publicKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs1", format: "pem" },
  publicKeyEncoding: { type: "pkcs1", format: "pem" }
});

export type JwtPayload = {
  sub: string;
  role: string;
  email: string;
  name?: string;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signAccessToken(payload: JwtPayload) {
  return jwt.sign(payload, privateKey, {
    algorithm: "RS256",
    issuer: env.jwtIssuer,
    expiresIn: "15m"
  });
}

export function signRefreshToken(payload: JwtPayload) {
  return jwt.sign(payload, privateKey, {
    algorithm: "RS256",
    issuer: env.jwtIssuer,
    expiresIn: "7d"
  });
}

export function verifyToken(token: string) {
  return jwt.verify(token, publicKey, {
    algorithms: ["RS256"],
    issuer: env.jwtIssuer
  }) as JwtPayload;
}

export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function randomToken() {
  return crypto.randomBytes(24).toString("hex");
}
