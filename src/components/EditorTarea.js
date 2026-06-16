"use client";

import { useActionState, useEffect, useState } from "react";
import { editarTarea, borrarTarea } from "@/lib/acciones-tareas";

// Estilo compartido de los campos del editor (DRY).
const CLASE_CAMPO =
  "rounded-lg border border-linea bg-superficie-2 px-3 py-2 text-sm text-tinta outline-none transition placeholder:text-tinta-suave focus:border-acento focus:ring-2 focus:ring-acento/40";

// Modal para editar o borrar una tarea.
export default function EditorTarea({ tarea, alCerrar }) {
  const [estadoEditar, accionEditar, editando] = useActionState(editarTarea, undefined);
  const [estadoBorrar, accionBorrar, borrando] = useActionState(borrarTarea, undefined);
  const [confirmando, setConfirmando] = useState(false);

  // Cuando guardar o borrar terminan bien, cerramos el modal.
  useEffect(() => {
    if (estadoEditar?.ok || estadoBorrar?.ok) alCerrar();
  }, [estadoEditar, estadoBorrar, alCerrar]);

  // Escape cierra el modal.
  useEffect(() => {
    function alEscape(e) {
      if (e.key === "Escape") alCerrar();
    }
    document.addEventListener("keydown", alEscape);
    return () => document.removeEventListener("keydown", alEscape);
  }, [alCerrar]);

  // La fecha del input type="date" necesita formato AAAA-MM-DD.
  const valorFecha = tarea.vence
    ? new Date(tarea.vence).toISOString().slice(0, 10)
    : "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-editor"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Fondo oscuro: clic fuera = cerrar. */}
      <button
        type="button"
        aria-label="Cerrar editor"
        onClick={alCerrar}
        className="absolute inset-0 bg-black/60"
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-linea bg-superficie p-6">
        <h2 id="titulo-editor" className="text-lg font-semibold text-tinta">
          Editar tarea
        </h2>

        {/* defaultValue: campos prellenados pero editables (sin controlarlos a mano). */}
        <form action={accionEditar} className="mt-4 flex flex-col gap-4">
          <input type="hidden" name="id" value={tarea.id} />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ed-titulo" className="text-sm font-medium text-tinta">
              Título
            </label>
            <input
              id="ed-titulo"
              name="titulo"
              type="text"
              defaultValue={tarea.titulo}
              className={CLASE_CAMPO}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ed-desc" className="text-sm font-medium text-tinta">
              Descripción
            </label>
            <textarea
              id="ed-desc"
              name="descripcion"
              rows={3}
              defaultValue={tarea.descripcion ?? ""}
              placeholder="Opcional"
              className={`${CLASE_CAMPO} resize-none`}
            />
          </div>

          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor="ed-prioridad" className="text-sm font-medium text-tinta">
                Prioridad
              </label>
              <select
                id="ed-prioridad"
                name="prioridad"
                defaultValue={tarea.prioridad ?? ""}
                className={CLASE_CAMPO}
              >
                <option value="">Sin prioridad</option>
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
              </select>
            </div>

            <div className="flex flex-1 flex-col gap-1.5">
              <label htmlFor="ed-vence" className="text-sm font-medium text-tinta">
                Vence
              </label>
              <input
                id="ed-vence"
                name="vence"
                type="date"
                defaultValue={valorFecha}
                className={CLASE_CAMPO}
              />
            </div>
          </div>

          {estadoEditar?.error && (
            <p role="alert" className="text-sm text-peligro">
              {estadoEditar.error}
            </p>
          )}

          <div className="mt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setConfirmando(true)}
              className="rounded-lg border border-peligro/40 px-3 py-2 text-sm font-medium text-peligro transition hover:bg-peligro/10"
            >
              Borrar
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={alCerrar}
                className="rounded-lg border border-linea px-3 py-2 text-sm font-medium text-tinta transition hover:bg-superficie-2"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={editando}
                className="rounded-lg bg-acento px-4 py-2 text-sm font-medium text-fondo transition hover:opacity-90 disabled:opacity-60"
              >
                {editando ? "Guardando…" : "Guardar"}
              </button>
            </div>
          </div>
        </form>

        {/* Confirmación de borrado (paso extra para no borrar por accidente). */}
        {confirmando && (
          <div className="mt-4 rounded-lg border border-peligro/40 bg-peligro/10 p-3">
            <p className="text-sm text-tinta">
              ¿Seguro que quieres borrar esta tarea? No se puede deshacer.
            </p>
            {estadoBorrar?.error && (
              <p role="alert" className="mt-1 text-sm text-peligro">
                {estadoBorrar.error}
              </p>
            )}
            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmando(false)}
                className="rounded-lg border border-linea px-3 py-1.5 text-sm text-tinta transition hover:bg-superficie-2"
              >
                Cancelar
              </button>
              <form action={accionBorrar}>
                <input type="hidden" name="id" value={tarea.id} />
                <button
                  type="submit"
                  disabled={borrando}
                  className="rounded-lg bg-peligro px-3 py-1.5 text-sm font-medium text-tinta transition hover:opacity-90 disabled:opacity-60"
                >
                  {borrando ? "Borrando…" : "Sí, borrar"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
