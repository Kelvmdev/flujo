"use client";

import { useState } from "react";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import Columna from "@/components/Columna";
import { moverTarea } from "@/lib/acciones-tareas";

// Busca en qué columna está una tarea (por su id).
function columnaDeTarea(columnas, tareaId) {
  return columnas.find((c) => c.tareas.some((t) => t.id === tareaId));
}

// Accesibilidad del drag: instrucciones y anuncios en español que lee el lector
// de pantalla (por defecto @dnd-kit los trae en inglés).
const INSTRUCCIONES_LECTOR = {
  draggable:
    "Para mover una tarea: pulsa Espacio o Enter para levantarla, usa las " +
    "flechas para moverla, y pulsa Espacio o Enter para soltarla. Pulsa Escape para cancelar.",
};

const ANUNCIOS = {
  onDragStart() {
    return "Has levantado una tarea.";
  },
  onDragOver({ over }) {
    return over
      ? "La tarea está sobre una zona donde soltar."
      : "La tarea ya no está sobre una zona donde soltar.";
  },
  onDragEnd({ over }) {
    return over
      ? "Has soltado la tarea en su nueva posición."
      : "Has soltado la tarea fuera; vuelve a su posición original.";
  },
  onDragCancel() {
    return "Movimiento cancelado; la tarea vuelve a su posición.";
  },
};

// Envoltorio CLIENTE del tablero: aquí vive el drag & drop.
export default function TableroDnd({ columnas }) {
  // Copia local editable: el movimiento se ve aquí al instante ("optimista")
  // y el server confirma luego con revalidatePath.
  const [columnasLocal, setColumnasLocal] = useState(columnas);

  // true mientras moverTarea está guardando: bloquea iniciar otro arrastre para
  // que un segundo movimiento no parta de un estado a medio confirmar.
  const [moviendo, setMoviendo] = useState(false);

  // Cuando el server manda datos nuevos (tras revalidar), llega un array con
  // OTRA referencia. Patrón oficial de React: comparar con el valor previo
  // durante el render y resetear la copia (sin useEffect → sin renders en cascada).
  const [columnasPrevias, setColumnasPrevias] = useState(columnas);
  if (columnas !== columnasPrevias) {
    setColumnasPrevias(columnas);
    setColumnasLocal(columnas);
  }

  // Sensores: puntero (ratón/touch) + teclado (la accesibilidad de P7).
  const sensores = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function alSoltar(evento) {
    const { active, over } = evento;
    if (!over) return; // soltó fuera del tablero: nada
    const tareaId = active.id;
    const overId = over.id;
    if (tareaId === overId) return; // soltó en su propio sitio: nada

    const origen = columnaDeTarea(columnasLocal, tareaId);
    if (!origen) return;

    // ¿over es una COLUMNA (vacía o área) o una TARJETA?
    const overEsColumna = columnasLocal.some((c) => c.id === overId);
    const destino = overEsColumna
      ? columnasLocal.find((c) => c.id === overId)
      : columnaDeTarea(columnasLocal, overId);
    if (!destino) return;

    const previo = columnasLocal; // por si hay que revertir
    let nuevas;

    if (origen.id === destino.id) {
      // CASO 1: reordenar DENTRO de la misma columna.
      const viejo = origen.tareas.findIndex((t) => t.id === tareaId);
      const nuevo = overEsColumna
        ? origen.tareas.length - 1 // soltó en el área vacía: al final
        : origen.tareas.findIndex((t) => t.id === overId);
      if (viejo === nuevo) return; // mismo sitio
      const reordenadas = arrayMove(origen.tareas, viejo, nuevo);
      nuevas = columnasLocal.map((c) =>
        c.id === origen.id ? { ...c, tareas: reordenadas } : c
      );
    } else {
      // CASO 2: mover a OTRA columna (incluida una vacía).
      const tarea = origen.tareas.find((t) => t.id === tareaId);
      const movida = { ...tarea, columnaId: destino.id };
      // dónde insertar: sobre una tarjeta → su posición; sobre la columna → al final
      const idx = overEsColumna
        ? destino.tareas.length
        : destino.tareas.findIndex((t) => t.id === overId);
      const destinoTareas = [
        ...destino.tareas.slice(0, idx),
        movida,
        ...destino.tareas.slice(idx),
      ];
      nuevas = columnasLocal.map((c) => {
        if (c.id === origen.id)
          return { ...c, tareas: c.tareas.filter((t) => t.id !== tareaId) };
        if (c.id === destino.id) return { ...c, tareas: destinoTareas };
        return c;
      });
    }

    // 1) Movimiento optimista: pinta ya el nuevo orden.
    setColumnasLocal(nuevas);

    // 2) Persiste: la lista final de ids de la columna destino.
    const destinoFinal = nuevas.find((c) => c.id === destino.id);
    const ordenIds = destinoFinal.tareas.map((t) => t.id);
    setMoviendo(true);
    moverTarea({ columnaDestinoId: destino.id, ordenIds })
      .then((res) => {
        // Si el server falló, revierte a lo que había.
        if (res?.error) setColumnasLocal(previo);
      })
      .catch(() => setColumnasLocal(previo)) // error de red: también revierte
      .finally(() => setMoviendo(false));
  }

  return (
    <DndContext
      sensors={moviendo ? [] : sensores}
      collisionDetection={closestCorners}
      onDragEnd={alSoltar}
      accessibility={{
        announcements: ANUNCIOS,
        screenReaderInstructions: INSTRUCCIONES_LECTOR,
      }}
    >
      {/* Móvil (320px): columnas APILADAS en vertical (la PÁGINA hace scroll abajo).
          sm+: grid de 3 lado a lado que rellena el alto disponible. */}
      <div className="flex flex-col gap-4 pb-4 sm:grid sm:flex-1 sm:grid-cols-3">
        {columnasLocal.map((columna) => (
          <Columna key={columna.id} columna={columna} />
        ))}
      </div>
    </DndContext>
  );
}
