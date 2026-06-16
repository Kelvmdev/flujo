import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma 7 ya no trae motor embebido: el cliente necesita un "driver adapter".
// Para Postgres/Neon usamos PrismaPg con la URL pooled (DATABASE_URL).
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

// En desarrollo Next recarga el código en caliente constantemente; sin una única
// instancia compartida abriríamos una conexión nueva en cada recarga hasta agotar
// el límite de conexiones de Neon. El singleton reutiliza siempre la misma.
const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
