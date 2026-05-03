import dotenv from "dotenv";

dotenv.config();

const defaultClientUrls = ["http://localhost:3000", "http://127.0.0.1:3000"];
const configuredClientUrls = (process.env.CLIENT_URLS ?? process.env.CLIENT_URL ?? "")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);
const clientUrls = [...new Set([...defaultClientUrls, ...configuredClientUrls])];

export const env = {
  port: Number(process.env.PORT ?? 4000),
  clientUrl: process.env.CLIENT_URL ?? "http://localhost:3000",
  clientUrls,
  databaseUrl: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
  jwtIssuer: process.env.JWT_ISSUER ?? "ascent-ai"
};
