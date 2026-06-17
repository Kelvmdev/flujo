"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import EditorTarea from "@/components/EditorTarea";

// Tarjeta de una tarea: título y, si existen, prioridad y fecha.
// Se arrastra SOLO por el agarre (⋮⋮); el clic en el resto abre el editor (P6).

// Colores por prioridad. Clases COMPLETAS para que Tailwind las detecte.
const COLORES_PRIORIDAD = {
  alta: "border-peligro/40 text-peligro-claro",
  media: "border-acento/40 text-acento",
  baja: "border-linea text-tinta-suave",
};

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString("es", {
    day: "numeric",
    month: "short",
  });
}

export default function TarjetaTarea({ tarea }) {
  const [abierto, setAbierto] = useState(false);

  // useSortable nos da: la referencia del nodo, los listeners de arrastre
  // (que pondremos SOLO en el agarre) y el transform para animar el movimiento.
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tarea.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const clasePrioridad =
    COLORES_PRIORIDAD[tarea.prioridad?.toLowerCase()] ??
    "border-linea text-tinta-suave";

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`flex items-start gap-2 rounded-lg border border-linea bg-superficie-2 p-3 transition hover:border-acento/50 ${
          isDragging ? "opacity-50" : ""
        }`}
      >
        {/* AGARRE: aquí —y solo aquí— van los listeners de arrastre.
            Botón real con aria-label (lector de pantalla) y touch-none
            (que el navegador no haga scroll al arrastrar en móvil). */}
        <button
          type="button"
          aria-label={`Mover tarea: ${tarea.titulo}`}
          className="-m-1.5 shrink-0 cursor-grab touch-none rounded p-3 text-tinta-suave transition hover:text-tinta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
          {...attributes}
          {...listeners}
        >
          <IconoAgarre />
        </button>

        {/* CUERPO: clic abre el editor. No choca con el agarre porque son
            botones hermanos (no anidados). */}
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="min-w-0 flex-1 rounded text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
        >
          <h3 className="text-sm font-medium text-tinta">{tarea.titulo}</h3>

          {(tarea.prioridad || tarea.vence) && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {tarea.prioridad && (
                <span
                  className={`rounded-full border px-2 py-0.5 text-xs capitalize ${clasePrioridad}`}
                >
                  {tarea.prioridad}
                </span>
              )}
              {tarea.vence && (
                <span className="inline-flex items-center gap-1 text-xs text-tinta-suave">
                  <IconoCalendario />
                  {formatearFecha(tarea.vence)}
                </span>
              )}
            </div>
          )}
        </button>
      </div>

      {abierto && (
        <EditorTarea tarea={tarea} alCerrar={() => setAbierto(false)} />
      )}
    </>
  );
}

function IconoAgarre() {
  // Seis puntos en dos columnas (⋮⋮): el gesto universal de "arrástrame".
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="6" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="18" r="1.5" />
      <circle cx="15" cy="18" r="1.5" />
    </svg>
  );
}

function IconoCalendario() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
