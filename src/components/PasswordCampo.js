"use client";

import { useState } from "react";

// Campo de contraseña reutilizable con botón "ver/ocultar" (ícono de ojo).
// Mantiene la misma estética y accesibilidad que Campo.js, pero añade el toggle.
export default function PasswordCampo({ etiqueta, error, id, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-tinta">
        {etiqueta}
      </label>

      {/* relative: el botón del ojo se posiciona sobre el input (a la derecha). */}
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          // pr-10 deja hueco para que el texto no quede debajo del botón.
          className="w-full rounded-lg border border-linea bg-superficie-2 px-3 py-2 pr-10 text-tinta outline-none transition placeholder:text-tinta-suave focus:border-acento focus:ring-2 focus:ring-acento/40 aria-[invalid=true]:border-peligro"
          {...props}
        />
        <button
          type="button" // no envía el formulario
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 flex items-center rounded px-3 text-tinta-suave transition hover:text-tinta focus-visible:text-acento focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento"
        >
          {visible ? <IconoOjoTachado /> : <IconoOjo />}
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-sm text-peligro-claro">
          {error}
        </p>
      )}
    </div>
  );
}

// Ojo abierto: la contraseña está oculta (púlsalo para mostrarla).
function IconoOjo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// Ojo tachado: la contraseña está visible (púlsalo para ocultarla).
function IconoOjoTachado() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 7 10 7a9.12 9.12 0 0 0 5.39-1.61" />
      <path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}
