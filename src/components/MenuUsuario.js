"use client";

import { useEffect, useRef, useState } from "react";
import { cerrarSesion } from "@/lib/acciones-auth";
import { FOCO } from "@/lib/estilos";

// Menú desplegable del usuario en el Navbar: avatar con inicial + email + cerrar sesión.
export default function MenuUsuario({ usuario }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef(null);

  // Cerrar al hacer clic fuera o al pulsar Escape.
  useEffect(() => {
    function alClicFuera(e) {
      if (contenedor.current && !contenedor.current.contains(e.target)) {
        setAbierto(false);
      }
    }
    function alEscape(e) {
      if (e.key === "Escape") setAbierto(false);
    }
    document.addEventListener("mousedown", alClicFuera);
    document.addEventListener("keydown", alEscape);
    return () => {
      document.removeEventListener("mousedown", alClicFuera);
      document.removeEventListener("keydown", alEscape);
    };
  }, []);

  const inicial = usuario.nombre.trim().charAt(0).toUpperCase();

  return (
    <div ref={contenedor} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={abierto}
        className={`flex items-center gap-2 rounded-lg border border-linea bg-superficie-2 px-2.5 py-1.5 text-sm text-tinta transition hover:border-acento/50 ${FOCO}`}
      >
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-acento-suave text-xs font-semibold text-acento"
        >
          {inicial}
        </span>
        <span className="hidden max-w-40 truncate sm:block">{usuario.nombre}</span>
      </button>

      {abierto && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-52 overflow-hidden rounded-lg border border-linea bg-superficie shadow-lg shadow-black/30"
        >
          <p className="truncate border-b border-linea px-3 py-2 text-xs text-tinta-suave">
            {usuario.email}
          </p>
          <form action={cerrarSesion}>
            <button
              type="submit"
              role="menuitem"
              className={`w-full px-3 py-2 text-left text-sm text-tinta transition hover:bg-superficie-2 ${FOCO}`}
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
