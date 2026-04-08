import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";


const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ adapter });


if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}