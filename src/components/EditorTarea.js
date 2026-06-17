"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { editarTarea, borrarTarea } from "@/lib/acciones-tareas";
import { FOCO, PRESION } from "@/lib/estilos";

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

  // Focus-trap (accesibilidad): atrapa el foco dentro del panel mientras está
  // abierto y lo devuelve a quien lo abrió al cerrar.
  const panelRef = useRef(null);
  useEffect(() => {
    const panel = panelRef.current;
    // Quién tenía el foco antes de abrir (la tarjeta), para devolvérselo luego.
    const previo = document.activeElement;

    // Lista actual de elementos enfocables dentro del panel.
    const enfocables = () =>
      panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

    // 1) Al abrir: foco al primer campo.
    enfocables()[0]?.focus();

    // 2) Atrapar Tab / Shift+Tab para que el foco circule dentro del panel.
    function alTab(e) {
      if (e.key !== "Tab") return;
      const lista = enfocables();
      if (lista.length === 0) return;
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    }
    panel.addEventListener("keydown", alTab);

    // 3) Al cerrar: quitar el listener y devolver el foco a la tarjeta.
    return () => {
      panel.removeEventListener("keydown", alTab);
      previo?.focus?.();
    };
  }, []);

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
        tabIndex={-1}
        onClick={alCerrar}
        className="absolute inset-0 bg-black/60"
      />

      <div
        ref={panelRef}
        className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-linea bg-superficie p-6"
      >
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

          <div className="flex flex-col gap-3 sm:flex-row">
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
            <p role="alert" className="text-sm text-peligro-claro">
              {estadoEditar.error}
            </p>
          )}

          <div className="mt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setConfirmando(true)}
              className={`rounded-lg border border-peligro/40 px-3 py-2 text-sm font-medium text-peligro-claro transition hover:bg-peligro/10 ${FOCO} ${PRESION}`}
            >
              Borrar
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={alCerrar}
                className={`rounded-lg border border-linea px-3 py-2 text-sm font-medium text-tinta transition hover:bg-superficie-2 ${FOCO} ${PRESION}`}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={editando}
                className={`rounded-lg bg-acento px-4 py-2 text-sm font-medium text-fondo transition hover:opacity-90 disabled:opacity-60 ${FOCO} ${PRESION}`}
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
              <p role="alert" className="mt-1 text-sm text-peligro-claro">
                {estadoBorrar.error}
              </p>
            )}
            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmando(false)}
                className={`rounded-lg border border-linea px-3 py-1.5 text-sm text-tinta transition hover:bg-superficie-2 ${FOCO} ${PRESION}`}
              >
                Cancelar
              </button>
              <form action={accionBorrar}>
                <input type="hidden" name="id" value={tarea.id} />
                <button
                  type="submit"
                  disabled={borrando}
                  className={`rounded-lg bg-peligro px-3 py-1.5 text-sm font-medium text-tinta transition hover:opacity-90 disabled:opacity-60 ${FOCO} ${PRESION}`}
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
