"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registrar } from "@/lib/acciones-auth";
import Campo from "@/components/Campo";
import PasswordCampo from "@/components/PasswordCampo";
import { FOCO, PRESION } from "@/lib/estilos";

export default function RegistroForm() {
  // useActionState conecta el form con la Server Action: `estado` recibe lo que
  // la acción devuelve (errores), y `pendiente` es true mientras se envía.
  const [estado, accion, pendiente] = useActionState(registrar, undefined);

  return (
    <form
      action={accion}
      noValidate
      className="flex w-full max-w-sm flex-col gap-5 rounded-2xl border border-linea bg-superficie p-5 sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-tinta">Crea tu cuenta</h1>
        <p className="text-sm text-tinta-suave">
          Empieza a organizar tu trabajo en Flujo.
        </p>
      </div>

      {estado?.error && (
        <p
          role="alert"
          className="rounded-lg border border-peligro/40 bg-peligro/10 px-3 py-2 text-sm text-peligro-claro"
        >
          {estado.error}
        </p>
      )}

      <Campo
        id="nombre"
        name="nombre"
        type="text"
        etiqueta="Nombre"
        autoComplete="name"
        placeholder="Tu nombre"
        error={estado?.errores?.nombre}
        required
      />
      <Campo
        id="email"
        name="email"
        type="email"
        etiqueta="Email"
        autoComplete="email"
        placeholder="tucorreo@ejemplo.com"
        error={estado?.errores?.email}
        required
      />
      <PasswordCampo
        id="password"
        name="password"
        etiqueta="Contraseña"
        autoComplete="new-password"
        placeholder="Mínimo 8 caracteres"
        error={estado?.errores?.password}
        required
      />

      <button
        type="submit"
        disabled={pendiente}
        className={`rounded-lg bg-acento px-4 py-2.5 font-medium text-fondo transition hover:opacity-90 disabled:opacity-60 ${FOCO} ${PRESION}`}
      >
        {pendiente ? "Creando…" : "Crear cuenta"}
      </button>

      <p className="text-center text-sm text-tinta-suave">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-acento hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
