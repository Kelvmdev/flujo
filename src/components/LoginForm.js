"use client";

import { useActionState } from "react";
import Link from "next/link";
import { iniciarSesion } from "@/lib/acciones-auth";
import Campo from "@/components/Campo";
import PasswordCampo from "@/components/PasswordCampo";
import { FOCO, PRESION } from "@/lib/estilos";

export default function LoginForm() {
  const [estado, accion, pendiente] = useActionState(iniciarSesion, undefined);

  return (
    <form
      action={accion}
      noValidate
      className="flex w-full max-w-sm flex-col gap-5 rounded-2xl border border-linea bg-superficie p-5 sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-tinta">Inicia sesión</h1>
        <p className="text-sm text-tinta-suave">Bienvenido de vuelta a Flujo.</p>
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
        id="email"
        name="email"
        type="email"
        etiqueta="Email"
        autoComplete="email"
        placeholder="tucorreo@ejemplo.com"
        required
      />
      <PasswordCampo
        id="password"
        name="password"
        etiqueta="Contraseña"
        autoComplete="current-password"
        placeholder="Tu contraseña"
        required
      />

      <button
        type="submit"
        disabled={pendiente}
        className={`rounded-lg bg-acento px-4 py-2.5 font-medium text-fondo transition hover:opacity-90 disabled:opacity-60 ${FOCO} ${PRESION}`}
      >
        {pendiente ? "Entrando…" : "Entrar"}
      </button>

      <p className="text-center text-sm text-tinta-suave">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="font-medium text-acento hover:underline">
          Regístrate
        </Link>
      </p>
    </form>
  );
}
