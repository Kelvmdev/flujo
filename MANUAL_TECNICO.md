# 🧠 Manual técnico — versión LEAN para Flujo (app)

> Versión recortada para **Flujo** (app Next con BD + auth), no una landing. Contiene SOLO lo que aplica a apps y lo que leen los subagentes (§1, §5.0/§5.4, §5.11, §6.3, §6.5).
> El manual COMPLETO de landings (mapas, HubSpot, CMS GitHub, e-commerce, OG, sitemap, fuentes) vive partido en `C:\Users\pc\.claude\manual\manual-01…10.md` con índice en `~/.claude/CLAUDE.md`. No duplicar aquí.
> **Numeración conservada a propósito** (§1, §5, §6): los subagentes de `.claude/agents` la citan por número.

---

# 1. Reglas estrictas de código

Obligatorias para todo código nuevo. Espejo de `CLAUDE.md`.

- **Solo TailwindCSS.** Prohibido CSS plano, SCSS, modules, `styled-components`, `<style>`, `style="..."` inline. Único CSS permitido: `@import "tailwindcss";` y, si hace falta, `@theme`/`@layer` (Tailwind v4) en `src/app/globals.css`. Nada de `.css` por componente.
- **Responsive de 320px a 4K (3840px).** Sin desbordes en 320px ni elementos rotos/microscópicos en 4K. `max-w-*` + `mx-auto` para contener en pantallas anchas.
- **Unidades relativas** (`%`, `vw`, `vh`, `rem`, `em`, `fr`, `auto`) → `w-1/2`, `w-full`, `min-h-screen`, `gap-[5%]`. Evitar px fijos (`w-[320px]`, `top-[40px]`).
- **Excepciones:** `border`/hairlines de 1px y tipografía de la escala Tailwind (`text-sm`… = rem).
- **Layout con flex/grid y proporciones** (`flex-1`, `basis-1/3`, `grid-cols-12`), no anchos fijos.
- **Nada de `absolute`/`fixed`/`float`** salvo necesario real (overlays, sticky, modales); y con unidades relativas (`inset-0`, %).
- **Probar** `sm`640/`md`768/`lg`1024/`xl`1280/`2xl`1536 + extremos 320px y 4K antes de cerrar.
- **DRY:** patrón repetido → componente en `src/components/`. Nombres claros, sin código muerto ni clases repetidas. La solución más simple que cumpla.

---

# 5. Estructura de la app, nav y accesibilidad

## 5.0 Checklist de estructura (que no se olvide nada)
Una app como Flujo debería tener, en orden:
1. **Nav** (logo + estado de sesión / menú de usuario; hamburguesa en móvil) — global, en el layout.
2. **`<main id="contenido">`** con el contenido principal (el tablero, los formularios de auth).
3. **Estados claros:** vacío ("Sin tareas todavía"), cargando, y de error.
4. **Footer** sobrio si aplica (en apps de pantalla única puede omitirse; no forzarlo).
5. **Decidir la "vibra" (paleta + tipografía) ANTES de codear.** Flujo: tema oscuro "Azul medianoche", acento teal, Inter.

## 5.4 Nav responsive (hamburguesa)
Enlaces/acciones inline en desktop (`hidden md:flex`), botón hamburguesa en móvil (`md:hidden`) que abre/cierra con `useState`. Ícono = SVG inline (3 líneas / X), sin librerías. El Navbar pasa a `"use client"` si necesita estado.

## 5.11 Accesibilidad — para llegar a 100
- **Contraste vs AA:** texto normal ≥ **4.5:1**. Texto blanco sobre un acento brillante suele fallar → usar un tono más profundo SOLO donde hay texto encima (botones/badges) y dejar el brillante para acentos.
- **Texto tenue:** grises secundarios deben pasar contraste (subirlos y seguir viéndose tenues).
- **Orden de headings:** no saltar niveles (h2 → h4). Lo decorativo no es heading.
- **Símbolos/íconos decorativos** → `aria-hidden="true"`.
- **Foco de teclado visible:** anillo `:focus-visible` global en links/botones (no quitar el `outline` sin reemplazo).
- **Formularios:** `<label>` asociado + `autocomplete` (`email`, `current-password`, `new-password`).

---

# 6. Pulido a "impecable" + check final

## 6.0 Flujo para dejar la app impecable
1. **Auditar EN VIVO** (la app desplegada) + pedir a Claude Code una **auditoría del CÓDIGO** contra §1/§5.
2. Arreglar en **TANDAS** temáticas (a11y, perf…), **un commit por tanda**, verificar cada una.
3. **CHECK FINAL ADVERSARIAL** (§6.5): al creer que terminaste, una pasada crítica de "¿qué se nos escapó?". Siempre aparece algo.
4. **Medir antes de optimizar:** PageSpeed sobre la URL EN VIVO.

## 6.3 Accesibilidad (detalle)
- **Foco:** regla global `:focus-visible` en `a, button, input…` (solo teclado, no al clic de mouse).
- **Formularios:** `<label>` asociado (puede ser `sr-only`) + `autocomplete` + `role="status"`/`aria-live="polite"` en mensajes de estado/error.
- **Modal/diálogo (editor de tareas):** `role="dialog"` + `aria-modal="true"`; al abrir mover el foco dentro + **inertizar el fondo** + **atrapar el foco** (Tab cicla dentro) + al cerrar **restaurar el foco** al disparador + cerrar con Esc. *(El `<dialog>` nativo + `showModal()` da focus-trap, fondo inerte, Esc y restauración de foco de fábrica — preferirlo.)*
- **Landmark + skip-link:** `<main id="contenido" tabindex="-1">` + skip-link "Saltar al contenido" como 1er elemento del `<body>`; el nav va fuera de `<main>`.
- **`prefers-reduced-motion`:** desactivar `scroll-behavior` y reducir transiciones/transforms.

## 6.5 ✅ Checklist del CHECK FINAL ADVERSARIAL (app)
Correr ANTES de dar Flujo por terminado:
- [ ] ¿Nav coherente en todas las páginas (incl. login/registro y 404)?
- [ ] ¿`<main>` + **skip-link**? ¿`prefers-reduced-motion`?
- [ ] ¿Rutas protegidas de verdad? (`/tablero` rebota a `/login` sin sesión).
- [ ] **Aislamiento por usuario:** un usuario NO ve ni toca tareas/columnas de otro (seguridad en el `where` por `usuarioId`).
- [ ] Formularios: validación, estados de error, `aria-live`, `autocomplete`.
- [ ] ¿Modal del editor con **focus-trap** y cierre con Esc? ¿foco visible en TODO?
- [ ] ¿Contraste AA real en grises tenues y botones de acento?
- [ ] ¿Drag&drop accesible por teclado?
- [ ] ¿Links/botones muertos? ¿texto/datos placeholder olvidados?
- [ ] **PageSpeed en vivo** (móvil) razonable; CWV en verde.
- [ ] Secretos (`DATABASE_URL`, `SESSION_SECRET`) en Vercel, nunca en git.

## 6.6 Gotchas de entorno (Windows / Claude Code)
- **Detener server:** Ctrl+C en la terminal donde corre `npm run dev`. **NUNCA `taskkill /F /IM node.exe`** (mata Claude Code). Si un `node.exe` fantasma bloquea el build: `netstat -ano | findstr "3000"` → `taskkill /PID <n> /F`.
- **`.env`/`.env.local` se leen al arrancar** → reiniciar `npm run dev` tras editarlos.
- **CMD para `npm`** (PowerShell da "ejecución de scripts deshabilitada").

---
*Versión lean para Flujo (app). Manual completo de landings → `~/.claude/manual/`. Última poda: 15 jun 2026.*
