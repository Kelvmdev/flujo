# Flujo — gestor Kanban multiusuario con auth propia

`estado: 🟢 terminado` · `en vivo: https://flujo-gules.vercel.app`

**Stack:** Next.js 16 (Server Actions, JS) · Tailwind v4 · Prisma 7 (+adapter-pg) · Neon Postgres · @dnd-kit · bcryptjs
**Dev:** `npm install && npm run dev` → :3000

## Hecho
kanban 3-columnas, drag&drop accesible por teclado, auth bcrypt+cookie-HMAC, aislamiento por usuarioId, SEO, a11y AA focus-trap, dark responsive 320→4K, 404 propio

## Pendiente
nada bloqueante

## Gotchas
- Next 16 breaking changes → leer `node_modules/next/dist/docs/` (AGENTS.md)
- Env: `.env` (DATABASE_URL pooled + DIRECT_URL), `.env.local` (SESSION_SECRET); Prisma se genera en postinstall
- Cliente Prisma en `src/generated/prisma` (no la ruta default)

<sub>actualizado 2026-07-07 · último commit 2026-06-16</sub>
