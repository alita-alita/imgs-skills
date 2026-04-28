import { PrismaClient } from "@prisma/client";
import path from "node:path";

declare global {
  // eslint-disable-next-line no-var
  var __tuciPrisma__: PrismaClient | undefined;
}

const databaseUrl = process.env.DATABASE_URL;

if (databaseUrl?.startsWith("file:./")) {
  const absolutePath = path.join(process.cwd(), databaseUrl.replace("file:./", ""));
  process.env.DATABASE_URL = `file:${absolutePath}`;
}

export const db = globalThis.__tuciPrisma__ ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.__tuciPrisma__ = db;
}
