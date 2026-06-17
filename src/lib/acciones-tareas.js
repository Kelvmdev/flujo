"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { obtenerUsuario } from "@/lib/auth";

const PRIORIDADES = ["baja", "media", "alta"];

// Topes de longitud (endurecimiento: evita mandar payloads gigantes a la BD).
const MAX_TITULO = 500;
const MAX_DESCRIPCION = 5000;
const MAX_ORDEN_IDS = 1000;

// CREAR: añade una tarea al final de una columna del usuario.
export async function crearTarea(estadoPrevio, formData) {
  const usuario = await obtenerUsuario();
  if (!usuario) return { error: "No autorizado." };

  const columnaId = (formData.get("columnaId") || "").toString();
  const titulo = (formData.get("titulo") || "").toString().trim();
  if (!titulo) return { error: "Escribe un título." };
  if (titulo.length > MAX_TITULO)
    return { error: `El título es demasiado largo (máximo ${MAX_TITULO}).` };

  // SEGURIDAD: la columna debe ser de este usuario.
  const columna = await prisma.columna.findFirst({
    where: { id: columnaId, usuarioId: usuario.id },
    select: { id: true },
  });
  if (!columna) return { error: "Columna no encontrada." };

  // orden = al final: contamos cuántas tareas ya hay en la columna.
  const cuantas = await prisma.tarea.count({ where: { columnaId } });

  await prisma.tarea.create({
    data: { titulo, columnaId, usuarioId: usuario.id, orden: cuantas },
  });

  revalidatePath("/tablero");
  return { ok: true };
}

// EDITAR: guarda título, descripción, prioridad y fecha.
export async function editarTarea(estadoPrevio, formData) {
  const usuario = await obtenerUsuario();
  if (!usuario) return { error: "No autorizado." };

  const id = (formData.get("id") || "").toString();
  const titulo = (formData.get("titulo") || "").toString().trim();
  const descripcion = (formData.get("descripcion") || "").toString().trim();
  const prioridad = (formData.get("prioridad") || "").toString();
  const vence = (formData.get("vence") || "").toString();

  if (!titulo) return { error: "El título no puede quedar vacío." };
  if (titulo.length > MAX_TITULO)
    return { error: `El título es demasiado largo (máximo ${MAX_TITULO}).` };
  if (descripcion.length > MAX_DESCRIPCION)
    return { error: `La descripción es demasiado larga (máximo ${MAX_DESCRIPCION}).` };

  // "vence": si viene, debe ser una fecha válida. Antes, una fecha basura
  // generaba un "Invalid Date" que reventaba en Prisma (error 500).
  let fechaVence = null;
  if (vence) {
    const d = new Date(vence);
    if (isNaN(d.getTime()))
      return { error: "La fecha de vencimiento no es válida." };
    fechaVence = d;
  }

  // SEGURIDAD: updateMany con usuarioId en el WHERE solo toca tareas propias.
  // Si count === 0, la tarea no existe o no es suya: no se modificó nada.
  const res = await prisma.tarea.updateMany({
    where: { id, usuarioId: usuario.id },
    data: {
      titulo,
      descripcion: descripcion || null,
      prioridad: PRIORIDADES.includes(prioridad) ? prioridad : null,
      vence: fechaVence,
    },
  });
  if (res.count === 0) return { error: "Tarea no encontrada." };

  revalidatePath("/tablero");
  return { ok: true };
}

// BORRAR: elimina una tarea propia.
export async function borrarTarea(estadoPrevio, formData) {
  const usuario = await obtenerUsuario();
  if (!usuario) return { error: "No autorizado." };

  const id = (formData.get("id") || "").toString();

  // SEGURIDAD: deleteMany con usuarioId en el WHERE solo borra tareas propias.
  const res = await prisma.tarea.deleteMany({
    where: { id, usuarioId: usuario.id },
  });
  if (res.count === 0) return { error: "Tarea no encontrada." };

  revalidatePath("/tablero");
  return { ok: true };
}

// MOVER: cambia una tarea de columna y/o la reordena dentro de la columna.
// El cliente manda la columna destino y "ordenIds": la lista de IDs de esa
// columna ya en su orden final. Grabamos ese orden como 0,1,2,...
export async function moverTarea({ columnaDestinoId, ordenIds }) {
  const usuario = await obtenerUsuario();
  if (!usuario) return { error: "No autorizado." };

  columnaDestinoId = (columnaDestinoId || "").toString();
  if (!Array.isArray(ordenIds) || ordenIds.length === 0) {
    return { error: "Nada que mover." };
  }
  if (ordenIds.length > MAX_ORDEN_IDS) {
    return { error: "Demasiadas tareas en el movimiento." };
  }
  // Cada id debe ser un string no vacío (evita entradas basura en la transacción).
  if (!ordenIds.every((id) => typeof id === "string" && id.length > 0)) {
    return { error: "Movimiento no válido." };
  }

  // SEGURIDAD: la columna destino debe ser de este usuario.
  const columna = await prisma.columna.findFirst({
    where: { id: columnaDestinoId, usuarioId: usuario.id },
    select: { id: true },
  });
  if (!columna) return { error: "Columna no encontrada." };

  // TRANSACCIÓN (todo o nada): reescribe columnaId + orden de cada tarea.
  // updateMany con usuarioId en el WHERE: solo toca tareas propias.
  await prisma.$transaction(
    ordenIds.map((id, indice) =>
      prisma.tarea.updateMany({
        where: { id: id.toString(), usuarioId: usuario.id },
        data: { columnaId: columnaDestinoId, orden: indice },
      })
    )
  );

  revalidatePath("/tablero");
  return { ok: true };
}
