import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { obtenerUidSesion } from "@/lib/session";

// Lee la cookie, la verifica y devuelve el usuario actual (o null).
// `cache` memoiza el resultado durante un mismo render, así si el Navbar y la
// página piden el usuario, solo se consulta la base de datos una vez.
export const obtenerUsuario = cache(async () => {
  const uid = await obtenerUidSesion();
  if (!uid) return null;
  try {
    return await prisma.usuario.findUnique({
      where: { id: uid },
      select: { id: true, email: true, nombre: true }, // nunca el passwordHash
    });
  } catch {
    return null;
  }
});
