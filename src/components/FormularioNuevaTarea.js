"use client";

import { useActionState, useEffect, useRef } from "react";
import { crearTarea } from "@/lib/acciones-tareas";
import { FOCO, PRESION } from "@/lib/estilos";

// Formulario rápido al pie de cada columna: input título + "+ Agregar".
export default function FormularioNuevaTarea({ columnaId }) {
  const [estado, accion, pendiente] = useActionState(crearTarea, undefined);
  const formRef = useRef(null);

  // Al crear con éxito, limpiamos el input para escribir la siguiente.
  useEffect(() => {
    if (estado?.ok) formRef.current?.reset();
  }, [estado]);

  return (
    <form ref={formRef} action={accion} className="flex flex-col gap-1.5">
      {/* columnaId viaja como campo oculto para que la acción sepa dónde crear. */}
      <input type="hidden" name="columnaId" value={columnaId} />
      <div className="flex gap-2">
        <input
          name="titulo"
          type="text"
          placeholder="Nueva tarea…"
          aria-label="Título de la nueva tarea"
          className="min-w-0 flex-1 rounded-lg border border-linea bg-superficie-2 px-3 py-2.5 text-sm text-tinta outline-none transition placeholder:text-tinta-suave focus:border-acento focus:ring-2 focus:ring-acento/40"
        />
        <button
          type="submit"
          disabled={pendiente}
          className={`shrink-0 rounded-lg bg-acento px-3 py-2.5 text-sm font-medium text-fondo transition hover:opacity-90 disabled:opacity-60 ${FOCO} ${PRESION}`}
        >
          + Agregar
        </button>
      </div>
      {estado?.error && (
        <p role="alert" className="text-xs text-peligro-claro">
          {estado.error}
        </p>
      )}
    </form>
  );
}
