"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TarjetaTarea from "@/components/TarjetaTarea";
import FormularioNuevaTarea from "@/components/FormularioNuevaTarea";

// Una columna del tablero: título, contador, lista de tarjetas y, al pie,
// el formulario para crear una tarea nueva. Ahora es CLIENTE porque participa
// en el drag & drop: es una "zona donde soltar" y ordena sus tarjetas.
export default function Columna({ columna }) {
  const tareas = columna.tareas;

  // Zona donde soltar: su id es el de la columna. Así, incluso una columna
  // VACÍA puede aceptar una tarjeta (no hay tarjetas sobre las que soltar).
  const { setNodeRef, isOver } = useDroppable({ id: columna.id });

  return (
    <section className="flex w-72 shrink-0 flex-col rounded-xl border border-linea bg-superficie sm:w-auto">
      <header className="flex items-center justify-between gap-2 border-b border-linea px-4 py-3">
        <h2 className="font-medium text-tinta">{columna.titulo}</h2>
        <span className="rounded-full bg-superficie-2 px-2 py-0.5 text-xs text-tinta-suave">
          {tareas.length}
        </span>
      </header>

      {/* SortableContext = la lista ordenada de esta columna; necesita los IDs
          en orden para saber cómo reacomodarse al arrastrar. */}
      <SortableContext
        items={tareas.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setNodeRef}
          className={`flex flex-1 flex-col gap-2 p-3 transition-colors ${
            isOver ? "bg-acento-suave/40" : ""
          }`}
        >
          {tareas.length === 0 ? (
            <p className="px-1 py-6 text-center text-sm text-tinta-suave">
              Sin tareas todavía
            </p>
          ) : (
            tareas.map((tarea) => <TarjetaTarea key={tarea.id} tarea={tarea} />)
          )}
        </div>
      </SortableContext>

      <div className="border-t border-linea p-3">
        <FormularioNuevaTarea columnaId={columna.id} />
      </div>
    </section>
  );
}
