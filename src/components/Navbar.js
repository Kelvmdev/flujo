import Link from "next/link";
import { obtenerUsuario } from "@/lib/auth";
import MenuUsuario from "@/components/MenuUsuario";
import { FOCO, PRESION } from "@/lib/estilos";

// Barra superior global de Flujo.
// Izquierda: logo + nombre + tagline. Derecha: menú de usuario (P4) o "Iniciar sesión".
export default async function Navbar() {
  const usuario = await obtenerUsuario();

  return (
    <header className="border-b border-linea bg-superficie">
      {/* max-w + mx-auto: el fondo/borde va a todo el ancho, pero el contenido se contiene en pantallas anchas (4K). */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Marca (enlace al inicio) */}
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-acento-suave font-semibold text-acento"
          >
            F
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-semibold leading-tight text-tinta">Flujo</span>
            {/* La tagline se oculta en móvil (320px) para no apretar la barra. */}
            <span className="hidden text-xs leading-tight text-tinta-suave sm:block">
              Tu trabajo, en movimiento.
            </span>
          </div>
        </Link>

        {/* Menú de usuario o acceso */}
        <div className="shrink-0">
          {usuario ? (
            <MenuUsuario usuario={usuario} />
          ) : (
            <Link
              href="/login"
              className={`rounded-lg border border-linea bg-superficie-2 px-3 py-2 text-sm font-medium text-tinta transition hover:border-acento/50 ${FOCO} ${PRESION}`}
            >
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
