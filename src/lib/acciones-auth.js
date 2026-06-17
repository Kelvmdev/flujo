"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { crearSesion, cerrarSesionCookie } from "@/lib/session";

// Las 3 columnas que recibe todo usuario nuevo.
const COLUMNAS_POR_DEFECTO = [
  { titulo: "Por hacer", orden: 0 },
  { titulo: "En progreso", orden: 1 },
  { titulo: "Hecho", orden: 2 },
];

function leerCampos(formData) {
  return {
    nombre: (formData.get("nombre") || "").toString().trim(),
    email: (formData.get("email") || "").toString().trim().toLowerCase(),
    password: (formData.get("password") || "").toString(),
  };
}

export async function registrar(estadoPrevio, formData) {
  const { nombre, email, password } = leerCampos(formData);

  const errores = {};
  if (nombre.length < 2) errores.nombre = "Escribe tu nombre (mínimo 2 caracteres).";
  else if (nombre.length > 100) errores.nombre = "El nombre es demasiado largo (máximo 100).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errores.email = "Email no válido.";
  else if (email.length > 254) errores.email = "El email es demasiado largo.";
  if (password.length < 8) errores.password = "Mínimo 8 caracteres.";
  if (Object.keys(errores).length > 0) return { errores };

  const passwordHash = await bcrypt.hash(password, 10);

  let usuario;
  try {
    // Crea el usuario Y sus 3 columnas en una sola operación (una transacción).
    usuario = await prisma.usuario.create({
      data: {
        email,
        nombre,
        passwordHash,
        columnas: { create: COLUMNAS_POR_DEFECTO },
      },
      select: { id: true },
    });
  } catch (e) {
    if (e?.code === "P2002") {
      return { errores: { email: "Ese email ya está registrado." } };
    }
    return { error: "No se pudo crear la cuenta. Inténtalo de nuevo." };
  }

  await crearSesion(usuario.id);
  redirect("/tablero"); // redirect() lanza: va FUERA del try/catch
}

export async function iniciarSesion(estadoPrevio, formData) {
  const { email, password } = leerCampos(formData);

  if (!email || !password) {
    return { error: "Escribe tu email y tu contraseña." };
  }

  const usuario = await prisma.usuario.findUnique({ where: { email } });
  // Mismo mensaje si el email no existe o la contraseña es incorrecta:
  // así no revelamos qué emails están registrados.
  const ok = usuario && (await bcrypt.compare(password, usuario.passwordHash));
  if (!ok) return { error: "Email o contraseña incorrectos." };

  await crearSesion(usuario.id);
  redirect("/tablero");
}

export async function cerrarSesion() {
  await cerrarSesionCookie();
  redirect("/login");
}
