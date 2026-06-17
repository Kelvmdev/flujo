import Link from "next/link";
import { FOCO } from "@/lib/estilos";

export const metadata = { title: "Página no encontrada" };

// 404 con la identidad de Flujo. Se renderiza dentro del layout raíz, así que
// ya trae el Navbar y los tokens del tema oscuro.
export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <p className="text-5xl font-semibold text-acento sm:text-6xl">404</p>
      <h1 className="text-2xl font-semibold text-tinta sm:text-3xl">
        Esta página no existe
      </h1>
      <p className="max-w-md text-base text-tinta-suave">
        El enlace puede estar roto o la página se movió. Volvamos a un lugar
        conocido.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className={`rounded-lg bg-acento px-4 py-2.5 text-sm font-medium text-fondo transition hover:opacity-90 ${FOCO}`}
        >
          Volver al inicio
        </Link>
        <Link
          href="/tablero"
          className={`rounded-lg border border-linea bg-superficie-2 px-4 py-2.5 text-sm font-medium text-tinta transition hover:border-acento/50 ${FOCO}`}
        >
          Ir al tablero
        </Link>
      </div>
    </section>
  );
}
