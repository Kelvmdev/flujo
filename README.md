# Flujo — Tu trabajo, en movimiento

Gestor de tareas **Kanban** con autenticación y base de datos real. Cada usuario
inicia sesión, crea tareas y las arrastra entre columnas (Por hacer → En progreso
→ Hecho); todo queda guardado y privado para su cuenta.

🔗 **Demo en vivo:** https://flujo-gules.vercel.app

## Características

- **Tablero Kanban** con 3 columnas por usuario.
- **Drag & drop accesible** (ratón, touch y **teclado**), con persistencia del orden.
- **Multiusuario seguro:** cada Server Action filtra por `usuarioId`; nadie ve ni
  toca tareas de otra cuenta.
- **Autenticación propia:** registro/login con contraseña hasheada (bcrypt) y
  sesión en cookie firmada con HMAC (sin librerías de auth).
- **Accesibilidad:** foco visible, contraste AA, focus-trap en el modal, respeto a
  `prefers-reduced-motion`, y anuncios del arrastre en español.
- **SEO técnico:** metadata por página, Open Graph, sitemap y robots.
- Tema oscuro "Azul medianoche", responsive de 320px a 4K.

## Stack

- **Next.js 16** (App Router, Server Actions) + **JavaScript**
- **Tailwind CSS v4**
- **Prisma 7** con driver adapter (`@prisma/adapter-pg`) sobre **Neon** (PostgreSQL)
- **@dnd-kit** para el drag & drop

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

### Variables de entorno

Crea estos archivos (no se versionan) con tus propios valores:

- `.env` → `DATABASE_URL` (Neon, pooled) y `DIRECT_URL` (conexión directa, para migraciones).
- `.env.local` → `SESSION_SECRET` (clave para firmar la cookie de sesión).
- Opcional: `NEXT_PUBLIC_SITE_URL` con el dominio público (para URLs absolutas de OG/sitemap).

Luego aplica el esquema de la base de datos:

```bash
npx prisma migrate dev
```

> El cliente de Prisma se genera solo en `postinstall` (`prisma generate`).
