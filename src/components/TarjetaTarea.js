// Tarjeta de una tarea: título y, si existen, prioridad y fecha de vencimiento.

// Colores por prioridad. Escribimos las clases COMPLETAS (no las armamos con
// concatenación) para que Tailwind las detecte al escanear el archivo.
const COLORES_PRIORIDAD = {
  alta: "border-peligro/40 text-peligro",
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
  const clasePrioridad =
    COLORES_PRIORIDAD[tarea.prioridad?.toLowerCase()] ??
    "border-linea text-tinta-suave";

  return (
    <article className="rounded-lg border border-linea bg-superficie-2 p-3">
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
    </article>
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
